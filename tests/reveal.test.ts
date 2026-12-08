import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { revealThreshold } from '@/app/Reveal'

describe('reveal threshold', () => {
  it('reveals a tall block when any part is on a short phone', () => {
    expect(revealThreshold(0.2, 2400, 640)).toBe(0)
    expect(revealThreshold(0.2, 641, 640)).toBe(0)
  })

  it('keeps the portion when the block fits on screen', () => {
    expect(revealThreshold(0.2, 400, 640)).toBe(0.2)
    expect(revealThreshold(0.2, 640, 640)).toBe(0.2)
  })

  it('does not wait when the size is missing', () => {
    expect(revealThreshold(0.2, 0, 640)).toBe(0)
    expect(revealThreshold(0.2, 400, 0)).toBe(0)
  })

  it('keeps reduced-motion users at full opacity', () => {
    const reveal = readFileSync('app/Reveal.tsx', 'utf8')
    const css = readFileSync('app/home.module.css', 'utf8')
    expect(reveal).toContain("matchMedia('(prefers-reduced-motion: reduce)')")
    expect(reveal).toContain('setOn(true)')
    expect(css).toMatch(/@media \(prefers-reduced-motion: reduce\) \{[\s\S]*opacity: 1/)
  })
})
