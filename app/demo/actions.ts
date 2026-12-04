'use server'

import { cookies, headers } from 'next/headers'
import { redirect } from 'next/navigation'
import {
  DEMO_COOKIE,
  readDemoAuthConfig,
  resolveLogin,
  SESSION_MAX_AGE_SECONDS,
  sessionCookieOptions,
} from '@/lib/lead-flow/admin-session'
import { loginAttemptKey, loginFailureLog } from '@/lib/lead-flow/login-rate-limit'

export async function login(formData: FormData) {
  const { password, secret } = readDemoAuthConfig()
  const given = String(formData.get('password') ?? '')
  const headerList = await headers()
  // Vercel sets x-vercel-forwarded-for and clients cannot overwrite it.
  const key = loginAttemptKey(
    headerList.get('x-vercel-forwarded-for') ?? headerList.get('x-forwarded-for'),
    headerList.get('x-real-ip'),
  )
  const result = resolveLogin({ given, password, secret, failures: loginFailureLog, key })

  if (result.type === 'rate_limited') redirect('/demo?error=rate')
  if (result.type === 'unconfigured') redirect('/demo?error=config')
  if (result.type === 'invalid') redirect('/demo?error=1')

  const jar = await cookies()
  jar.set(DEMO_COOKIE, result.token, sessionCookieOptions(SESSION_MAX_AGE_SECONDS, headerList.get('x-forwarded-proto')))
  redirect('/demo')
}

export async function logout() {
  const headerList = await headers()
  const jar = await cookies()
  jar.set(DEMO_COOKIE, '', sessionCookieOptions(0, headerList.get('x-forwarded-proto')))
  redirect('/demo')
}
