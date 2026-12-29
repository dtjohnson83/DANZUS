import { z } from 'zod'
import { TRADES } from '@/lib/call-request/copy'
import { pickPageUrl } from '@/lib/call-request/page-url'
import { normalizeAuMobile } from '@/lib/call-request/au-mobile'
import type { CallRequest } from '@/lib/call-request/types'

const formSchema = z.object({
  name: z.string().trim().min(1).max(120),
  trade: z.enum(TRADES),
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
  const parsed = formSchema.safeParse({
    name: singleLine(String(form.get('name') ?? '')),
    trade: singleLine(String(form.get('trade') ?? '')),
    suburb: singleLine(String(form.get('suburb') ?? '')),
  })
  if (!phone || !parsed.success) return null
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
    smsConsent: String(form.get('smsConsent') ?? '') === 'yes',
    pageUrl: pickPageUrl(String(form.get('page') ?? ''), input.referer, input.requestHost),
    createdAt: input.now.toISOString(),
  }
}

function singleLine(value: string): string {
  return value.replace(/[\u0000-\u001F\u007F]/g, ' ').replace(/\s+/g, ' ').trim()
}
