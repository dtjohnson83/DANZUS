import { readFileSync } from 'node:fs'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it, vi } from 'vitest'
import { AuditRequestForm } from '@/app/AuditRequestForm'
import {
  ARE_YOU_IN_CHATGPT_REPORT_STRIPE_URL,
  AUDIT_REQUEST_INVALID,
  AUDIT_REQUEST_RATE,
  AUDIT_REQUEST_SAVE_ERROR,
  AUDIT_REQUEST_SUCCESS,
  GBP_AUDIT_STRIPE_URL,
  GBP_TUNE_UP_STRIPE_URL,
  auditConfirmationView,
  futureStripeHref,
  messageForAuditCode,
} from '@/lib/audit-request/copy'
import { auditRequestResponse, handleAuditRequest, type SubmitDeps, type SubmitResult } from '@/lib/audit-request/handle'
import { allowCallRequest, type HitLog } from '@/lib/audit-request/limit'
import {
  auditRequestEmailContent,
  deliverAuditRequest,
  resendFailureCode,
  sendAuditRequestEmail,
  subjectFor,
} from '@/lib/audit-request/notify'
import { pickAuditPageUrl } from '@/lib/audit-request/page-url'
import { auditRequestPath, createMemoryAuditRequestStore, selectAuditRequestStore } from '@/lib/audit-request/store'
import type { AuditRequest } from '@/lib/audit-request/types'
import { normalizeWebsite } from '@/lib/audit-request/validate'

const FIXED = new Date('2026-12-08T19:00:00.000Z')
const ID = '11111111-1111-4111-8111-111111111111'

function fields(extra: Record<string, string> = {}) {
  return {
    requestType: 'free-audit',
    name: 'Ada Lovelace',
    business: 'North Side Plumbing',
    website: 'northside.example',
    cityState: 'Austin, TX',
    trade: 'Plumber',
    email: 'ada@example.com',
    phone: '',
    questions: 'Who can fix a leak today?',
    page: 'https://danzus.co/ai-visibility-audit',
    ...extra,
  }
}

function formData(values: Record<string, string>) {
  const data = new FormData()
  for (const [key, value] of Object.entries(values)) data.set(key, value)
  return data
}

function deps(overrides: Partial<SubmitDeps> = {}): { deps: SubmitDeps; saved: AuditRequest[]; notified: AuditRequest[] } {
  const saved: AuditRequest[] = []
  const notified: AuditRequest[] = []
  return {
    saved,
    notified,
    deps: {
      now: () => FIXED,
      host: 'danzus.co',
      origin: 'https://danzus.co',
      referer: 'https://danzus.co/ai-visibility-audit',
      ipKey: 'ip-1',
      allow: () => true,
      id: () => ID,
      save: async (record) => {
        saved.push(record)
      },
      notify: async (record) => {
        notified.push(record)
      },
      ...overrides,
    },
  }
}

describe('audit request storage', () => {
  it('writes private JSON under audit-requests and rejects a bad id', () => {
    expect(auditRequestPath(ID)).toBe(`audit-requests/${ID}.json`)
    expect(() => auditRequestPath('../call-requests/x')).toThrow(/Invalid audit request id/)
    expect(readFileSync('lib/audit-request/store.ts', 'utf8')).toContain("access: 'private'")
    expect(readFileSync('app/api/audit-request/route.ts', 'utf8')).toContain('handleAuditRequest')
    for (const path of ['app/api/audit-request/route.ts', 'lib/audit-request/notify.ts', 'lib/audit-request/runtime.ts']) {
      const text = readFileSync(path, 'utf8').toLowerCase()
      expect(text).not.toContain('twilio')
      expect(text).not.toContain('sendsms')
    }
  })

  it('uses memory only outside production', () => {
    const memory = createMemoryAuditRequestStore()
    const blob = createMemoryAuditRequestStore()
    expect(selectAuditRequestStore({ AUDIT_REQUEST_STORE: 'memory', NODE_ENV: 'development' }, { memory, blob })).toBe(
      memory,
    )
    expect(selectAuditRequestStore({ AUDIT_REQUEST_STORE: 'memory', NODE_ENV: 'production' }, { memory, blob })).toBe(
      blob,
    )
  })
})

