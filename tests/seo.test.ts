import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { FAQS, HOME_DESCRIPTION, HOME_TITLE, SERVICE_AREA, siteJsonLd } from '@/lib/site-schema'
import { HERO_COPY } from '@/lib/hero-copy'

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
  const graph = siteJsonLd()['@graph'] as Array<Record<string, unknown>>
  const types = graph.map((node) => node['@type'])

  it('publishes organization, local business, services, FAQ, and Dan', () => {
    expect(types).toContainEqual(['Organization', 'LocalBusiness', 'ProfessionalService'])
    expect(graph.filter((node) => node['@type'] === 'Service')).toHaveLength(7)
    expect(graph.some((node) => node['@type'] === 'FAQPage')).toBe(true)
    expect(graph.some((node) => node['@type'] === 'Person' && node.name === 'Dan Johnson')).toBe(true)
  })

  it('uses Brisbane and SEQ, AUD framing, and no invented subscription price', () => {
    const business = graph.find((node) => Array.isArray(node['@type'])) as
      | {
          name?: string
          legalName?: string
          email?: string
          address?: unknown
          sameAs?: string[]
          areaServed?: Array<{ name: string }>
        }
      | undefined
    expect(business?.name).toBe('DANZUS Back Office')
    expect(business?.legalName).toBe('DANZUS Holdings LLC')
    expect(business?.email).toBe('dan@danzus.co')
    expect(business?.address).toEqual({
      '@type': 'PostalAddress',
      addressLocality: 'Brisbane',
      addressRegion: 'QLD',
      addressCountry: 'AU',
    })
    expect(business?.sameAs).toContain('https://linkedin.com/in/danjohnsondata')
    expect(business?.areaServed?.map((place) => place.name)).toEqual(
      expect.arrayContaining(['Brisbane', 'South East Queensland', 'Paddington', 'Chermside']),
    )
    expect(SERVICE_AREA).toContain('North Lakes')
    const published = JSON.stringify(graph)
    const homePage = graph.find((node) => node['@type'] === 'WebPage') as { url?: string; name?: string } | undefined
    expect(homePage?.url).toBe('https://danzus.co/')
    expect(homePage?.name).toBe(HOME_TITLE)
    expect(published).not.toContain('aggregateRating')
    expect(published).not.toContain('$99')
    expect(published).not.toContain('priceRange')
    expect(FAQS[0]?.answer).toContain('flat setup plus a flat monthly care fee')
    expect(FAQS[0]?.answer).not.toMatch(/\$/)
    expect(HOME_TITLE).toContain('Brisbane tradies')
    expect(HOME_DESCRIPTION).toContain('Brisbane tradies')
    expect(HOME_DESCRIPTION).toContain('Missed calls')
  })

  it('keeps DimeVision and App Orchid out of titles, descriptions, and llms files', () => {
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
      expect(text).not.toMatch(/builders and chippies/i)
    }
    for (const bot of Bots) {
      expect(robots).toContain(`User-agent: ${bot}`)
      expect(robots).toMatch(new RegExp(`User-agent: ${bot}\\nAllow: /`))
    }
    expect(llms).toContain('DANZUS Back Office')
    expect(full).toContain('DANZUS Back Office')
    expect(llms).toContain('0491 570 156')
    expect(llms).toContain('Smart Job Intake')
    expect(llms).toContain('Software Bill Audit')
    expect(sitemap).toContain('https://danzus.co/')
    expect(sitemap).toContain('<loc>https://danzus.co/privacy</loc>')
    expect(sitemap).toContain('<loc>https://danzus.co/terms</loc>')
    expect(sitemap).toContain('<loc>https://danzus.co/cancel</loc>')
    expect(sitemap).not.toContain('small-business-ai-help')
    expect(sitemap).not.toContain('ai-receptionist')
    expect(sitemap).not.toContain('/demo')
    expect(sitemap).not.toContain('agent-readiness')
    expect(sitemap).not.toContain('family-agent')
    expect(sitemap).not.toContain('contextkit')
    expect(home).toContain('HERO_COPY.headline')
    expect(home).toContain('HERO_COPY.primaryCta')
    expect(HERO_COPY.headline).toContain('Missed calls cost you jobs')
    expect(home).toContain('SAMPLE_MOBILE')
    expect(readFileSync('app/site.ts', 'utf8')).toContain('0491 570 156')
    expect(home).not.toContain('(916)')
    expect(layout).toContain('/og-home.png')
    expect(readFileSync('next.config.js', 'utf8')).toContain("source: '/agent-readiness'")
    expect(readFileSync('next.config.js', 'utf8')).toContain("source: '/family-agent'")
    expect(readFileSync('next.config.js', 'utf8')).toContain("source: '/contextkit'")
  })
})
