import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { FAQS, COST_FAQ_ANSWER } from '@/lib/site-schema'
import { SMS_DISCLOSURE } from '@/app/site'
import { REQUESTER_CALL_REQUEST_TEXT } from '@/lib/call-request/copy'
import { HERO_COPY } from '@/lib/hero-copy'

const VISIBLE = [
  'app/page.tsx',
  'app/AboutPeople.tsx',
  'lib/about-people.ts',
  'app/InvoiceDraft.tsx',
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
  'app/real-estate/page.tsx',
  'app/RealEstateDraft.tsx',
  'lib/real-estate-copy.ts',
] as const

function read(path: string) {
  return readFileSync(path, 'utf8').replace(/\s+/g, ' ')
}

describe('Australia Back Office copy audit', () => {
  it('keeps visible copy free of em dashes, en dashes, US 916 numbers, and banned names', () => {
    for (const path of VISIBLE) {
      const text = read(path)
      expect(text, path).not.toMatch(/\u2014/)
      expect(text, path).not.toMatch(/\u2013/)
      expect(text, path).not.toContain('(916)')
      expect(text.toLowerCase(), path).not.toContain('app orchid')
      expect(text.toLowerCase(), path).not.toContain('dimevision')
      expect(text.toLowerCase(), path).not.toContain('gohighlevel')
    }
  })

  it('uses Australian spelling, AUD pricing, and the approved hero copy', () => {
    const home = read('app/page.tsx')
    expect(home).toContain('HERO_COPY')
    expect(HERO_COPY.headline).toBe("Stop spending Friday chasing money you're owed.")
    expect(HERO_COPY.primaryCta).toBe('Get my free overdue invoice check')
    expect(HERO_COPY.headerCta).toBe('Free invoice check')
    expect(home).toContain('Get paid')
    expect(home).toContain('Knock off on time')
    expect(home).toContain('No job left hanging')
    expect(home).not.toContain('get paid every time')
    expect(home).not.toContain('never chase again')
    expect(home).toContain('Prefer email? Send a note to')
    expect(FAQS.find((item) => item.question === 'What does it cost?')?.answer).toBe(COST_FAQ_ANSWER)
    expect(COST_FAQ_ANSWER).toContain('A$1,500 to A$2,500')
    expect(COST_FAQ_ANSWER).toContain('A$500 to A$750')
    expect(COST_FAQ_ANSWER).toContain('Not happy in the first 60 days? Tell us and your next month is free.')
    expect(home).toContain('A$1,500 to A$2,500')
    expect(home).toContain('A$500 to A$750')
    expect(home).toContain('Our promise: Not happy in the first 60 days? Tell us and your next month is free.')
    expect(home).toContain('Xero, MYOB')
    expect(home).toContain('QuickBooks')
    expect(home).not.toMatch(/\$99|\$149|\$199|\$299|\$49\/mo|\$1,500 site/)
    expect(home).toContain('How it works.')
    expect(home).toContain('Same reason you pay a bookkeeper.')
    expect(home).toContain('<AboutPeople />')
    expect(FAQS.find((item) => item.question === 'Does this guarantee I get paid?')?.answer).toBe(
      'No. Payment still depends on the customer.',
    )
    expect(home).toContain('<details')
    expect(home).not.toContain('Missed-call text-back')
    expect(home).not.toContain('Tradie websites')
    expect(home).not.toContain('Software audit')
    expect(HERO_COPY.subhead).toContain('Done-for-you back office')
    expect(HERO_COPY.microCopy).toBe('Works with Xero, MYOB & QuickBooks · Nothing goes out without your OK.')
  })

  it('keeps sample labels on the invoice draft and off live customer claims', () => {
    const home = read('app/page.tsx')
    const draft = read('app/InvoiceDraft.tsx')
    expect(draft).toContain('Sample')
    expect(draft).toContain('INV-221')
    expect(draft).toContain('Approve & send')
    expect(draft).toContain('Edit')
    expect(draft).toContain('Sam Walsh')
    expect(draft).toContain('Sample. Fictional names and amounts.')
    expect(home).toContain('InvoiceDraft')
    expect(home).not.toContain('Sam and Claire Walsh')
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
    expect(footer).toContain('SiteBrand')
    expect(footer).toContain('Brisbane & SEQ, Australia')
    expect(footer).toContain('© {brisbaneYear()} DANZUS')
    expect(footer).not.toContain('© 2026')
    expect(footer).not.toContain('Operated by DANZUS Holdings LLC')
    expect(footer).not.toContain('(916)')
    expect(privacy).not.toContain('Holdings LLC')
    expect(terms).not.toContain('Holdings LLC')
  })
})
