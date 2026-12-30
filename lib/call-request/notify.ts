import { Resend } from 'resend'
import { REQUESTER_CALL_REQUEST_TEXT } from '@/lib/call-request/copy'
import { contactLeadBody } from '@/lib/call-request/note'
import type { CallRequest } from '@/lib/call-request/types'
import { formatPhone, phonesEqual } from '@/lib/lead-flow/phone'

/** Service notice to Dan. Not a marketing email. */
const FROM = 'DANZUS <dan@danzus.co>'
const LEAD_TO = 'dan@danzus.co'

export type SmsMessage = { to: string; from: string; body: string }

export type DeliverDeps = {
  sendEmail: (record: CallRequest) => Promise<unknown>
  sendSms: (message: SmsMessage) => Promise<void>
  smsEnabled: boolean
  ownerPhone: string
  fromNumber: string
  optedOut: (phone: string) => Promise<boolean>
}

export function callRequestEmailContent(record: CallRequest): { subject: string; text: string } {
  const realEstate = record.source === 'real-estate'
  const subject = realEstate
    ? `Free admin check request: ${oneLine(record.agency || record.business)}`
    : `Free check request: ${oneLine(record.trade || record.business)}`
  const text = [
    realEstate ? 'New free real estate admin check request' : 'New free overdue invoice check request',
    '',
    contactLeadBody({
      name: record.name,
      business: record.business,
      email: record.email,
      phone: formatPhone(record.phone),
      workflow: record.workflow,
      details: record.message,
      smsConsent: record.smsConsent,
      trade: record.trade,
      suburb: record.suburb,
      source: record.source,
      agency: record.agency,
      role: record.role,
    }),
    '',
    `Page: ${record.pageUrl}`,
    `Time: ${record.createdAt}`,
  ].join('\n')
  return { subject, text }
}

export function ownerCallRequestText(record: CallRequest): string {
  const detail = record.message.replace(/\s+/g, ' ').trim()
  const text = [
    record.source === 'real-estate' ? 'DANZUS real estate admin check.' : 'DANZUS free check request.',
    `${record.name}, ${record.agency || record.trade || record.business}.`,
    formatPhone(record.phone) + '.',
    record.suburb ? `Suburb: ${record.suburb}.` : '',
    detail,
  ]
    .filter(Boolean)
    .join(' ')
  if (text.length <= 320) return text
  return `${text.slice(0, 317).trimEnd()}...`
}

/**
 * Email Dan, and text when CALL_REQUEST_SMS=1 and Twilio credentials exist.
 * Failures are logged and swallowed. The saved request is already durable.
 */
export async function deliverCallRequest(record: CallRequest, deps: DeliverDeps): Promise<void> {
  await Promise.all([
    deps.sendEmail(record).catch((error) => {
      console.error('Call request email failed')
      console.error(error)
    }),
    sendCallRequestTexts(record, deps).catch((error) => {
      console.error('Call request text failed')
      console.error(error)
    }),
  ])
}

async function sendCallRequestTexts(record: CallRequest, deps: DeliverDeps): Promise<void> {
  if (!deps.smsEnabled || !deps.ownerPhone || !deps.fromNumber) return
  const tasks: Promise<unknown>[] = [
    deps
      .sendSms({ to: deps.ownerPhone, from: deps.fromNumber, body: ownerCallRequestText(record) })
      .catch((error) => {
        console.error('Owner call-request text failed')
        console.error(error)
      }),
  ]
  const canTextRequester =
    record.smsConsent &&
    !phonesEqual(record.phone, deps.ownerPhone) &&
    !phonesEqual(record.phone, deps.fromNumber)
  if (canTextRequester) {
    const optedOut = await deps.optedOut(record.phone).catch((error) => {
      console.error('Could not check text opt-out before a call request text')
      console.error(error)
      return true
    })
    if (!optedOut) {
      tasks.push(
        deps
          .sendSms({ to: record.phone, from: deps.fromNumber, body: REQUESTER_CALL_REQUEST_TEXT })
          .catch((error) => {
            console.error('Requester call-request text failed')
            console.error(error)
          }),
      )
    }
  }
  await Promise.all(tasks)
}

export async function sendCallRequestEmail(record: CallRequest): Promise<{ sent: boolean; skipped: boolean }> {
  const key = process.env.RESEND_API_KEY
  if (!key) {
    console.error('RESEND_API_KEY is not set; call request email skipped')
    return { sent: false, skipped: true }
  }
  const { subject, text } = callRequestEmailContent(record)
  const resend = new Resend(key)
  const sent = await resend.emails.send(
    {
      from: FROM,
      to: LEAD_TO,
      ...(record.email ? { replyTo: record.email } : {}),
      subject,
      text,
      html: `<pre style="font-family:Georgia,serif;white-space:pre-wrap">${escapeHtml(text)}</pre>`,
    },
    { idempotencyKey: `call-request/${record.id}`.slice(0, 256) },
  )
  if (sent.error) {
    console.error('Call request email was rejected', sent.error.message)
    return { sent: false, skipped: false }
  }
  return { sent: true, skipped: false }
}

function oneLine(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').slice(0, 120)
}

function escapeHtml(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}
