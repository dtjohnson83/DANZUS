import { Resend } from 'resend'
import { AUDIT_REQUEST_LABELS, type AuditRequestType } from '@/lib/audit-request/copy'
import type { AuditRequest } from '@/lib/audit-request/types'
import { formatPhone } from '@/lib/lead-flow/phone'

/** Service notice to Dan. Not a marketing email. No text is sent from this form. */
const FROM = 'DANZUS <dan@danzus.co>'
const LEAD_TO = 'dan@danzus.co'

export function auditRequestEmailContent(record: AuditRequest): { subject: string; text: string } {
  const subject = subjectFor(record.requestType, record.business)
  const text = [
    'New audit request',
    '',
    `Request type: ${record.requestType}`,
    `Request: ${AUDIT_REQUEST_LABELS[record.requestType]}`,
    `Name: ${record.name}`,
    `Business: ${record.business}`,
    `Website: ${record.website}`,
    `City and state: ${record.cityState}`,
    `Trade: ${record.trade}`,
    `Email: ${record.email}`,
    `Phone: ${record.phone ? formatPhone(record.phone) : 'Not given'}`,
    `Questions customers ask: ${record.questions || 'None'}`,
    '',
    `Page: ${record.pageUrl}`,
    `Time: ${record.createdAt}`,
    '',
    'No text is sent from this form.',
  ].join('\n')
  return { subject, text }
}

export function subjectFor(type: AuditRequestType, business: string): string {
  const name = oneLine(business)
  if (type === 'free-audit') return `AI audit request: ${name}`
  if (type === 'paid-report') return `Paid AI report request: ${name}`
  if (type === 'gbp-99') return `GBP tune-up request: ${name} ($99 audit)`
  return `GBP tune-up request: ${name} ($199 tune-up)`
}

/**
 * Email Dan only. There is no text path on this form.
 * Failures are logged and swallowed. The saved request is already durable.
 */
export async function deliverAuditRequest(
  record: AuditRequest,
  deps: { sendEmail: (record: AuditRequest) => Promise<unknown> },
): Promise<void> {
  await deps.sendEmail(record).catch((error) => {
    console.error('Audit request email failed', resendFailureCode(error))
  })
}

export async function sendAuditRequestEmail(record: AuditRequest): Promise<{ sent: boolean; skipped: boolean }> {
  const key = process.env.RESEND_API_KEY
  if (!key) {
    console.error('RESEND_API_KEY is not set; audit request email skipped')
    return { sent: false, skipped: true }
  }
  const { subject, text } = auditRequestEmailContent(record)
  const resend = new Resend(key)
  const sent = await resend.emails.send(
    {
      from: FROM,
      to: LEAD_TO,
      replyTo: record.email,
      subject,
      text,
      html: `<pre style="font-family:Georgia,serif;white-space:pre-wrap">${escapeHtml(text)}</pre>`,
    },
    { idempotencyKey: `audit-request/${record.id}`.slice(0, 256) },
  )
  if (sent.error) {
    console.error('Audit request email was rejected', resendFailureCode(sent.error))
    return { sent: false, skipped: false }
  }
  return { sent: true, skipped: false }
}

/** Status or error code only. Never the Resend message, which can carry the request body. */
export function resendFailureCode(error: unknown): string | number {
  if (!error || typeof error !== 'object') return 'unknown'
  const record = error as { statusCode?: unknown; code?: unknown; name?: unknown }
  if (typeof record.statusCode === 'number' || typeof record.statusCode === 'string') return record.statusCode
  if (typeof record.code === 'number' || typeof record.code === 'string') return record.code
  if (typeof record.name === 'string' && record.name !== 'Error') return record.name
  return 'unknown'
}

function oneLine(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 80)
}

function escapeHtml(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}
