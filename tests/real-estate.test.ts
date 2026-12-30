import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { handleCallRequest, type SubmitDeps } from '@/lib/call-request/handle'
import { callRequestEmailContent } from '@/lib/call-request/notify'
import type { CallRequest } from '@/lib/call-request/types'
import { parseCallRequest } from '@/lib/call-request/validate'
import {
  REAL_ESTATE_DESCRIPTION,
  REAL_ESTATE_HEADLINE,
  REAL_ESTATE_PATH,
  REAL_ESTATE_TITLE,
  VALUE_EXAMPLE,
} from '@/lib/real-estate-copy'
import { realEstateJsonLd } from '@/lib/real-estate-schema'

const PAGE_FILES = [
  'app/real-estate/page.tsx',
  'app/RealEstateDraft.tsx',
  'lib/real-estate-copy.ts',
  'lib/real-estate-schema.ts',
  'app/PrimaryNav.tsx',
  'app/MobileNav.tsx',
  'app/SiteFooter.tsx',
  'app/ContactForm.tsx',
] as const

function read(path: string) {
  return readFileSync(path, 'utf8')
}

describe('real estate page', () => {
  it('is wired into nav, footer, sitemap, llms and metadata', () => {
    const page = read('app/real-estate/page.tsx')
    expect(page).toContain('REAL_ESTATE_TITLE')
    expect(page).toContain('REAL_ESTATE_DESCRIPTION')
    expect(page).toContain("canonical: REAL_ESTATE_PATH")
    expect(page).toContain('openGraph')
    expect(page).toContain('/og-real-estate.png')
    expect(page).not.toContain('/og-home.png')
    expect(page).toContain('realEstateJsonLd')
    expect(page).toContain('variant="real-estate"')
    expect(page).not.toContain('SpecCursor')
    expect(REAL_ESTATE_PATH).toBe('/real-estate')
    expect(REAL_ESTATE_TITLE.length).toBeGreaterThanOrEqual(50)
    expect(REAL_ESTATE_TITLE.length).toBeLessThanOrEqual(60)
    expect(REAL_ESTATE_DESCRIPTION.length).toBeGreaterThanOrEqual(140)
    expect(REAL_ESTATE_DESCRIPTION.length).toBeLessThanOrEqual(160)
    expect(REAL_ESTATE_HEADLINE.split(' ').length).toBeLessThanOrEqual(8)
    expect(read('app/PrimaryNav.tsx')).toContain('/real-estate')
    expect(read('app/MobileNav.tsx')).toContain('/real-estate')
    expect(read('app/PrimaryNav.tsx')).toContain("current === 'real-estate' ? null")
    expect(read('app/MobileNav.tsx')).toContain("current === 'real-estate' ? null")
    expect(read('app/ContactForm.tsx')).toContain('REAL_ESTATE_SMS_DISCLOSURE')
    expect(read('app/site.ts')).toContain(
      'If you tick this box, DANZUS (Dan Johnson) may send you at most one confirmation text about your free admin check. Reply STOP to opt out. Reply HELP for help. Questions: dan@danzus.co. Consent is not a condition of the free check.',
    )
    expect(read('app/site.ts')).toContain(
      'If you tick the SMS consent box, we send at most one confirmation text about your free check. Reply STOP to opt out. Reply HELP for help.',
    )
    expect(read('app/SiteFooter.tsx')).toContain('/real-estate')
    expect(read('public/sitemap.xml')).toContain('https://danzus.co/real-estate')
    expect(read('public/llms.txt')).toContain('https://danzus.co/real-estate')
    expect(read('public/llms-full.txt')).toContain('https://danzus.co/real-estate')
    expect(read('app/page.tsx')).not.toContain('real-estate')
    expect(read('app/page.tsx')).toContain('HERO_COPY.headline')
  })

  it('keeps copy sourced, unpriced, and free of banned names or dashes', () => {
    const combined = PAGE_FILES.map(read).join('\n')
    expect(combined).toContain('63%')
    expect(combined).toContain('kolmeo.com/blog/kolmeos-state-of-property-management-survey')
    expect(combined).toContain('49.9%')
    expect(combined).toContain('Form 22')
    expect(combined).toContain('rta.qld.gov.au')
    expect(combined).toContain('1 May 2025')
    expect(combined).toContain('Assumption')
    expect(combined).toContain('Not a guarantee')
    expect(combined).toContain('Sample')
    expect(combined).toContain('Nothing goes out without your OK')
    expect(VALUE_EXAMPLE.yearly).toBe(VALUE_EXAMPLE.hoursWeek * VALUE_EXAMPLE.hourly * VALUE_EXAMPLE.weeks)
    expect(VALUE_EXAMPLE.hoursWeek * 60).toBe(VALUE_EXAMPLE.enquiries * VALUE_EXAMPLE.minutesEach)
    const page = read('app/real-estate/page.tsx') + read('lib/real-estate-copy.ts')
    expect(page).not.toMatch(/A\$1,500|A\$2,500|A\$500|A\$750|setup fee|monthly care/i)
    expect(page).not.toMatch(/commission|extra sale|A\$16,000|A\$800,000/i)
    for (const path of PAGE_FILES) {
      const text = read(path)
      expect(text, path).not.toMatch(/\u2014/)
      expect(text, path).not.toMatch(/\u2013/)
      expect(text.toLowerCase(), path).not.toContain('hooker')
      expect(text.toLowerCase(), path).not.toContain('chandler')
      expect(text.toLowerCase(), path).not.toContain('kallangur')
      expect(text.toLowerCase(), path).not.toContain('app orchid')
      expect(text.toLowerCase(), path).not.toContain('dimevision')
      expect(text.toLowerCase(), path).not.toContain('gohighlevel')
      expect(text, path).not.toContain('(916)')
    }
  })

  it('publishes Service JSON-LD without a price', () => {
    const json = realEstateJsonLd()
    const published = JSON.stringify(json)
    expect(published).toContain('DANZUS Back Office')
    expect(published).toContain('Moreton Bay')
    expect(published).toContain('Brisbane')
    expect(published).toContain('South East Queensland')
    expect(published).not.toContain('price')
    expect(published).not.toContain('offers')
    const graph = json['@graph'] as Array<Record<string, unknown>>
    expect(graph.some((node) => node['@type'] === 'Service')).toBe(true)
  })
})

