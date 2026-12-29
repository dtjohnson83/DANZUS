import { readFileSync } from 'node:fs'
import { describe, expect, it, vi } from 'vitest'
import { confirmationView, CALL_REQUEST_HINT, CALL_REQUEST_SUCCESS, REQUESTER_CALL_REQUEST_TEXT, messageForCode } from '@/lib/call-request/copy'
import { callRequestResponse, handleCallRequest, type SubmitDeps, type SubmitResult } from '@/lib/call-request/handle'
import { allowCallRequest, type HitLog } from '@/lib/call-request/limit'
import {
  callRequestEmailContent,
  deliverCallRequest,
  ownerCallRequestText,
  sendCallRequestEmail,
  type DeliverDeps,
} from '@/lib/call-request/notify'
import { pickPageUrl } from '@/lib/call-request/page-url'
import { callRequestPath, createMemoryCallRequestStore, selectCallRequestStore } from '@/lib/call-request/store'
import type { CallRequest } from '@/lib/call-request/types'

const FIXED = new Date('2026-12-06T19:00:00.000Z')
const ID = '11111111-1111-4111-8111-111111111111'

function fields(extra: Record<string, string> = {}) {
  return {
    name: 'Ada Lovelace',
    trade: 'Plumber',
    suburb: 'Paddington',
    phone: '0412 345 678',
    page: 'https://danzus.co/?utm=1#about',
    ...extra,
  }
}

function formData(values: Record<string, string>) {
  const data = new FormData()
  for (const [key, value] of Object.entries(values)) data.set(key, value)
  return data
}

