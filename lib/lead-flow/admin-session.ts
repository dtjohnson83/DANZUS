import { createHash, createHmac, hkdfSync, randomBytes, timingSafeEqual } from 'node:crypto'
import {
  clearLoginFailures,
  isLoginLimited,
  recordLoginFailure,
  type FailureLog,
} from '@/lib/lead-flow/login-rate-limit'

export const DEMO_COOKIE = 'lead_demo_session'
export const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000
export const SESSION_MAX_AGE_SECONDS = SESSION_TTL_MS / 1000
export const MIN_SESSION_SECRET_LENGTH = 32

const SESSION_INFO = 'lead-demo-session-v2'
const SESSION_CLOCK_SKEW_MS = 60_000
const MAX_COOKIE_LENGTH = 512
const MAX_COMPARE_CHARS = 4096

export type SessionCookieOptions = {
  httpOnly: true
  sameSite: 'lax'
  secure: boolean
  path: '/demo'
  maxAge: number
}

export type LoginResult =
  | { type: 'unconfigured' }
  | { type: 'rate_limited' }
  | { type: 'invalid' }
  | { type: 'ok'; token: string }

/**
 * Cookie value is a random HMAC-signed token with an expiry inside the signature.
 * DEMO_SESSION_SECRET is the key. The password is mixed in so changing it
 * invalidates cookies already issued. The password is not recoverable from the cookie.
 */
export function readDemoAuthConfig(): { password: string; secret: string } {
  return {
    password: process.env.DEMO_ADMIN_PASSWORD ?? '',
    secret: process.env.DEMO_SESSION_SECRET ?? '',
  }
}

export function isSessionSecretConfigured(secret: string): boolean {
  return secret.length >= MIN_SESSION_SECRET_LENGTH
}

export function passwordsMatch(given: string, expected: string): boolean {
  const equal = fixedEqual(given, expected)
  if (!given || !expected) return false
  return equal
}

export function createSessionToken(password: string, secret: string, now = Date.now()): string {
  if (!password || !isSessionSecretConfigured(secret)) {
    throw new Error('Demo session is not configured')
  }
  const payload = Buffer.from(
    JSON.stringify({
      exp: now + SESSION_TTL_MS,
      n: randomBytes(16).toString('base64url'),
    }),
    'utf8',
  ).toString('base64url')
  return `v1.${payload}.${sign(payload, password, secret)}`
}

export function sessionMatches(
  cookieValue: string | undefined,
  password: string,
  secret: string,
  now = Date.now(),
): boolean {
  if (!cookieValue || !password || !isSessionSecretConfigured(secret)) return false
  if (cookieValue.length > MAX_COOKIE_LENGTH) return false
  const parts = cookieValue.split('.')
  if (parts.length !== 3 || parts[0] !== 'v1' || !parts[1] || !parts[2]) return false
  const payload = parts[1]
  const signatureOk = fixedEqual(parts[2], sign(payload, password, secret))
  if (!signatureOk) return false

  let parsed: unknown
  try {
    parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'))
  } catch {
    return false
  }
  if (!parsed || typeof parsed !== 'object') return false
  const exp = (parsed as { exp?: unknown }).exp
  const nonce = (parsed as { n?: unknown }).n
  if (typeof exp !== 'number' || !Number.isFinite(exp)) return false
  if (typeof nonce !== 'string' || nonce.length < 16) return false
  if (exp <= now) return false
  if (exp > now + SESSION_TTL_MS + SESSION_CLOCK_SKEW_MS) return false
  return true
}

export function sessionCookieOptions(maxAge: number, forwardedProto?: string | null): SessionCookieOptions {
  const proto = forwardedProto?.split(',')[0]?.trim()
  return {
    httpOnly: true,
    sameSite: 'lax',
    // Production (including Vercel) is HTTPS. A client-supplied http proto must not turn this off.
    secure: process.env.NODE_ENV === 'production' || proto === 'https',
    path: '/demo',
    maxAge,
  }
}

export function resolveLogin(input: {
  given: string
  password: string
  secret: string
  failures: FailureLog
  key: string
  now?: number
}): LoginResult {
  const now = input.now ?? Date.now()
  if (isLoginLimited(input.failures, input.key, now)) return { type: 'rate_limited' }
  if (!input.password || !isSessionSecretConfigured(input.secret)) return { type: 'unconfigured' }
  if (!passwordsMatch(input.given, input.password)) {
    recordLoginFailure(input.failures, input.key, now)
    return { type: 'invalid' }
  }
  clearLoginFailures(input.failures, input.key)
  return { type: 'ok', token: createSessionToken(input.password, input.secret, now) }
}

function sign(payload: string, password: string, secret: string): string {
  return createHmac('sha256', signingKey(secret, password)).update(`v1.${payload}`).digest('base64url')
}

function signingKey(secret: string, password: string): Buffer {
  return Buffer.from(hkdfSync('sha256', secret, SESSION_INFO, password, 32))
}

function fixedEqual(left: string, right: string): boolean {
  const tooLong = left.length > MAX_COMPARE_CHARS || right.length > MAX_COMPARE_CHARS
  const a = createHash('sha256').update(tooLong ? '' : left, 'utf8').digest()
  const b = createHash('sha256').update(tooLong ? '\0' : right, 'utf8').digest()
  const equal = timingSafeEqual(a, b)
  if (tooLong) return false
  return equal
}
