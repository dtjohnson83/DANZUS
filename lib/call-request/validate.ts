import { z } from 'zod'
import { TRADES } from '@/lib/call-request/copy'
import { pickPageUrl } from '@/lib/call-request/page-url'
import { normalizeAuMobile } from '@/lib/call-request/au-mobile'
import type { CallRequest } from '@/lib/call-request/types'
import { REAL_ESTATE_ROLES } from '@/lib/real-estate-copy'

const formSchema = z.object({
  name: z.string().trim().min(1).max(120),
  trade: z.enum(TRADES),
  suburb: z.string().trim().min(1).max(80),
})

const realEstateSchema = z.object({
  name: z.string().trim().min(1).max(120),
  agency: z.string().trim().min(1).max(120),
  role: z.enum(REAL_ESTATE_ROLES),
  suburb: z.string().trim().min(1).max(80),
})

export function honeypotFilled(form: FormData): boolean {
  return String(form.get('companyWebsite') ?? '').trim().length > 0
}

export function parseCallRequest(
  form: FormData,
  input: { id: string; now: Date; requestHost: string; referer: string | null },
): CallRequest | null {
  const phone = normalizeAuMobile(singleLine(String(form.get('phone') ?? '')))
  if (!phone) return null
  const pageUrl = pickPageUrl(String(form.get('page') ?? ''), input.referer, input.requestHost)
  const smsConsent = String(form.get('smsConsent') ?? '') === 'yes'
  if (singleLine(String(form.get('source') ?? '')) === 'real-estate') {
    const parsed = realEstateSchema.safeParse({
      name: singleLine(String(form.get('name') ?? '')),
      agency: singleLine(String(form.get('agency') ?? '')),
      role: singleLine(String(form.get('role') ?? '')),
      suburb: singleLine(String(form.get('suburb') ?? '')),
    })
    if (!parsed.success) return null
    const { name, agency, role, suburb } = parsed.data
    return {
      id: input.id,
      name,
      phone,
      trade: role,
      suburb,
      business: `${agency}, ${suburb}`,
      email: '',
      workflow: 'Free admin check',
      message: `Agency: ${agency}. Role: ${role}. Suburb: ${suburb}`,
      smsConsent,
      pageUrl,
      createdAt: input.now.toISOString(),
      source: 'real-estate',
      agency,
      role,
    }
  }
  const parsed = formSchema.safeParse({
    name: singleLine(String(form.get('name') ?? '')),
    trade: singleLine(String(form.get('trade') ?? '')),
    suburb: singleLine(String(form.get('suburb') ?? '')),
  })
  if (!parsed.success) return null
  const trade = parsed.data.trade
  const suburb = parsed.data.suburb
  return {
    id: input.id,
    name: parsed.data.name,
    phone,
    trade,
    suburb,
    business: `${trade}, ${suburb}`,
    email: '',
    workflow: 'Free missed-call check',
    message: `Suburb: ${suburb}`,
    smsConsent,
    pageUrl,
    createdAt: input.now.toISOString(),
  }
}

function singleLine(value: string): string {
  return value.replace(/[\u0000-\u001F\u007F]/g, ' ').replace(/\s+/g, ' ').trim()
}
