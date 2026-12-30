import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { FAQS, HOME_DESCRIPTION, HOME_TITLE, SERVICE_AREA, siteJsonLd } from '@/lib/site-schema'
import { HERO_COPY } from '@/lib/hero-copy'
import { ENTITY_STATEMENT } from '@/lib/entity'

const Bots = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'PerplexityBot',
  'ClaudeBot',
  'Google-Extended',
  'Applebot-Extended',
  'Bingbot',
  'GoogleOther',
  'DuckDuckBot',
]

describe('search metadata', () => {
  const parsed = JSON.parse(JSON.stringify(siteJsonLd())) as {
    '@graph': Array<Record<string, unknown>>
  }
  const graph = parsed['@graph']
  const types = graph.map((node) => node['@type'])

  it('publishes organization, services catalogue, FAQ, and Dan', () => {
    expect(types).toContainEqual(['Organization', 'ProfessionalService'])
    expect(graph.some((node) => node['@type'] === 'FAQPage')).toBe(true)
    expect(graph.some((node) => node['@type'] === 'Person' && node.name === 'Dan Johnson')).toBe(true)
    const business = graph.find((node) => Array.isArray(node['@type'])) as { hasOfferCatalog?: unknown }
    expect(business?.hasOfferCatalog).toBeTruthy()
  })

  it('uses Brisbane and SEQ, and no invented subscription price', () => {
    const business = graph.find((node) => Array.isArray(node['@type'])) as
      | {
          name?: string
          legalName?: string
          alternateName?: string[]
          email?: string
          address?: unknown
          sameAs?: string[]
          areaServed?: Array<{ name: string }>
          description?: string
        }
      | undefined
    expect(business?.name).toBe('DANZUS Back Office')
    expect(business?.legalName).toBe('DANZUS Back Office')
    expect(business?.alternateName).toEqual(['DANZUS', 'Danzus Back Office'])
    expect(business?.email).toBe('dan@danzus.co')
    expect(business?.description).toBe(ENTITY_STATEMENT)
    expect(business?.address).toEqual({
      '@type': 'PostalAddress',
      addressLocality: 'Brisbane',
      addressRegion: 'QLD',
      addressCountry: 'AU',
    })
    expect(business?.sameAs).toContain('https://linkedin.com/in/danjohnsondata')
    expect(business?.areaServed?.map((place) => place.name)).toEqual(
      expect.arrayContaining(['Brisbane', 'Logan City', 'Gold Coast', 'South East Queensland']),
    )
    expect(SERVICE_AREA).toContain('Sunshine Coast')
    const published = JSON.stringify(graph)
    const homePage = graph.find((node) => node['@type'] === 'WebPage') as { url?: string; name?: string } | undefined
    expect(homePage?.url).toBe('https://danzus.co/')
    expect(homePage?.name).toBe(HOME_TITLE)
    expect(published).not.toContain('aggregateRating')
    expect(published).not.toContain('priceRange')
    expect(published).not.toContain('LocalBusiness')
    expect(FAQS.find((item) => item.question === 'What does it cost?')?.answer).toContain('A$1,500 to A$2,500')
    expect(FAQS.find((item) => item.question === 'What does it cost?')?.answer).toContain('A$500 to A$750')
    expect(FAQS.find((item) => item.question === 'What does it cost?')?.answer).toContain(
      'Not happy in the first 60 days? Tell us and your next month is free.',
    )
    expect(HOME_TITLE).toContain('Brisbane')
    expect(HOME_DESCRIPTION).toContain('Brisbane')
    expect(HOME_TITLE.length).toBeGreaterThanOrEqual(50)
    expect(HOME_TITLE.length).toBeLessThanOrEqual(60)
    expect(HOME_DESCRIPTION.length).toBeGreaterThanOrEqual(140)
    expect(HOME_DESCRIPTION.length).toBeLessThanOrEqual(160)
  })

  it('keeps banned names out of titles, descriptions, and llms files', () => {
    const llms = readFileSync('public/llms.txt', 'utf8')
    const full = readFileSync('public/llms-full.txt', 'utf8')
    const robots = readFileSync('public/robots.txt', 'utf8')
    const sitemap = readFileSync('public/sitemap.xml', 'utf8')
    const home = readFileSync('app/page.tsx', 'utf8')
    const layout = readFileSync('app/layout.tsx', 'utf8')
    const terms = readFileSync('app/terms/page.tsx', 'utf8')
    const schema = readFileSync('lib/site-schema.ts', 'utf8')
    for (const text of [HOME_TITLE, HOME_DESCRIPTION, llms, full, home, layout, terms, schema]) {
      expect(text.toLowerCase()).not.toContain('dimevision')
      expect(text.toLowerCase()).not.toContain('app orchid')
      expect(text.toLowerCase()).not.toContain('gohighlevel')
      expect(text).not.toContain('—')
    }
    for (const bot of Bots) {
      expect(robots).toContain(`User-agent: ${bot}`)
      expect(robots).toMatch(new RegExp(`User-agent: ${bot}\\nAllow: /`))
    }
    expect(layout).toContain("publisher: 'DANZUS Back Office'")
    expect(layout).toContain("{ name: 'DANZUS Back Office', url: SITE_URL }")
    expect(layout).not.toContain('DANZUS Holdings LLC')
    expect(schema).toContain("legalName: 'DANZUS Back Office'")
    expect(schema).not.toContain('DANZUS Holdings LLC')
    expect(llms).not.toContain('DANZUS Holdings LLC')
    expect(full).not.toContain('DANZUS Holdings LLC')
    expect(llms).toContain('/quote-and-invoice-chasing')
    expect(llms).toContain('/#about')
    expect(llms).not.toContain('Book a demo')
    expect(llms).not.toContain('/missed-call-text-back')
    expect(llms).not.toContain('/tradie-software-audit')
    expect(llms).not.toContain('/tradie-websites')
    expect(llms).toContain('A$1,500 to A$2,500')
    expect(sitemap).not.toContain('https://danzus.co/missed-call-text-back')
    expect(sitemap).not.toContain('https://danzus.co/tradie-software-audit')
    expect(sitemap).not.toContain('/tradie-software-audit')
    expect(sitemap).not.toContain('/us/')
    expect(sitemap).toContain('https://danzus.co/guides/chase-unpaid-invoices-tradie')
    expect(sitemap).not.toContain('/unsubscribe')
    expect(sitemap).not.toContain('/about')
    expect(home).toContain('HERO_COPY.headline')
    expect(HERO_COPY.headline).toContain('Friday chasing money')
    expect(HOME_TITLE).toContain('Brisbane Tradies')
    expect(ENTITY_STATEMENT).toContain('overdue invoice')
    expect(readFileSync('next.config.js', 'utf8')).toContain("destination: '/us/front-desk'")
    expect(readFileSync('next.config.js', 'utf8')).toContain("destination: '/us/ai-search'")
  })
})