describe('handleAuditRequest', () => {
  it('saves a free audit with the request type and still confirms when email throws', async () => {
    const harness = deps({
      notify: async () => {
        throw new Error('mail down')
      },
    })
    const result = await handleAuditRequest(formData(fields()), harness.deps)
    expect(result).toEqual({ type: 'saved', record: harness.saved[0] })
    expect(harness.saved[0]).toMatchObject({
      id: ID,
      requestType: 'free-audit',
      name: 'Ada Lovelace',
      business: 'North Side Plumbing',
      website: 'https://northside.example/',
      cityState: 'Austin, TX',
      trade: 'Plumber',
      email: 'ada@example.com',
      phone: '',
      questions: 'Who can fix a leak today?',
      pageUrl: 'https://danzus.co/ai-visibility-audit',
      createdAt: '2026-12-08T19:00:00.000Z',
    })
    expect(harness.saved[0]).not.toHaveProperty('smsConsent')
  })

  it('keeps each request type so the experiments can be told apart', async () => {
    for (const requestType of ['free-audit', 'paid-report', 'gbp-99', 'gbp-199'] as const) {
      const harness = deps()
      const result = await handleAuditRequest(formData(fields({ requestType })), harness.deps)
      expect(result.type).toBe('saved')
      expect(harness.saved[0]?.requestType).toBe(requestType)
    }
  })

  it('does not store a honeypot submission and does not email it', async () => {
    const harness = deps()
    const result = await handleAuditRequest(formData(fields({ companyWebsite: 'https://spam.test' })), harness.deps)
    expect(result).toEqual({ type: 'saved', record: null })
    expect(harness.saved).toHaveLength(0)
    expect(harness.notified).toHaveLength(0)
  })

  it('rejects a bad website, a bad email, a bad phone, and a cross-site post', async () => {
    const harness = deps()
    expect((await handleAuditRequest(formData(fields({ website: 'not a url' })), harness.deps)).type).toBe('invalid')
    expect((await handleAuditRequest(formData(fields({ email: 'not-an-email' })), harness.deps)).type).toBe('invalid')
    expect((await handleAuditRequest(formData(fields({ phone: 'nope' })), harness.deps)).type).toBe('invalid')
    expect((await handleAuditRequest(formData(fields({ requestType: 'something-else' })), harness.deps)).type).toBe(
      'invalid',
    )
    expect((await handleAuditRequest(formData(fields({ cityState: '' })), harness.deps)).type).toBe('invalid')
    expect((await handleAuditRequest(formData(fields({ trade: '' })), harness.deps)).type).toBe('invalid')
    const cross = deps({ origin: 'https://evil.test', referer: 'https://evil.test/' })
    expect((await handleAuditRequest(formData(fields()), cross.deps)).type).toBe('rejected')
    expect(harness.saved).toHaveLength(0)
    expect(normalizeWebsite('javascript:alert(1)')).toBeNull()
    expect(pickAuditPageUrl('https://evil.test/', 'https://danzus.co/are-you-in-chatgpt', 'danzus.co')).toBe(
      'https://danzus.co/are-you-in-chatgpt',
    )
  })

  it('accepts a blank phone and stores a real one', async () => {
    const blank = deps()
    expect((await handleAuditRequest(formData(fields({ phone: '   ' })), blank.deps)).type).toBe('saved')
    expect(blank.saved[0]?.phone).toBe('')
    const given = deps()
    expect((await handleAuditRequest(formData(fields({ phone: '(512) 555-0199' })), given.deps)).type).toBe('saved')
    expect(given.saved[0]?.phone).toBe('+15125550199')
  })

  it('stops a burst from one address and repeated requests for one email', async () => {
    const log: HitLog = new Map()
    const allow = (key: string, limit: number, now: number) => allowCallRequest(log, key, limit, now)
    const ip = deps({ allow, ipKey: 'same' })
    for (let i = 0; i < 8; i += 1) {
      const result = await handleAuditRequest(formData(fields({ email: `ada${i}@example.com` })), ip.deps)
      expect(result.type).toBe('saved')
    }
    expect((await handleAuditRequest(formData(fields({ email: 'ada9@example.com' })), ip.deps)).type).toBe('limited')

    const emails: HitLog = new Map()
    const emailDeps = deps({
      allow: (key, limit, now) => allowCallRequest(emails, key, limit, now),
      ipKey: 'other',
    })
    for (let i = 0; i < 4; i += 1) {
      expect((await handleAuditRequest(formData(fields()), emailDeps.deps)).type).toBe('saved')
    }
    expect((await handleAuditRequest(formData(fields()), emailDeps.deps)).type).toBe('limited')
    expect(emailDeps.saved).toHaveLength(4)
  })

  it('returns an error and skips the notice when saving fails', async () => {
    const harness = deps({
      save: async () => {
        throw new Error('blob down')
      },
    })
    expect((await handleAuditRequest(formData(fields()), harness.deps)).type).toBe('error')
    expect(harness.notified).toHaveLength(0)
  })
})

