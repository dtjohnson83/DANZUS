import { createHash } from 'node:crypto'

/** Submissions remembered on this server instance. */
export const CALL_REQUEST_IP_LIMIT = 8
export const CALL_REQUEST_PHONE_LIMIT = 4
export const CALL_REQUEST_GLOBAL_LIMIT = 40
export const CALL_REQUEST_WINDOW_MS = 10 * 60 * 1000

const MAX_KEYS = 500

export type HitLog = Map<string, number[]>

/**
 * Best-effort limiter for one Vercel function instance. Isolates do not share
 * memory, so this slows a burst against a warm instance without a paid store.
 */
export const callRequestHits: HitLog = new Map()

export function clientAddressKey(forwardedFor: string | null, realIp: string | null): string {
  const forwarded = forwardedFor?.split(',')[0]?.trim() ?? ''
  const ip = forwarded || realIp?.trim() || ''
  if (!ip) return 'unknown'
  return createHash('sha256').update(ip).digest('hex')
}

export function allowCallRequest(
  log: HitLog,
  key: string,
  limit: number,
  now: number,
  windowMs = CALL_REQUEST_WINDOW_MS,
): boolean {
  const recent = (log.get(key) ?? []).filter((time) => now - time < windowMs)
  if (log.size > MAX_KEYS) {
    for (const [stored, times] of log) {
      const last = times[times.length - 1] ?? 0
      if (times.length === 0 || now - last >= windowMs) log.delete(stored)
    }
  }
  if (recent.length >= limit) {
    log.set(key, recent)
    return false
  }
  recent.push(now)
  log.set(key, recent)
  return true
}
