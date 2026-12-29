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
      expect(text.toLowerCase(), path).not.toContain('builders and chippies')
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
    expect(home).toContain('The office hire maths')
    expect(home).toContain('A$47,040/yr')
    expect(home).toContain('$5,040')
    expect(home).not.toContain('A$46,000')
    expect(home).not.toContain('office hire math<')
    expect(home).toContain('Cancel anytime with 30 days')
    expect(home).toContain('No lock-in contracts.')
    expect(home).not.toContain('Founding Brisbane clients get a flat monthly rate confirmed on the call.')
    expect(home).toContain('Prefer email? Send a note to')
    expect(home).not.toContain('We will not invent a monthly figure on this page.')
    expect(home).not.toContain('if the form is easier that way')
    expect(home).not.toContain('No mucking around')
    expect(home).not.toContain('show-and-tell')
    expect(home).not.toContain('the arvo')
    expect(FAQS[0]?.answer).toContain('flat setup plus a flat monthly care fee')
    expect(FAQS[0]?.answer).not.toMatch(/\$|A\$/)
    expect(FAQS.map((item) => item.answer).join(' ')).not.toContain('Paddington, Chermside, Redcliffe, and North Lakes')
    expect(home).toContain('You approve before anything goes out.')
    expect(home).toContain('Smart Job Intake')
    expect(home).toContain('Google and AI search fixes')
    expect(home).toContain('Software Bill Audit')
    expect(home).toContain('About Dan sits here')
  })

  it('keeps sample labels out of phone bubbles and aligns the four mockups', () => {
    const home = read('app/page.tsx')
    expect(home).toContain('SAMPLE_MOBILE')
    expect(home).toContain('Sample jobs are fictional')
    expect(home).not.toContain('Sample mobile')
    expect(home).not.toContain('Sample quote')
    expect(home).not.toContain('(sample)')
    expect(home).toContain('Sam and Claire Walsh')
    expect(home).not.toContain('Sam and Claire Reid')
    expect(home).toContain('new rear deck, about 24 square metres')
    expect(home).toContain('two extra downpipes')
    expect(home).not.toContain('extra downpipe<')
    expect(home).not.toContain('Nothing was sent until you approved the draft.')
    expect(home).toContain('$2,860 including GST')
    expect(home).toContain('$640 including GST')
    expect(home).toContain('$16,500 inc GST')
    expect(home).not.toContain('A$2,860')
    expect(home).not.toContain('A$640')
    expect(home).toContain('battery="91%"')
    expect(home).toContain('battery="74%"')
    expect(home).toContain('battery="62%"')
    expect(home).toContain('battery="48%"')
    expect(home).not.toContain('5G · 88%')
    expect(home).toContain('You miss a call on site')
    expect(home).not.toContain('+61 4 mobile')
    expect(home).toContain('A short text goes back straight away')
    expect(home).not.toContain('READY TO OK')
  })

  it('aligns SMS disclosures and drops leftover US legal boilerplate', () => {
    const privacy = read('app/privacy/page.tsx')
    const terms = read('app/terms/page.tsx')
    const footer = read('app/SiteFooter.tsx')
    const form = read('app/ContactForm.tsx')
    expect(SMS_DISCLOSURE).toContain('at most one confirmation text')
    expect(SMS_DISCLOSURE).toContain('tick the SMS consent box')
    expect(REQUESTER_CALL_REQUEST_TEXT).not.toContain('Msg and data rates may apply')
    expect(REQUESTER_CALL_REQUEST_TEXT.length).toBeLessThanOrEqual(160)
    expect(privacy).toContain('SMS_DISCLOSURE')
    expect(terms).toContain('SMS_DISCLOSURE')
    expect(footer).not.toContain('SMS_DISCLOSURE')
    expect(form).toContain('SMS_DISCLOSURE')
    expect(privacy).not.toContain('check the box')
    expect(privacy).not.toContain('under 13')
    expect(terms).not.toContain('(916)')
    expect(terms).not.toContain('Sacramento')
    expect(terms).toContain('Your setup fee and monthly care fee are confirmed in writing before billing starts.')
    expect(terms).not.toContain('by phone')
    expect(terms).toContain('DANZUS text messages')
    expect(terms).not.toContain('Text Messaging Program')
    expect(read('app/page.tsx')).not.toContain('2-minute demo')
    expect(read('app/page.tsx')).not.toContain('2-Minute Demo')
    expect(footer).toContain('DANZUS Back Office, Brisbane and SEQ')
    expect(footer).not.toContain('Operated by DANZUS Holdings LLC')
  })
})
