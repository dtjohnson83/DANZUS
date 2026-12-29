import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { marketingJsonLd } from '@/lib/page-schema'

const PAGES = [
  'app/missed-call-text-back/page.tsx',
  'app/quote-and-invoice-chasing/page.tsx',
  'app/tradie-websites/page.tsx',
  'app/tradie-software-audit/page.tsx',
  'app/tradies/page.tsx',
  'app/brisbane-seq/page.tsx',
  'app/guides/chase-unpaid-invoices-tradie/page.tsx',
  'app/guides/quote-follow-up-templates/page.tsx',
  'app/guides/auto-reply-missed-calls-iphone-android/page.tsx',
] as const

describe('new marketing pages', () => {
  it('keeps unique titles, one H1 path, and clean copy', () => {
    const titles = new Set<string>()
    for (const path of PAGES) {
      const text = readFileSync(path, 'utf8')
      const title = text.match(/const TITLE = '([^']+)'/)?.[1] ?? ''
      expect(title.length, path).toBeGreaterThanOrEqual(50)
      expect(title.length, path).toBeLessThanOrEqual(60)
      expect(titles.has(title), title).toBe(false)
      titles.add(title)
      expect(text).toContain('MarketingPage')
      expect(text).toContain('pageMetadata')
      expect(text).not.toMatch(/—|–/)
      expect(text).not.toMatch(/\$99|\$149|\$199|\$299|\$49/)
      expect(text.toLowerCase()).not.toContain('dimevision')
      expect(text.toLowerCase()).not.toContain('app orchid')
      expect(text.toLowerCase()).not.toContain('gohighlevel')
      expect(text).not.toContain('Book a demo')
      expect(text).not.toContain('Folsom')
      expect(text).not.toContain('Sacramento')
    }
  })

  it('parses page JSON-LD and keeps FAQ answers in the graph', () => {
    const json = marketingJsonLd({
      path: '/missed-call-text-back',
      title: 'Missed Call Text Back for Tradies | DANZUS Back Office',
      description: 'Miss a call on site and your caller gets a short text back straight away.',
      faqs: [{ question: 'What is missed call text back?', answer: 'A short text after a missed call.' }],
      crumbs: [
        { name: 'Home', path: '/' },
        { name: 'Missed call text back', path: '/missed-call-text-back' },
      ],
      serviceType: 'Missed-call text-back',
    })
    const parsed = JSON.parse(JSON.stringify(json)) as { '@graph': Array<Record<string, unknown>> }
    expect(parsed['@graph'].some((node) => node['@type'] === 'FAQPage')).toBe(true)
    expect(parsed['@graph'].some((node) => node['@type'] === 'BreadcrumbList')).toBe(true)
    expect(parsed['@graph'].some((node) => node['@type'] === 'Service')).toBe(true)
  })
})
