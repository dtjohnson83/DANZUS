import { createHmac } from 'node:crypto'
import { describe, expect, it } from 'vitest'
import {
  MIN_SESSION_SECRET_LENGTH,
  SESSION_MAX_AGE_SECONDS,
  SESSION_TTL_MS,
  createSessionToken,
  passwordsMatch,
  resolveLogin,
  sessionCookieOptions,
  sessionMatches,
} from '@/lib/lead-flow/admin-session'
import {
  LOGIN_FAILURE_LIMIT,
  LOGIN_GLOBAL_FAILURE_LIMIT,
  LOGIN_WINDOW_MS,
  loginAttemptKey,
  type FailureLog,
} from '@/lib/lead-flow/login-rate-limit'

const PASSWORD = 'correct-horse'
const SECRET = 'test-session-secret-0123456789abcd'
const NOW = 1_700_000_000_000

describe('demo admin session', () => {
  it('issues a fresh signed cookie that expires in 7 days', () => {
    const first = createSessionToken(PASSWORD, SECRET, NOW)
    const second = createSessionToken(PASSWORD, SECRET, NOW)
    expect(first).not.toBe(second)
    expect(first.startsWith('v1.')).toBe(true)
    expect(first.includes(PASSWORD)).toBe(false)
    expect(first.includes(SECRET)).toBe(false)
    expect(sessionMatches(first, PASSWORD, SECRET, NOW)).toBe(true)
    expect(sessionMatches(second, PASSWORD, SECRET, NOW)).toBe(true)
    expect(sessionMatches(first, PASSWORD, SECRET, NOW + SESSION_TTL_MS - 1)).toBe(true)
    expect(sessionMatches(first, PASSWORD, SECRET, NOW + SESSION_TTL_MS)).toBe(false)
    expect(SESSION_MAX_AGE_SECONDS * 1000).toBe(SESSION_TTL_MS)
  })

  it('rejects the old fixed password-derived cookie', () => {
    const legacy = createHmac('sha256', PASSWORD).update('lead-demo-session-v1').digest('hex')
    expect(sessionMatches(legacy, PASSWORD, SECRET, NOW)).toBe(false)
    expect(createSessionToken(PASSWORD, SECRET, NOW)).not.toBe(legacy)
  })

  it('rejects a tampered, expired, or rebound cookie', () => {
    const token = createSessionToken(PASSWORD, SECRET, NOW)
    const [version, payload, signature] = token.split('.')
    const flipped = signature.endsWith('A') ? `${signature.slice(0, -1)}B` : `${signature.slice(0, -1)}A`
    expect(sessionMatches(`${version}.${payload}.${flipped}`, PASSWORD, SECRET, NOW)).toBe(false)

    const body = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as { exp: number }
    body.exp = NOW + SESSION_TTL_MS + 86_400_000
    const rewritten = Buffer.from(JSON.stringify(body), 'utf8').toString('base64url')
    expect(sessionMatches(`${version}.${rewritten}.${signature}`, PASSWORD, SECRET, NOW)).toBe(false)

    expect(sessionMatches(token, 'other-password', SECRET, NOW)).toBe(false)
    expect(sessionMatches(token, PASSWORD, `${SECRET}-other`, NOW)).toBe(false)
    expect(sessionMatches(undefined, PASSWORD, SECRET, NOW)).toBe(false)
    expect(sessionMatches('', PASSWORD, SECRET, NOW)).toBe(false)
    expect(sessionMatches(`v1.${'a'.repeat(600)}`, PASSWORD, SECRET, NOW)).toBe(false)
    expect(sessionMatches(createSessionToken(PASSWORD, SECRET, NOW + 86_400_000), PASSWORD, SECRET, NOW)).toBe(false)
  })

  it('refuses to mint a cookie without a long signing secret', () => {
    expect(SECRET.length).toBeGreaterThanOrEqual(MIN_SESSION_SECRET_LENGTH)
    expect(() => createSessionToken(PASSWORD, 'short-secret', NOW)).toThrow(/not configured/)
    expect(() => createSessionToken('', SECRET, NOW)).toThrow(/not configured/)
    expect(sessionMatches(createSessionToken(PASSWORD, SECRET, NOW), PASSWORD, 'x'.repeat(31), NOW)).toBe(false)
  })

  it('compares passwords without throwing when lengths differ', () => {
    expect(passwordsMatch(PASSWORD, PASSWORD)).toBe(true)
    expect(passwordsMatch('a', 'ab')).toBe(false)
    expect(passwordsMatch('', PASSWORD)).toBe(false)
    expect(passwordsMatch(PASSWORD, '')).toBe(false)
    expect(passwordsMatch('', '')).toBe(false)
    expect(passwordsMatch('a'.repeat(5000), PASSWORD)).toBe(false)
  })

  it('sets HttpOnly, SameSite, and a 7 day lifetime, and Secure on HTTPS', () => {
    const previous = process.env.NODE_ENV
    try {
      process.env.NODE_ENV = 'production'
      expect(sessionCookieOptions(SESSION_MAX_AGE_SECONDS, 'http')).toEqual({
        httpOnly: true,
        sameSite: 'lax',
        secure: true,
        path: '/demo',
        maxAge: SESSION_MAX_AGE_SECONDS,
      })
      expect(sessionCookieOptions(0, 'https')).toMatchObject({ httpOnly: true, sameSite: 'lax', secure: true, maxAge: 0 })
      process.env.NODE_ENV = 'development'
      expect(sessionCookieOptions(SESSION_MAX_AGE_SECONDS, 'http').secure).toBe(false)
      expect(sessionCookieOptions(SESSION_MAX_AGE_SECONDS).secure).toBe(false)
      expect(sessionCookieOptions(SESSION_MAX_AGE_SECONDS, 'https,http').secure).toBe(true)
    } finally {
      if (previous === undefined) delete process.env.NODE_ENV
      else process.env.NODE_ENV = previous
    }
  })
})

