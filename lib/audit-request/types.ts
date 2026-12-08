import type { AuditRequestType } from '@/lib/audit-request/copy'

export type AuditRequest = {
  id: string
  requestType: AuditRequestType
  name: string
  business: string
  website: string
  cityState: string
  trade: string
  email: string
  /** E.164 when they left a number. Empty when they did not. This form does not text it. */
  phone: string
  questions: string
  pageUrl: string
  createdAt: string
}

export type AuditRequestStore = {
  save: (record: AuditRequest) => Promise<void>
}
