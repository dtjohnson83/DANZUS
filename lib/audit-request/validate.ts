import { z } from 'zod'
import { AUDIT_REQUEST_TYPES } from '@/lib/audit-request/copy'
import { pickAuditPageUrl } from '@/lib/audit-request/page-url'
import { normalizePhone } from '@/lib/lead-flow/phone'
import type { AuditRequest } from '@/lib/audit-request/types'

const formSchema = z.object({
  requestType: z.enum(AUDIT_REQUEST_TYPES),
  name: z.string().trim().min(1).max(120),
  business: z.string().trim().min(1).max(160),
  cityState: z.string().trim().min(2).max(120),
  trade: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(160),
  questions: z.string().trim().max(2000),
})

export function honeypotFilled(form: FormData): boolean {
  return String(form.get('companyWebsite') ?? '').trim().length > 0
}

export function parseAuditRequest(
  form: FormData,
  input: { id: string; now: Date; requestHost: string; referer: string | null },
): AuditRequest | null {
  const website = normalizeWebsite(singleLine(String(form.get('website') ?? '')))
  const rawPhone = singleLine(String(form.get('phone') ?? ''))
  const phone = rawPhone ? normalizePhone(rawPhone) : ''
  if (rawPhone && !phone) return null
  const parsed = formSchema.safeParse({
    requestType: singleLine(String(form.get('requestType') ?? '')),
    name: singleLine(String(form.get('name') ?? '')),
    business: singleLine(String(form.get('business') ?? '')),
    cityState: singleLine(String(form.get('cityState') ?? '')),
    trade: singleLine(String(form.get('trade') ?? '')),
    email: singleLine(String(form.get('email') ?? '')),
    questions: messageText(String(form.get('questions') ?? '')),
  })
  if (!website || !parsed.success) return null
  return {
    id: input.id,
    requestType: parsed.data.requestType,
    name: parsed.data.name,
    business: parsed.data.business,
    website,
    cityState: parsed.data.cityState,
    trade: parsed.data.trade,
    email: parsed.data.email,
    phone: phone || '',
    questions: parsed.data.questions,
    pageUrl: pickAuditPageUrl(String(form.get('page') ?? ''), input.referer, input.requestHost),
    createdAt: input.now.toISOString(),
  }
}

export function normalizeWebsite(value: string): string | null {
  const trimmed = value.trim()
  if (!trimmed || trimmed.length > 300) return null
  if (/[\s<>]/.test(trimmed)) return null
  const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`
  try {
    const url = new URL(withProtocol)
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return null
    if (url.username || url.password) return null
    const host = url.hostname.toLowerCase()
    if (!host.includes('.') || host.includes('javascript')) return null
    return url.toString()
  } catch {
    return null
  }
}

function singleLine(value: string): string {
  return value.replace(/[\u0000-\u001F\u007F]/g, ' ').replace(/\s+/g, ' ').trim()
}

function messageText(value: string): string {
  return value.replace(/\u0000/g, '').replace(/\r\n/g, '\n').trim()
}