describe('audit request email', () => {
  const record: AuditRequest = {
    id: ID,
    requestType: 'free-audit',
    name: 'Ada Lovelace',
    business: 'North Side Plumbing',
    website: 'https://northside.example/',
    cityState: 'Austin, TX',
    trade: 'Plumber',
    email: 'ada@example.com',
    phone: '',
    questions: 'Who can fix a leak today?',
    pageUrl: 'https://danzus.co/ai-visibility-audit',
    createdAt: '2026-12-08T19:00:00.000Z',
  }

  it('uses a subject Dan can filter, and names the request type in the body', () => {
    expect(subjectFor('free-audit', 'North Side Plumbing')).toBe('AI audit request: North Side Plumbing')
    expect(auditRequestEmailContent(record).subject).toBe('AI audit request: North Side Plumbing')
    expect(auditRequestEmailContent({ ...record, requestType: 'paid-report' }).subject).toBe(
      'Paid AI report request: North Side Plumbing',
    )
    expect(auditRequestEmailContent({ ...record, requestType: 'gbp-99' }).subject).toBe(
      'GBP tune-up request: North Side Plumbing ($99 audit)',
    )
    expect(auditRequestEmailContent({ ...record, requestType: 'gbp-199' }).subject).toBe(
      'GBP tune-up request: North Side Plumbing ($199 tune-up)',
    )
    const email = auditRequestEmailContent(record)
    expect(email.text).toContain('Request type: free-audit')
    expect(email.text).toContain('No text is sent from this form.')
    expect(email.text).toContain('Phone: Not given')
    expect(email.text).not.toMatch(/—/)
  })

  it('emails only, and skips the send when RESEND_API_KEY is unset', async () => {
    const sent: AuditRequest[] = []
    await deliverAuditRequest(record, {
      sendEmail: async (item) => {
        sent.push(item)
      },
    })
    expect(sent).toEqual([record])

    const previous = process.env.RESEND_API_KEY
    delete process.env.RESEND_API_KEY
    try {
      await expect(sendAuditRequestEmail(record)).resolves.toEqual({ sent: false, skipped: true })
    } finally {
      if (previous === undefined) delete process.env.RESEND_API_KEY
      else process.env.RESEND_API_KEY = previous
    }
  })

  it('logs a Resend status code and not the error body', async () => {
    const secret = 'raw body ada@example.com and the whole request'
    expect(resendFailureCode({ statusCode: 422, message: secret })).toBe(422)
    expect(resendFailureCode({ code: 'invalid_api_key', message: secret })).toBe('invalid_api_key')
    expect(resendFailureCode(new Error(secret))).toBe('unknown')

    const spy = vi.spyOn(console, 'error').mockImplementation(() => {})
    await deliverAuditRequest(record, {
      sendEmail: async () => {
        const error = new Error(secret)
        Object.assign(error, { statusCode: 422 })
        throw error
      },
    })
    const logged = spy.mock.calls.flat().map(String).join(' ')
    expect(logged).toContain('422')
    expect(logged).not.toContain(secret)
    expect(logged).not.toContain('ada@example.com')
    spy.mockRestore()

    const source = readFileSync('lib/audit-request/notify.ts', 'utf8')
    expect(source).not.toContain('sent.error.message')
    expect(source).not.toContain('console.error(error)')
  })
})

