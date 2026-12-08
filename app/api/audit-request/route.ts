import { after } from 'next/server'
import { auditRequestResponse, handleAuditRequest } from '@/lib/audit-request/handle'
import { allowCallRequest, auditRequestHits, clientAddressKey } from '@/lib/audit-request/limit'
import { deliverSavedAuditRequest } from '@/lib/audit-request/runtime'
import { resolveAuditRequestStore } from '@/lib/audit-request/store'
import type { AuditRequest } from '@/lib/audit-request/types'
import { requestHost } from '@/lib/call-request/page-url'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function POST(request: Request) {
  let form: FormData
  try {
    form = await request.formData()
  } catch {
    return auditRequestResponse(request, { type: 'invalid' })
  }

  const store = resolveAuditRequestStore()
  const result = await handleAuditRequest(form, {
    now: () => new Date(),
    host: requestHost(request),
    origin: request.headers.get('origin'),
    referer: request.headers.get('referer'),
    ipKey: clientAddressKey(
      request.headers.get('x-vercel-forwarded-for') ?? request.headers.get('x-forwarded-for'),
      request.headers.get('x-real-ip'),
    ),
    allow: (key, limit, now) => allowCallRequest(auditRequestHits, key, limit, now),
    id: () => crypto.randomUUID(),
    save: (record) => store.save(record),
    notify: (record) => scheduleNotice(record),
  })
  return auditRequestResponse(request, result)
}

export function GET() {
  return new Response('Method not allowed', { status: 405 })
}

/**
 * Email runs after the response is sent. A Resend failure cannot change the
 * confirmation. This route does not send a text.
 */
function scheduleNotice(record: AuditRequest): Promise<void> {
  try {
    after(() => deliverSavedAuditRequest(record))
    return Promise.resolve()
  } catch (error) {
    console.error('Could not schedule audit request notice', error)
    return deliverSavedAuditRequest(record)
  }
}
