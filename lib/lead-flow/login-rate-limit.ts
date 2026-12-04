import { createHash } from 'node:crypto'

/** Failed password attempts remembered on this server instance. */
export const LOGIN_FAILURE_LIMIT = 8
/** Shared ceiling so rotating addresses on one instance still gets stopped. */
export const LOGIN_GLOBAL_FAILURE_LIMIT = 40
export const LOGIN_WINDOW_MS = 15 * 60 * 1000

const GLOBAL_KEY = '*'
const MAX_BUCKETS = 500

type Bucket = { count: number; resetAt: number }

export type FailureLog = Map<string, Bucket>

/**
 * Best-effort limiter for a Vercel function instance. Serverless isolates do not
 * share memory, so this slows repeated guesses against a warm instance without
 * a Redis add-on. Counters reset when the instance shuts down.
 */
export const loginFailureLog: FailureLog = new Map()

export function loginAttemptKey(forwardedFor: string | null, realIp: string | null): string {
  const forwarded = forwardedFor?.split(',')[0]?.trim() ?? ''
  const ip = forwarded || realIp?.trim() || ''
  if (!ip) return 'unknown'
  return createHash('sha256').update(ip).digest('hex')
}

export function isLoginLimited(log: FailureLog, key: string, now: number): boolean {
  pruneLoginFailures(log, now)
  return overLimit(log.get(key), now, LOGIN_FAILURE_LIMIT) || overLimit(log.get(GLOBAL_KEY), now, LOGIN_GLOBAL_FAILURE_LIMIT)
}

export function recordLoginFailure(log: FailureLog, key: string, now: number): void {
  pruneLoginFailures(log, now)
  bump(log, key, now)
  if (key !== GLOBAL_KEY) bump(log, GLOBAL_KEY, now)
}

export function clearLoginFailures(log: FailureLog, key: string): void {
  if (key === GLOBAL_KEY) return
  log.delete(key)
}

export function pruneLoginFailures(log: FailureLog, now: number): void {
  for (const [key, bucket] of log) {
    if (now >= bucket.resetAt) log.delete(key)
  }
  if (log.size <= MAX_BUCKETS) return
  const oldest = [...log.entries()]
    .filter(([key]) => key !== GLOBAL_KEY)
    .sort((a, b) => a[1].resetAt - b[1].resetAt)
  const extra = log.size - MAX_BUCKETS
  for (const [key] of oldest.slice(0, extra)) log.delete(key)
}

function overLimit(bucket: Bucket | undefined, now: number, limit: number): boolean {
  if (!bucket || now >= bucket.resetAt) return false
  return bucket.count >= limit
}

function bump(log: FailureLog, key: string, now: number): void {
  const current = log.get(key)
  if (!current || now >= current.resetAt) {
    log.set(key, { count: 1, resetAt: now + LOGIN_WINDOW_MS })
    return
  }
  current.count += 1
}