describe('audit request responses', () => {
  it('returns JSON for the scripted form and a confirmation redirect without it', async () => {
    const saved = responseFor({ type: 'saved', record: null }, 'application/json')
    expect(saved.status).toBe(200)
    expect(await saved.json()).toEqual({ ok: true, code: 'saved' })
    expect(messageForAuditCode('saved', true)).toBe(AUDIT_REQUEST_SUCCESS)

    const page = responseFor({ type: 'saved', record: null }, 'text/html')
    expect(page.status).toBe(303)
    expect(page.headers.get('location')).toBe('/audit-requested?status=saved')
    expect(responseFor({ type: 'invalid' }, 'text/html').headers.get('location')).toBe('/audit-requested?status=invalid')
    expect(responseFor({ type: 'limited' }, 'text/html').headers.get('location')).toBe('/audit-requested?status=limited')
    expect(responseFor({ type: 'error' }, 'text/html').headers.get('location')).toBe('/audit-requested?status=error')
    expect(responseFor({ type: 'rejected' }, 'text/html').headers.get('location')).toBe('/audit-requested?status=error')
  })
})

describe('audit confirmation headings', () => {
  it('uses a heading that matches each status', () => {
    expect(auditConfirmationView('saved')).toEqual({
      tone: 'ok',
      heading: 'Request received',
      message: AUDIT_REQUEST_SUCCESS,
    })
    expect(auditConfirmationView('invalid')).toEqual({
      tone: 'problem',
      heading: 'Request not sent',
      message: AUDIT_REQUEST_INVALID,
    })
    expect(auditConfirmationView('limited')).toEqual({
      tone: 'problem',
      heading: 'Request not sent',
      message: AUDIT_REQUEST_RATE,
    })
    expect(auditConfirmationView('error')).toEqual({
      tone: 'problem',
      heading: 'Request not sent',
      message: AUDIT_REQUEST_SAVE_ERROR,
    })
    const open = auditConfirmationView(undefined)
    expect(open.tone).toBe('info')
    expect(open.heading).toBe('Request an audit')
    expect(open.message).toContain('audit form')
    expect(auditConfirmationView('nope').heading).toBe('Request an audit')
    expect(open.heading).not.toBe('Request received')

    const page = readFileSync('app/audit-requested/page.tsx', 'utf8')
    expect(page).toContain('title={view.heading}')
    expect(page).not.toContain('title="Request received"')
  })
})

describe('audit request form', () => {
  it('posts without JavaScript, keeps phone optional, and leaves Stripe links empty', () => {
    const html = renderToStaticMarkup(
      createElement(AuditRequestForm, {
        types: ['paid-report', 'free-audit'],
        defaultType: 'paid-report',
        section: 'are-you-in-chatgpt',
        page: 'https://danzus.co/are-you-in-chatgpt',
        submitLabel: 'Request the $199 report',
      }),
    )
    expect(html).toContain('action="/api/audit-request"')
    expect(html).toContain('name="requestType"')
    expect(html).toContain('value="paid-report"')
    expect(html).toContain('name="companyWebsite"')
    expect(html).toContain('name="questions"')
    expect(html).toContain('Questions customers ask')
    expect(html).toContain('No text is sent from this form.')
    expect(html).not.toContain('smsConsent')
    expect(html).not.toMatch(/—/)
    const source = readFileSync('app/AuditRequestForm.tsx', 'utf8')
    const phoneLine = source.split('\n').find((line) => line.includes('name="phone"'))
    expect(phoneLine).toBeTruthy()
    expect(phoneLine).not.toContain('required')
    expect(ARE_YOU_IN_CHATGPT_REPORT_STRIPE_URL).toBe('')
    expect(GBP_AUDIT_STRIPE_URL).toBe('')
    expect(GBP_TUNE_UP_STRIPE_URL).toBe('')
    expect(futureStripeHref('')).toBeNull()
    expect(futureStripeHref('http://example.com/pay')).toBeNull()
    expect(futureStripeHref('https://example.com/pay')).toBe('https://example.com/pay')
  })
})

function responseFor(result: SubmitResult, accept: string) {
  return auditRequestResponse(new Request('https://danzus.co/api/audit-request', { headers: { accept } }), result)
}
