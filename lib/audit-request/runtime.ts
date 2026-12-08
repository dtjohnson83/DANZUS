import { deliverAuditRequest, sendAuditRequestEmail } from '@/lib/audit-request/notify'
import type { AuditRequest } from '@/lib/audit-request/types'

/** Email only. This form does not text the requester or Dan. */
export async function deliverSavedAuditRequest(record: AuditRequest): Promise<void> {
  await deliverAuditRequest(record, { sendEmail: sendAuditRequestEmail })
}
