import { CALL_REQUEST_PAGE } from '@/lib/call-request/copy'

const KNOWN_HOSTS = new Set(['danzus.co', 'www.danzus.co', 'localhost', '127.0.0.1'])

/** Keep a same-site page address. Drop query strings so tracking tokens are not stored. */
export function cleanPageUrl(value: string, requestHost: string): string | null {
  try {
    const url = new URL(value)
    const hostname = url.hostname.toLowerCase()
    const local = hostname === 'localhost' || hostname === '127.0.0.1'
    if (local) {
      if (url.protocol !== 'http:' && url.protocol !== 'https:') return null
    } else if (url.protocol !== 'https:') return null
    const host = requestHost.split(',')[0]?.trim().toLowerCase() ?? ''
    if (!KNOWN_HOSTS.has(hostname) && url.host.toLowerCase() !== host) return null
    url.username = ''
    url.password = ''
    url.search = ''
    const result = url.toString()
    if (result.length > 500) return null
    return result
  } catch {
    return null
  }
}

export function pickPageUrl(formValue: string, referer: string | null, requestHost: string): string {
  return (
    cleanPageUrl(formValue, requestHost) ||
    (referer ? cleanPageUrl(referer, requestHost) : null) ||
    CALL_REQUEST_PAGE
  )
}

export function requestHost(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-host')?.split(',')[0]?.trim()
  return (forwarded || request.headers.get('host') || '').trim().toLowerCase()
}

/** Browsers send Origin on a form POST. A cross-site page cannot match this host. */
export function isSameSiteSubmission(host: string, origin: string | null, referer: string | null): boolean {
  if (!host) return false
  if (origin && sameHost(origin, host)) return true
  if (!origin && referer && sameHost(referer, host)) return true
  return false
}

function sameHost(value: string, host: string): boolean {
  try {
    return new URL(value).host.toLowerCase() === host.toLowerCase()
  } catch {
    return false
  }
}
