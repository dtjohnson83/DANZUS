import { z } from 'zod'
import { WORKFLOWS } from '@/lib/call-request/copy'
import { pickPageUrl } from '@/lib/call-request/page-url'
import { normalizePhone } from '@/lib/lead-flow/phone'
import type { CallRequest } from '@/lib/call-request/types'

const formSchema = z.object({
  name: z.string().trim().min(1).max(120),
  business: z.string().trim().min(1).max(160),
  email: z.string().trim().email().max(160),
  workflow: z.enum(WORKFLOWS),
  message: z.string().trim().max(2000),
})

export function honeypotFilled(form: FormData): boolean {
  return String(form.get('companyWebsite') ?? '').trim().length > 0
}

export function parseCallRequest(
  form: FormData,
  input: { id: string; now: Date; requestHost: string; referer: string | null },
): CallRequest | null {
  const phone = normalizePhone(singleLine(String(form.get('phone') ?? '')))
  const parsed = formSchema.safeParse({
    name: singleLine(String(form.get('name') ?? '')),
    business: singleLine(String(form.get('business') ?? '')),
    email: singleLine(String(form.get('email') ?? '')),
    workflow: singleLine(String(form.get('workflow') ?? '')),
    message: messageText(String(form.get('details') ?? '')),
  })
  if (!phone || !parsed.success) return null
  return {
    id: input.id,
    name: parsed.data.name,
    phone,
    business: parsed.data.business,
    email: parsed.data.email,
    workflow: parsed.data.workflow,
    message: parsed.data.message,
    smsConsent: String(form.get('smsConsent') ?? '') === 'yes',
    pageUrl: pickPageUrl(String(form.get('page') ?? ''), input.referer, input.requestHost),
    createdAt: input.now.toISOString(),
  }
}

function singleLine(value: string): string {
  return value.replace(/[\u0000-\u001F\u007F]/g, ' ').replace(/\s+/g, ' ').trim()
}

function messageText(value: string): string {
  return value.replace(/\u0000/g, '').replace(/\r\n/g, '\n').trim()
}