describe('real estate call requests', () => {
  it('tags agency submissions so they are distinct from trades', async () => {
    const saved: CallRequest[] = []
    const deps: SubmitDeps = {
      now: () => new Date('2026-12-30T00:00:00.000Z'),
      host: 'danzus.co',
      origin: 'https://danzus.co',
      referer: 'https://danzus.co/real-estate',
      ipKey: 're-1',
      allow: () => true,
      id: () => '22222222-2222-4222-8222-222222222222',
      save: async (record) => {
        saved.push(record)
      },
      notify: async () => undefined,
    }
    const form = new FormData()
    form.set('name', 'Alex Nguyen')
    form.set('agency', 'Sample Agency')
    form.set('role', 'Principal')
    form.set('suburb', 'North Lakes')
    form.set('phone', '0412 345 678')
    form.set('source', 'real-estate')
    form.set('page', 'https://danzus.co/real-estate#demo')
    const result = await handleCallRequest(form, deps)
    expect(result.type).toBe('saved')
    expect(saved[0]).toMatchObject({
      source: 'real-estate',
      agency: 'Sample Agency',
      role: 'Principal',
      suburb: 'North Lakes',
      workflow: 'Free admin check',
    })
    const email = callRequestEmailContent(saved[0]!)
    expect(email.subject).toContain('Free admin check request')
    expect(email.text).toContain('Source: real-estate')
    expect(email.text).toContain('Agency: Sample Agency')
    expect(email.text).not.toMatch(/\u2014/)
  })

  it('rejects a trades payload that pretends to be real estate without the agency fields', () => {
    const form = new FormData()
    form.set('name', 'Alex Nguyen')
    form.set('trade', 'Plumber')
    form.set('suburb', 'Paddington')
    form.set('phone', '0412 345 678')
    form.set('source', 'real-estate')
    expect(
      parseCallRequest(form, {
        id: '22222222-2222-4222-8222-222222222222',
        now: new Date('2026-12-30T00:00:00.000Z'),
        requestHost: 'danzus.co',
        referer: 'https://danzus.co/real-estate',
      }),
    ).toBeNull()
  })
})
