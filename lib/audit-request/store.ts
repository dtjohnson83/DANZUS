import { put } from '@vercel/blob'
import type { AuditRequest, AuditRequestStore } from '@/lib/audit-request/types'

const ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

/**
 * One private JSON blob per audit, report, or Google Business Profile request.
 * Same store the call-back requests use: BLOB_STORE_ID with Vercel OIDC, or
 * BLOB_READ_WRITE_TOKEN. A distinct prefix keeps these out of the call-back inbox.
 */
export function auditRequestPath(id: string): string {
  if (!ID.test(id)) throw new Error('Invalid audit request id')
  return `audit-requests/${id}.json`
}

export const blobAuditRequestStore: AuditRequestStore = {
  async save(record) {
    await put(auditRequestPath(record.id), JSON.stringify(record), {
      access: 'private',
      addRandomSuffix: false,
      allowOverwrite: false,
      contentType: 'application/json',
      cacheControlMaxAge: 60,
    })
  },
}

export function createMemoryAuditRequestStore(): AuditRequestStore & { rows: Map<string, AuditRequest> } {
  const rows = new Map<string, AuditRequest>()
  return {
    rows,
    async save(record) {
      rows.set(record.id, structuredClone(record))
    },
  }
}

const localMemoryStore = createMemoryAuditRequestStore()

export function selectAuditRequestStore(
  env: { AUDIT_REQUEST_STORE?: string; NODE_ENV?: string },
  stores: { memory: AuditRequestStore; blob: AuditRequestStore },
): AuditRequestStore {
  if (env.AUDIT_REQUEST_STORE === 'memory' && env.NODE_ENV !== 'production') return stores.memory
  return stores.blob
}

export function resolveAuditRequestStore(): AuditRequestStore {
  return selectAuditRequestStore(process.env, { memory: localMemoryStore, blob: blobAuditRequestStore })
}
