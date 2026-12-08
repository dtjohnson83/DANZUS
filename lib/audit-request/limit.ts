import { allowCallRequest, clientAddressKey, type HitLog } from '@/lib/call-request/limit'

export { allowCallRequest, clientAddressKey, type HitLog }

export const AUDIT_REQUEST_IP_LIMIT = 8
export const AUDIT_REQUEST_EMAIL_LIMIT = 4
export const AUDIT_REQUEST_GLOBAL_LIMIT = 40

/** Separate from call-back hits, so one form cannot lock the other. */
export const auditRequestHits: HitLog = new Map()
