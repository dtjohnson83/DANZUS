import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { FAQS, HOME_DESCRIPTION, HOME_TITLE, SERVICE_AREA, siteJsonLd } from '@/lib/site-schema'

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
  const graph = siteJsonLd()['@graph'] as Array<Record<string, any>>
  const types = graph.map((node) => node['@type'])

  it('publishes organization, local business, services, FAQ, and Dan', () => {
    expect(types).toContainEqual(['Organization', 'LocalBusiness', 'ProfessionalService'])
    expect(graph.filter((node) => node['@type'] === 'Service')).toHaveLength(4)
    expect(graph.some((node) => node['@type'] === 'FAQPage')).toBe(true)
    expect(graph.some((node) => node['@type'] === 'Person' && node.name === 'Dan Johnson')).toBe(true)
  })

  it('uses Brisbane and SEQ, AUD framing, and no invented subscription price', () => {
    const business = graph.find((node) => Array.isArray(node['@type']))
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
    expect(business?.areaServed?.map((place: { name: string }) => place.name)).toEqual(
      expect.arrayContaining(['Brisbane', 'South East Queensland', 'Paddington', 'Chermside']),
    )
    expect(SERVICE_AREA).toContain('North Lakes')
    const published = JSON.stringify(graph)
    const homePage = graph.find((node) => node['@type'] === 'WebPage')
    expect(homePage?.url).toBe('https://danzus.co/')
    expect(homePage?.name).toBe(HOME_TITLE)
    expect(published).not.toContain('aggregateRating')
    expect(published).not.toContain('$99')
    expect(FAQS[0]?.answer).toContain('A$3,500')
    expect(FAQS[0]?.answer).toContain('A$47,040')
    expect(FAQS[0]?.answer).toContain('Founding-client pricing')
    expect(HOME_TITLE).toContain('DANZUS Back Office')
    expect(HOME_DESCRIPTION).toContain('Brisbane')
    expect(HOME_DESCRIPTION).not.toMatch(/\bAI\b/)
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
      expect(text).not.toContain('–')
      expect(text).not.toMatch(/builders and chippies/i)
    }
    for (const bot of Bots) {
      expect(robots).toContain(`User-agent: ${bot}`)
      expect(robots).toMatch(new RegExp(`User-agent: ${bot}\\nAllow: /`))
    }
    expect(llms).toContain('DANZUS Back Office')
    expect(full).toContain('DANZUS Back Office')
    expect(llms).toContain('0491 570 156')
    expect(sitemap).toContain('https://danzus.co/')
    expect(sitemap).toContain('<loc>https://danzus.co/privacy</loc>')
    expect(sitemap).toContain('<loc>https://danzus.co/terms</loc>')
    expect(sitemap).toContain('<loc>https://danzus.co/cancel</loc>')
    expect(sitemap).not.toContain('small-business-ai-help')
    expect(sitemap).not.toContain('ai-receptionist')
    expect(sitemap).not.toContain('/demo')
    expect(home).toContain('Off the tools by 5, not quoting at 9.')
    expect(home).toContain('Book a quick demo')
    expect(home).toContain('SAMPLE_MOBILE')
    expect(home).toContain('A$47,040/yr')
    expect(home).toContain('The office hire maths')
    expect(home).toContain('Sam and Claire Walsh')
    expect(home).not.toContain('Sam and Claire Reid')
    expect(home).not.toContain('READY TO OK')
    expect(home).not.toContain('Sample quote')
    expect(home).not.toContain('A$2,860')
    expect(home).not.toContain('A$640')
    expect(readFileSync('app/site.ts', 'utf8')).toContain('0491 570 156')
    expect(home).not.toContain('(916)')
  })

  it('keeps visible AU copy free of em dashes, US 916 numbers, and AI wording', () => {
    const visible = [
      'app/page.tsx',
      'app/privacy/page.tsx',
      'app/terms/page.tsx',
      'app/cancel/page.tsx',
      'app/SiteFooter.tsx',
      'app/ContactForm.tsx',
      'app/LegalPage.tsx',
      'app/layout.tsx',
      'public/llms.txt',
      'public/llms-full.txt',
    ]
    const schemaCopy = [HOME_TITLE, HOME_DESCRIPTION, ...FAQS.flatMap((item) => [item.question, item.answer])].join('\n')
    expect(schemaCopy).not.toContain('—')
    expect(schemaCopy).not.toContain('–')
    expect(schemaCopy).not.toContain('(916)')
    expect(schemaCopy).not.toMatch(/\bAI\b/)
    for (const path of visible) {
      const text = readFileSync(path, 'utf8')
      expect(text, path).not.toContain('—')
      expect(text, path).not.toContain('–')
      expect(text, path).not.toContain('(916)')
      expect(text, path).not.toMatch(/\bAI\b/)
      expect(text.toLowerCase(), path).not.toContain('dimevision')
      expect(text.toLowerCase(), path).not.toContain('app orchid')
      expect(text.toLowerCase(), path).not.toContain('gohighlevel')
      expect(text, path).not.toMatch(/builders and chippies/i)
    }
  })
})
