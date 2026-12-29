import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { FAQS } from '@/lib/site-schema'
import { SMS_DISCLOSURE } from '@/app/site'
import { REQUESTER_CALL_REQUEST_TEXT } from '@/lib/call-request/copy'
import { HERO_COPY } from '@/lib/hero-copy'

const VISIBLE = [
  'app/page.tsx',
  'app/AboutPeople.tsx',
  'lib/about-people.ts',
  'app/CrtMonitor.tsx',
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
    expect(HERO_COPY.headline).toBe("Stop spending Friday chasing money you're owed.")
    expect(HERO_COPY.primaryCta).toBe('Get my free overdue invoice check')
    expect(home).toContain('Chasing overdue invoices')
    expect(home).toContain('Missed-call text-back')
    expect(home).not.toContain('get paid every time')
    expect(home).not.toContain('never chase again')
    expect(home).not.toContain('The office hire maths')
    expect(home).not.toContain('A$47,040')
    expect(home).not.toContain('$5,040')
    expect(home).toContain('Prefer email? Send a note to')
    expect(FAQS.find((item) => item.question === 'What does it cost?')?.answer).toBe(
      'Setup once, then one flat monthly fee. No lock-in. Not happy in the first 60 days? Tell us and your next month is free. We work out the numbers with you on the free check.',
    )
    expect(home).toContain(
      'Setup once, then one flat monthly fee. No lock-in. Not happy in the first 60 days? Tell us and your next month is free. We work out the numbers with you on the free check.',
    )
    expect(home).toContain('No lock-in. Not happy in the first 60 days? Tell us and your next month is free.')
    expect(home).not.toMatch(/\$\d/)
    expect(home).toContain('Three steps, start to paid.')
    expect(home).toContain('follow-up')
    expect(home).not.toContain('You OK the follow-ups.')
    expect(home).not.toContain('You OK every')
    expect(home).not.toContain('Polite reminders you OK.')
    expect(home).not.toContain('Waits for your OK.')
    expect(home).toContain('Tradie websites')
    expect(home).toContain('Software audit')
    expect(home).toContain('<AboutPeople />')
    expect(home).not.toContain('Brisbane builders, sparkies, plumbers and concreters.')
    expect(home).toContain('written variation')
    expect(home).toContain('Three steps, start to paid.')
    expect(home).toContain('You check it, it goes')
    expect(home).toContain('One tap when it looks right.')
    expect(home).toContain('No. Every follow-up waits for you.')
    expect(home).toContain('https://www.servicetitan.com/guides/australian-state-of-the-trades-report-2026')
    expect(home).toContain('Polite reminders in your words.')
    expect(home).toContain('It works alongside the tools you already use.')
    expect(home).not.toContain('Kel')
    expect(home).toContain('<details')
    expect(home).toContain('57%')
    expect(home).not.toContain('About Dan sits here')
    expect(home).not.toContain('written YES by SMS')
    expect(home).not.toContain('Written Variation Sign-Off by Text')
    expect(HERO_COPY.subhead.split(/\s+/).length).toBeGreaterThanOrEqual(12)
    expect(HERO_COPY.subhead.split(/\s+/).length).toBeLessThanOrEqual(15)
  })

  it('keeps sample labels on the invoice draft and off live customer claims', () => {
    const home = read('app/page.tsx')
    const draft = read('app/InvoiceDraft.tsx')
    expect(draft).toContain('Sample')
    expect(draft).toContain('INV-221')
    expect(draft).toContain('7 days overdue')
    expect(draft).toContain('quick friendly reminder')
    expect(draft).toContain('Approve')
    expect(draft).toContain('Sam Walsh')
    expect(home).toContain('InvoiceDraft')
    expect(home).not.toContain('Sam and Claire Walsh')
    expect(home).not.toContain('$2,860')
    expect(draft).not.toContain('$')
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
    expect(footer).toContain('SiteBrand')
    expect(footer).toContain('What we do')
    expect(read('lib/entity.ts')).toContain('Chasing overdue invoices')
    expect(footer).toContain('© 2026 DANZUS')
    expect(footer).not.toContain('DANZUS Back Office, Brisbane and SEQ')
    expect(footer).not.toContain('Operated by DANZUS Holdings LLC')
    expect(footer).not.toContain('HERO_COPY.primaryCta')
  })
})