function deps(overrides: Partial<SubmitDeps> = {}): { deps: SubmitDeps; saved: CallRequest[]; notified: CallRequest[] } {
  const saved: CallRequest[] = []
  const notified: CallRequest[] = []
  return {
    saved,
    notified,
    deps: {
      now: () => FIXED,
      host: 'danzus.co',
      origin: 'https://danzus.co',
      referer: 'https://danzus.co/',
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

describe('call request page address', () => {
  it('keeps a same-site URL and drops the query string', () => {
    expect(pickPageUrl('https://danzus.co/?utm=1#about', null, 'danzus.co')).toBe('https://danzus.co/#about')
    expect(pickPageUrl('https://evil.test/', 'https://danzus.co/pricing', 'danzus.co')).toBe('https://danzus.co/pricing')
    expect(pickPageUrl('not a url', null, 'danzus.co')).toBe('https://danzus.co/#demo')
    expect(pickPageUrl('http://localhost:3000/#about', null, 'localhost:3000')).toBe('http://localhost:3000/#about')
    expect(pickPageUrl('http://danzus.co/#about', null, 'danzus.co')).toBe('https://danzus.co/#demo')
  })
})

describe('call request storage choice', () => {
  it('uses memory only outside production', () => {
    const memory = createMemoryCallRequestStore()
    const blob = createMemoryCallRequestStore()
    expect(selectCallRequestStore({ CALL_REQUEST_STORE: 'memory', NODE_ENV: 'development' }, { memory, blob })).toBe(memory)
    expect(selectCallRequestStore({ CALL_REQUEST_STORE: 'memory', NODE_ENV: 'production' }, { memory, blob })).toBe(blob)
    expect(selectCallRequestStore({ NODE_ENV: 'development' }, { memory, blob })).toBe(blob)
  })

  it('writes private JSON under call-requests and rejects a bad id', () => {
    expect(callRequestPath(ID)).toBe(`call-requests/${ID}.json`)
    expect(() => callRequestPath('../lead-flow/x')).toThrow(/Invalid call request id/)
  })
})

describe('handleCallRequest', () => {
  it('saves the request and still confirms when the notice throws', async () => {
    const harness = deps({
      notify: async () => {
        throw new Error('text down')
      },
    })
    const result = await handleCallRequest(formData(fields({ smsConsent: 'yes' })), harness.deps)
    expect(result).toEqual({ type: 'saved', record: harness.saved[0] })
    expect(harness.saved[0]).toMatchObject({
      id: ID,
      name: 'Ada Lovelace',
      phone: '+61412345678',
      trade: 'Plumber',
      suburb: 'Paddington',
      business: 'Plumber, Paddington',
      email: '',
      workflow: 'Free missed-call check',
      message: 'Suburb: Paddington',
      smsConsent: true,
      pageUrl: 'https://danzus.co/#about',
      createdAt: '2026-12-06T19:00:00.000Z',
    })
  })

  it('does not store a honeypot submission', async () => {
    const harness = deps()
    const result = await handleCallRequest(formData(fields({ companyWebsite: 'https://spam.test' })), harness.deps)
    expect(result).toEqual({ type: 'saved', record: null })
    expect(harness.saved).toHaveLength(0)
    expect(harness.notified).toHaveLength(0)
  })

  it('rejects a bad phone, a bad email, and a cross-site post', async () => {
    const harness = deps()
    expect((await handleCallRequest(formData(fields({ phone: 'nope' })), harness.deps)).type).toBe('invalid')
    expect((await handleCallRequest(formData(fields({ trade: 'Something else' })), harness.deps)).type).toBe('invalid')
    expect((await handleCallRequest(formData(fields({ suburb: '' })), harness.deps)).type).toBe('invalid')
    expect((await handleCallRequest(formData(fields({ phone: '07 3123 4567' })), harness.deps)).type).toBe('invalid')
    const cross = deps({ origin: 'https://evil.test', referer: 'https://evil.test/' })
    expect((await handleCallRequest(formData(fields()), cross.deps)).type).toBe('rejected')
    expect(harness.saved).toHaveLength(0)
    expect(cross.saved).toHaveLength(0)
  })

  it('stops a burst from one address and repeated requests for one phone', async () => {
    const log: HitLog = new Map()
    const allow = (key: string, limit: number, now: number) => allowCallRequest(log, key, limit, now)
    const ip = deps({ allow, ipKey: 'same' })
    for (let i = 0; i < 8; i += 1) {
      const result = await handleCallRequest(formData(fields({ phone: `041234567${i}` })), ip.deps)
      expect(result.type).toBe('saved')
    }
    expect((await handleCallRequest(formData(fields({ phone: '0412345699' })), ip.deps)).type).toBe('limited')

    const phones: HitLog = new Map()
    const phoneDeps = deps({
      allow: (key, limit, now) => allowCallRequest(phones, key, limit, now),
      ipKey: 'other',
    })
    for (let i = 0; i < 4; i += 1) {
      expect((await handleCallRequest(formData(fields()), phoneDeps.deps)).type).toBe('saved')
    }
    expect((await handleCallRequest(formData(fields()), phoneDeps.deps)).type).toBe('limited')
    expect(phoneDeps.saved).toHaveLength(4)
  })

  it('returns an error and skips the notice when saving fails', async () => {
    const harness = deps({
      save: async () => {
        throw new Error('blob down')
      },
    })
    expect((await handleCallRequest(formData(fields()), harness.deps)).type).toBe('error')
    expect(harness.notified).toHaveLength(0)
  })
})

describe('call request responses', () => {
  it('returns JSON for the scripted form and a confirmation redirect without it', async () => {
    const saved = responseFor({ type: 'saved', record: null }, 'application/json')
    expect(saved.status).toBe(200)
    expect(await saved.json()).toEqual({ ok: true, code: 'saved' })

    const failed = responseFor({ type: 'error' }, 'application/json')
    expect(failed.status).toBe(500)
    expect(await failed.json()).toEqual({ ok: false, code: 'error' })
    expect(messageForCode('error', false)).toContain('dan@danzus.co')
    expect(CALL_REQUEST_SUCCESS).toBe('Dan will be in touch within one business day.')
    expect(CALL_REQUEST_HINT).toBe('Dan will be in touch within one business day.')
    expect(CALL_REQUEST_SUCCESS).not.toContain('Kel')
    expect(CALL_REQUEST_HINT).not.toContain('Kel')
    expect(messageForCode('saved', true)).toBe(CALL_REQUEST_SUCCESS)

    const page = responseFor({ type: 'saved', record: null }, 'text/html')
    expect(page.status).toBe(303)
    expect(page.headers.get('location')).toBe('/call-requested?status=saved')
    expect(responseFor({ type: 'rejected' }, 'text/html').headers.get('location')).toBe('/call-requested?status=error')
    expect(confirmationView('saved').message).toBe(CALL_REQUEST_SUCCESS)
    expect(confirmationView('error').message).toContain('dan@danzus.co')
  })
})

describe('call request notices', () => {
  const record: CallRequest = {
    id: ID,
    name: 'Ada Lovelace',
    phone: '+61412345678',
    trade: 'Plumber',
    suburb: 'Paddington',
    business: 'Plumber, Paddington',
    email: '',
    workflow: 'Free missed-call check',
    message: 'Suburb: Paddington',
    smsConsent: true,
    pageUrl: 'https://danzus.co/#about',
    createdAt: '2026-12-06T19:00:00.000Z',
  }

  it('emails Dan the saved fields and keeps texts optional', async () => {
    const email = callRequestEmailContent(record)
    expect(email.subject).toBe('Free check request: Plumber')
    expect(email.text).toContain('Name: Ada Lovelace')
    expect(email.text).toContain('Trade: Plumber')
    expect(email.text).toContain('Suburb: Paddington')
    expect(email.text).toContain('SMS consent: yes')
    expect(email.text).toContain('Page: https://danzus.co/#about')
    expect(email.text).not.toMatch(/—/)

    const texts: string[] = []
    await deliverCallRequest(record, delivery({ smsEnabled: false, texts }))
    expect(texts).toEqual([])

    await deliverCallRequest(record, delivery({ smsEnabled: true, texts }))
    expect(texts).toHaveLength(2)
    expect(texts[0]).toContain('Ada Lovelace')
    expect(texts[0]).toContain('0412 345 678')
    expect(texts[0].length).toBeLessThanOrEqual(320)
    expect(texts[1]).toBe(REQUESTER_CALL_REQUEST_TEXT)
    expect(texts[1]).toContain('Reply STOP')
    expect(texts[1].length).toBeLessThanOrEqual(160)
    expect(texts.join(' ')).not.toMatch(/—/)
  })

  it('texts the visitor only with consent, and skips them after they opted out', async () => {
    const quiet: string[] = []
    await deliverCallRequest({ ...record, smsConsent: false }, delivery({ smsEnabled: true, texts: quiet }))
    expect(quiet).toHaveLength(1)

    const opted: string[] = []
    await deliverCallRequest(record, delivery({ smsEnabled: true, texts: opted, optedOut: async () => true }))
    expect(opted).toHaveLength(1)

    const unknown: string[] = []
    await deliverCallRequest(
      record,
      delivery({
        smsEnabled: true,
        texts: unknown,
        optedOut: async () => {
          throw new Error('store down')
        },
      }),
    )
    expect(unknown).toHaveLength(1)
  })

  it('still finishes when email and text both throw', async () => {
    await expect(
      deliverCallRequest(record, {
        ...delivery({ smsEnabled: true, texts: [] }),
        sendEmail: async () => {
          throw new Error('resend down')
        },
        sendSms: async () => {
          throw new Error('twilio down')
        },
      }),
    ).resolves.toBeUndefined()
  })

  it('skips the email when RESEND_API_KEY is unset', async () => {
    const previous = process.env.RESEND_API_KEY
    delete process.env.RESEND_API_KEY
    try {
      await expect(sendCallRequestEmail(record)).resolves.toEqual({ sent: false, skipped: true })
    } finally {
      if (previous === undefined) delete process.env.RESEND_API_KEY
      else process.env.RESEND_API_KEY = previous
    }
  })

  it('keeps the owner text inside one short message', () => {
    const text = ownerCallRequestText({ ...record, message: 'x'.repeat(500) })
    expect(text.length).toBeLessThanOrEqual(320)
    expect(text.endsWith('...')).toBe(true)
  })
})

describe('call request form copy', () => {
  it('posts the form without JavaScript and uses the honest button label', () => {
    const form = readFileSync('app/ContactForm.tsx', 'utf8')
    expect(form).toContain('method="post"')
    expect(form).toContain('action="/api/call-request"')
    expect(form).toContain('FORM_SUBMIT_LABEL')
    expect(form).toContain('name="companyWebsite"')
    expect(form).toContain('name="phone"')
    expect(form).toContain('name="trade"')
    expect(form).toContain('name="suburb"')
    expect(form).toContain('required')
    expect(form).not.toContain('Book a free call')
    expect(form).not.toContain('mailto:')
    expect(form).not.toContain('Nothing is stored')
    expect(form).not.toContain('name="email"')
    expect(form).not.toContain('name="business"')
    expect(form).not.toMatch(/—/)

    const home = readFileSync('app/page.tsx', 'utf8')
    expect(home).toContain('HERO_COPY.primaryCta')
    expect(home).not.toContain('A number on the form is optional.')

    const privacy = readFileSync('app/privacy/page.tsx', 'utf8').replace(/\s+/g, ' ')
    expect(privacy).toContain(
      'If you use the free-check form, we keep your name, trade, suburb, and mobile, along with the time you sent it and the page address it came from.',
    )
    expect(privacy).not.toMatch(/—/)
  })
})

function responseFor(result: SubmitResult, accept: string) {
  return callRequestResponse(new Request('https://danzus.co/api/call-request', { headers: { accept } }), result)
}

function delivery(input: { smsEnabled: boolean; texts: string[]; optedOut?: DeliverDeps['optedOut'] }): DeliverDeps {
  return {
    sendEmail: vi.fn(async () => undefined),
    sendSms: async (message) => {
      input.texts.push(message.body)
    },
    smsEnabled: input.smsEnabled,
    ownerPhone: '+19167490473',
    fromNumber: '+19164046129',
    optedOut: input.optedOut ?? (async () => false),
  }
}
