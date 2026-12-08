import { AUDIT_FALLBACK_PAGE } from '@/lib/audit-request/copy'
import { cleanPageUrl } from '@/lib/call-request/page-url'

export function pickAuditPageUrl(formValue: string, referer: string | null, requestHost: string): string {
  return (
    cleanPageUrl(formValue, requestHost) ||
    (referer ? cleanPageUrl(referer, requestHost) : null) ||
    AUDIT_FALLBACK_PAGE
  )
}
