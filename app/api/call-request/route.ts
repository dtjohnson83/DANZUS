import { after } from 'next/server'
import { callRequestResponse, handleCallRequest } from '@/lib/call-request/handle'
import { allowCallRequest, callRequestHits, clientAddressKey } from '@/lib/call-request/limit'
import { requestHost } from '@/lib/call-request/page-url'
import { deliverSavedCallRequest } from '@/lib/call-request/runtime'
import { resolveCallRequestStore } from '@/lib/call-request/store'
import type { CallRequest } from '@/lib/call-request/types'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function POST(request: Request) {
  let form: FormData
  try {
    form = await request.formData()
  } catch {
    return callRequestResponse(request, { type: 'invalid' })
  }

  const store = resolveCallRequestStore()
  const result = await handleCallRequest(form, {
    now: () => new Date(),
    host: requestHost(request),
    origin: request.headers.get('origin'),
    referer: request.headers.get('referer'),
    ipKey: clientAddressKey(
      request.headers.get('x-vercel-forwarded-for') ?? request.headers.get('x-forwarded-for'),
      request.headers.get('x-real-ip'),
    ),
    allow: (key, limit, now) => allowCallRequest(callRequestHits, key, limit, now),
    id: () => crypto.randomUUID(),
    save: (record) => store.save(record),
    notify: (record) => scheduleNotice(record),
  })
  return callRequestResponse(request, result)
}

export function GET() {
  return new Response('Method not allowed', { status: 405 })
}

/**
 * Email and text run after the response is sent. A Twilio or Resend failure
 * cannot change the confirmation, and a slow text cannot hold the page.
 */
function scheduleNotice(record: CallRequest): Promise<void> {
  try {
    after(() => deliverSavedCallRequest(record))
    return Promise.resolve()
  } catch (error) {
    console.error('Could not schedule call request notice', error)
    return deliverSavedCallRequest(record)
  }
}
