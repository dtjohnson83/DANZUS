import { put } from '@vercel/blob'
import type { CallRequest, CallRequestStore } from '@/lib/call-request/types'

const ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

/**
 * One private JSON blob per call-back request.
 * Same store the missed-call leads use: BLOB_STORE_ID with Vercel OIDC, or
 * BLOB_READ_WRITE_TOKEN. Requests are not written into the lead inbox, so a
 * form submission does not disturb an in-progress text conversation.
 */
export function callRequestPath(id: string): string {
  if (!ID.test(id)) throw new Error('Invalid call request id')
  return `call-requests/${id}.json`
}

export const blobCallRequestStore: CallRequestStore = {
  async save(record) {
    await put(callRequestPath(record.id), JSON.stringify(record), {
      access: 'private',
      addRandomSuffix: false,
      allowOverwrite: false,
      contentType: 'application/json',
      cacheControlMaxAge: 60,
    })
  },
}

export function createMemoryCallRequestStore(): CallRequestStore & { rows: Map<string, CallRequest> } {
  const rows = new Map<string, CallRequest>()
  return {
    rows,
    async save(record) {
      rows.set(record.id, structuredClone(record))
    },
  }
}

const localMemoryStore = createMemoryCallRequestStore()

export function selectCallRequestStore(
  env: { CALL_REQUEST_STORE?: string; NODE_ENV?: string },
  stores: { memory: CallRequestStore; blob: CallRequestStore },
): CallRequestStore {
  if (env.CALL_REQUEST_STORE === 'memory' && env.NODE_ENV !== 'production') return stores.memory
  return stores.blob
}

export function resolveCallRequestStore(): CallRequestStore {
  return selectCallRequestStore(process.env, { memory: localMemoryStore, blob: blobCallRequestStore })
}
