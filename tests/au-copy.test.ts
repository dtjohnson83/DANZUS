import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { FAQS } from '@/lib/site-schema'
import { SMS_DISCLOSURE } from '@/app/site'
import { REQUESTER_CALL_REQUEST_TEXT } from '@/lib/call-request/copy'
import { HERO_COPY } from '@/lib/hero-copy'

const VISIBLE = [
  'app/page.tsx',
  'app/privacy/page.tsx',
  'app/terms/page.tsx',
  'app/cancel/page.tsx',
  'app/SiteFooter.tsx',
  'app/ContactForm.tsx',
  'app/LegalPage.tsx',
  'app/layout.tsx',
  'lib/site-schema.ts',
  'lib/call-request/copy.ts',
  'lib/hero-copy.ts',
  'public/llms.txt',
  'public/llms-full.txt',
] as const

function read(path: string) {
  return readFileSync(path, 'utf8').replace(/\s+/g, ' ')
}

describe('Australia Back Office copy audit', () => {
  it('keeps visible copy free of em dashes, en dashes, US 916 numbers, and banned names', () => {
    for (const path of VISIBLE) {
      const text = read(path)
      expect(text, path).not.toMatch(/—/)
      expect(text, path).not.toMatch(/–/)
      expect(text, path).not.toContain('(916)')
      expect(text.toLowerCase(), path).not.toContain('app orchid')
      expect(text.toLowerCase(), path).not.toContain('dimevision')
      expect(text.toLowerCase(), path).not.toContain('gohighlevel')
    }
  })

  it('uses Australian spelling, no DANZUS prices, and the interim hero copy', () => {
    const home = read('app/page.tsx')
    expect(home).toContain('HERO_COPY')
    expect(HERO_COPY.headline).toBe('Missed calls cost you jobs. We text them back for you.')
    expect(HERO_COPY.primaryCta).toBe('Get my free missed-call check')
    expect(home).toContain('Done-for-you back office for Brisbane and SEQ tradies')
    expect(home).not.toContain('The office hire maths')
    expect(home).not.toContain('A$47,040')
    expect(home).not.toContain('$5,040')
    expect(home).toContain('Prefer email? Send a note to')
    expect(FAQS.find((item) => item.question === 'What does it cost?')?.answer).toContain(
      'Every setup is different, so we work it out with you on the free check.',
    )
    expect(home).toContain('You approve before anything goes out.')
    expect(home).toContain('Smart Job Intake')
    expect(home).toContain('Google and AI search fixes')
    expect(home).toContain('Software Bill Audit')
    expect(home).toContain('About Dan sits here')
    expect(home).toContain('written variation draft')
    expect(home).not.toContain('written YES by SMS')
    expect(home).not.toContain('Written Variation Sign-Off by Text')
  })

  it('keeps sample labels out of phone bubbles and aligns the four mockups', () => {
    const home = read('app/page.tsx')
    expect(home).toContain('SAMPLE_MOBILE')
    expect(home).toContain('Sample jobs are fictional')
    expect(home).toContain('Sam and Claire Walsh')
    expect(home).toContain('new rear deck, about 24 square metres')
    expect(home).toContain('two extra downpipes')
    expect(home).not.toContain('$2,860')
    expect(home).not.toContain('$640')
    expect(home).not.toContain('$16,500')
    expect(home).toContain('battery="91%"')
    expect(home).toContain('battery="74%"')
    expect(home).toContain('battery="62%"')
    expect(home).toContain('battery="48%"')
    expect(home).toContain('You miss a call on site')
    expect(home).toContain('A short text goes back straight away')
  })

  it('aligns SMS disclosures and drops leftover US legal boilerplate', () => {
    const privacy = read('app/privacy/page.tsx')
    const terms = read('app/terms/page.tsx')
    const footer = read('app/SiteFooter.tsx')
    const form = read('app/ContactForm.tsx')
    expect(SMS_DISCLOSURE).toContain('at most one confirmation text')
    expect(REQUESTER_CALL_REQUEST_TEXT.length).toBeLessThanOrEqual(160)
    expect(privacy).toContain('SMS_DISCLOSURE')
    expect(terms).toContain('SMS_DISCLOSURE')
    expect(footer).not.toContain('SMS_DISCLOSURE')
    expect(form).toContain('SMS_DISCLOSURE')
    expect(terms).not.toContain('Sacramento')
    expect(terms).toContain('Setup and monthly care are confirmed in writing before billing starts.')
    expect(terms).toContain('Check your contract and QBCC requirements for variations.')
    expect(footer).toContain('DANZUS Back Office, Brisbane and SEQ')
    expect(footer).not.toContain('Operated by DANZUS Holdings LLC')
  })
})
