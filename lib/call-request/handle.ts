import {
  CALL_REQUEST_GLOBAL_LIMIT,
  CALL_REQUEST_IP_LIMIT,
  CALL_REQUEST_PHONE_LIMIT,
} from '@/lib/call-request/limit'
import { isSameSiteSubmission } from '@/lib/call-request/page-url'
import type { CallRequest } from '@/lib/call-request/types'
import { honeypotFilled, parseCallRequest } from '@/lib/call-request/validate'

export type SubmitDeps = {
  now: () => Date
  host: string
  origin: string | null
  referer: string | null
  ipKey: string
  allow: (key: string, limit: number, now: number) => boolean
  id: () => string
  save: (record: CallRequest) => Promise<void>
  notify: (record: CallRequest) => Promise<void>
}

export type SubmitResult =
  | { type: 'saved'; record: CallRequest | null }
  | { type: 'invalid' }
  | { type: 'limited' }
  | { type: 'rejected' }
  | { type: 'error' }

/**
 * Save first. Notification failures stay inside `notify` and still return saved.
 * A filled honeypot looks like success and is not stored.
 */
export async function handleCallRequest(form: FormData, deps: SubmitDeps): Promise<SubmitResult> {
  const nowMs = deps.now().getTime()
  if (!allowKind(deps, `ip:${deps.ipKey}`, CALL_REQUEST_IP_LIMIT, nowMs, 'ip')) return { type: 'limited' }
  if (!allowKind(deps, 'global', CALL_REQUEST_GLOBAL_LIMIT, nowMs, 'global')) return { type: 'limited' }
  if (!isSameSiteSubmission(deps.host, deps.origin, deps.referer)) return { type: 'rejected' }
  if (honeypotFilled(form)) {
    console.error('Ignored a call request that filled the honeypot field')
    return { type: 'saved', record: null }
  }

  const record = parseCallRequest(form, {
    id: deps.id(),
    now: deps.now(),
    requestHost: deps.host,
    referer: deps.referer,
  })
  if (!record) return { type: 'invalid' }
  if (!allowKind(deps, `phone:${record.phone}`, CALL_REQUEST_PHONE_LIMIT, nowMs, 'phone')) return { type: 'limited' }

  try {
    await deps.save(record)
  } catch (error) {
    console.error('Call request save failed')
    console.error(error)
    return { type: 'error' }
  }

  try {
    await deps.notify(record)
  } catch (error) {
    console.error('Call request notice failed')
    console.error(error)
  }
  return { type: 'saved', record }
}

function allowKind(deps: SubmitDeps, key: string, limit: number, now: number, kind: string): boolean {
  if (deps.allow(key, limit, now)) return true
  console.error('Call request rate limit', kind)
  return false
}

export function callRequestResponse(request: Request, result: SubmitResult): Response {
  const wantsJson = (request.headers.get('accept') ?? '').includes('application/json')
  const code = publicCode(result)
  if (wantsJson) {
    const ok = result.type === 'saved'
    return Response.json(ok ? { ok: true, code: 'saved' } : { ok: false, code }, {
      status: httpStatus(result.type),
      headers: { 'Cache-Control': 'no-store' },
    })
  }
  return new Response(null, {
    status: 303,
    headers: {
      Location: `/call-requested?status=${code}`,
      'Cache-Control': 'no-store',
    },
  })
}

function publicCode(result: SubmitResult): 'saved' | 'invalid' | 'limited' | 'error' {
  if (result.type === 'saved') return 'saved'
  if (result.type === 'invalid') return 'invalid'
  if (result.type === 'limited') return 'limited'
  return 'error'
}

function httpStatus(type: SubmitResult['type']): number {
  if (type === 'saved') return 200
  if (type === 'limited') return 429
  if (type === 'error') return 500
  return 400
}