describe('demo login attempts', () => {
  function attempt(given: string, failures: FailureLog, now: number, key = 'ip-a') {
    return resolveLogin({ given, password: PASSWORD, secret: SECRET, failures, key, now })
  }

  it('locks an address after repeated wrong passwords, then allows a later window', () => {
    const failures: FailureLog = new Map()
    for (let i = 0; i < LOGIN_FAILURE_LIMIT; i += 1) {
      expect(attempt('nope', failures, NOW).type).toBe('invalid')
    }
    expect(attempt(PASSWORD, failures, NOW).type).toBe('rate_limited')
    expect(attempt('nope', failures, NOW).type).toBe('rate_limited')
    const later = attempt(PASSWORD, failures, NOW + LOGIN_WINDOW_MS)
    expect(later.type).toBe('ok')
    if (later.type === 'ok') expect(sessionMatches(later.token, PASSWORD, SECRET, NOW + LOGIN_WINDOW_MS)).toBe(true)
  })

  it('clears that address after the right password so a later typo starts over', () => {
    const failures: FailureLog = new Map()
    for (let i = 0; i < LOGIN_FAILURE_LIMIT - 1; i += 1) {
      expect(attempt('nope', failures, NOW).type).toBe('invalid')
    }
    expect(attempt(PASSWORD, failures, NOW).type).toBe('ok')
    for (let i = 0; i < LOGIN_FAILURE_LIMIT; i += 1) {
      expect(attempt('nope', failures, NOW).type).toBe('invalid')
    }
    expect(attempt(PASSWORD, failures, NOW).type).toBe('rate_limited')
  })

  it('stops address rotation on the same instance', () => {
    const failures: FailureLog = new Map()
    for (let i = 0; i < LOGIN_GLOBAL_FAILURE_LIMIT; i += 1) {
      expect(attempt('nope', failures, NOW, `ip-${i}`).type).toBe('invalid')
    }
    expect(attempt(PASSWORD, failures, NOW, 'fresh-ip').type).toBe('rate_limited')
  })

  it('does not treat a missing secret as a wrong password', () => {
    const failures: FailureLog = new Map()
    expect(resolveLogin({ given: PASSWORD, password: PASSWORD, secret: 'too-short', failures, key: 'ip-a', now: NOW }).type).toBe(
      'unconfigured',
    )
    expect(resolveLogin({ given: PASSWORD, password: '', secret: SECRET, failures, key: 'ip-a', now: NOW }).type).toBe(
      'unconfigured',
    )
    expect(attempt(PASSWORD, failures, NOW).type).toBe('ok')
  })

  it('hashes the client address and shares one bucket when it is missing', () => {
    const hashed = loginAttemptKey('203.0.113.5, 10.0.0.8', null)
    expect(hashed).toBe(loginAttemptKey('203.0.113.5', '198.51.100.9'))
    expect(hashed).toBe(loginAttemptKey(null, '203.0.113.5'))
    expect(hashed).not.toBe(loginAttemptKey('203.0.113.6', null))
    expect(hashed).not.toContain('203.0.113.5')
    expect(loginAttemptKey(null, null)).toBe('unknown')
    expect(loginAttemptKey('  ', '   ')).toBe('unknown')
  })
})
