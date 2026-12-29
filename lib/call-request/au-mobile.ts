/**
 * Australian mobiles only: 04xx xxx xxx, or +61 4...
 * Spaces, dashes, and brackets are ignored. Landlines are rejected.
 */
export function normalizeAuMobile(input: string | null | undefined): string | null {
  if (!input) return null
  const trimmed = input.trim()
  if (!trimmed) return null
  const digits = trimmed.replace(/\D/g, '')
  if (digits.length === 10 && digits.startsWith('04')) return `+61${digits.slice(1)}`
  if (digits.length === 11 && digits.startsWith('614')) return `+${digits}`
  return null
}

export function isAuMobile(input: string | null | undefined): boolean {
  return normalizeAuMobile(input) !== null
}
