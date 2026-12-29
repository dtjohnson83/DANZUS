import { describe, expect, it } from 'vitest'
import { isAuMobile, normalizeAuMobile } from '@/lib/call-request/au-mobile'

describe('Australian mobile validation', () => {
  it('accepts 04 mobiles with or without spaces', () => {
    expect(normalizeAuMobile('0412 345 678')).toBe('+61412345678')
    expect(normalizeAuMobile('0412345678')).toBe('+61412345678')
    expect(normalizeAuMobile('0412-345-678')).toBe('+61412345678')
    expect(isAuMobile('0491 570 156')).toBe(true)
  })

  it('accepts +61 4 mobiles', () => {
    expect(normalizeAuMobile('+61 412 345 678')).toBe('+61412345678')
    expect(normalizeAuMobile('+61412345678')).toBe('+61412345678')
    expect(normalizeAuMobile('61412345678')).toBe('+61412345678')
  })

  it('rejects landlines, US numbers, and junk', () => {
    expect(normalizeAuMobile('07 3123 4567')).toBeNull()
    expect(normalizeAuMobile('(916) 555-0100')).toBeNull()
    expect(normalizeAuMobile('+1 916 555 0100')).toBeNull()
    expect(normalizeAuMobile('123')).toBeNull()
    expect(normalizeAuMobile('')).toBeNull()
    expect(isAuMobile('not a phone')).toBe(false)
  })
})
