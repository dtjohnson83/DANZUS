import { readFileSync } from 'node:fs'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { ReportChecks } from '@/app/offers/ReportChecks'
import { FREE_AUDIT_OFFER, REPORT_CHECKS, REPORT_CREDIT } from '@/lib/audit-request/copy'

function read(path: string) {
  return readFileSync(path, 'utf8')
}

const PAGES = [
  'app/ai-visibility-audit/page.tsx',
  'app/are-you-in-chatgpt/page.tsx',
  'app/google-business-profile-tune-up/page.tsx',
  'app/ai-search/page.tsx',
  'app/get-listed-in-chatgpt/page.tsx',
]

describe('AI visibility and Google Business Profile offers', () => {
  it('shows the report checks and the credit rule', () => {
    const html = renderToStaticMarkup(createElement(ReportChecks))
    for (const row of REPORT_CHECKS) {
      expect(html).toContain(row.check)
      expect(html).toContain(row.detail)
    }
    expect(html).toContain('Named, Mentioned, or Not found')
    expect(html).toContain('top 3 competitors')
    expect(html).toContain('robots.txt')
    expect(html).toContain('llms.txt')
    expect(html).not.toMatch(/—/)

    const free = read('app/ai-visibility-audit/page.tsx')
    const paid = read('app/are-you-in-chatgpt/page.tsx')
    const gbp = read('app/google-business-profile-tune-up/page.tsx')
    expect(free).toContain('lede={FREE_AUDIT_OFFER}')
    expect(FREE_AUDIT_OFFER).toContain("who's the best in your trade near me")
    expect(FREE_AUDIT_OFFER).toContain('simple fixes that could help')
    expect(FREE_AUDIT_OFFER).not.toContain('would change that')
    expect(free).toContain('AI visibility')
    expect(free.toLowerCase()).not.toContain('generative engine optimization')
    expect(free.toLowerCase()).not.toContain('answer engine optimization')
    expect(paid).toContain('generative engine optimization')
    expect(paid).toContain('ChatGPT SEO')
    expect(paid).toContain('answer engine optimization')
    expect(paid).toContain('defaultType="paid-report"')
    expect(paid).toContain('ARE_YOU_IN_CHATGPT_REPORT_STRIPE_URL')
    expect(REPORT_CREDIT).toContain('this $199 is credited')
    expect(REPORT_CREDIT).toContain('covers the first month of the plan')
    for (const page of [free, paid, read('app/ai-search/page.tsx'), read('app/get-listed-in-chatgpt/page.tsx')]) {
      expect(page).toContain('REPORT_CREDIT')
      expect(page).toContain('Want us to fix these?')
      expect(page).toContain('href="/#about"')
    }
    expect(gbp).toContain('Google My Business')
    expect(gbp).toContain('We never ask for your Google password.')
    expect(gbp).toContain('You can revoke that access any time.')
    expect(gbp).toContain('No review gating, no fake reviews, and no paid review schemes.')
    expect(gbp).toContain('defaultType=""')
    expect(gbp).toContain('GBP_AUDIT_STRIPE_URL')
    expect(gbp).toContain('GBP_TUNE_UP_STRIPE_URL')
    expect(gbp).toContain('$99')
    expect(gbp).toContain('$199')
    expect(gbp).toContain('United States')
    expect(gbp).not.toContain('El Dorado Hills')
    expect(free).not.toContain('El Dorado Hills')
  })

  it('links the new pages from the footer and the site menu, and keeps the copy plain', () => {
    const footer = read('app/SiteFooter.tsx')
    const home = read('app/page.tsx')
    const sitemap = read('public/sitemap.xml')
    expect(footer).toContain('href="/ai-visibility-audit"')
    expect(footer).toContain('href="/are-you-in-chatgpt"')
    expect(footer).toContain('href="/google-business-profile-tune-up"')
    expect(home).toContain('href="/ai-visibility-audit"')
    expect(home).toContain('href="/are-you-in-chatgpt"')
    expect(home).toContain('href="/google-business-profile-tune-up"')
    expect(sitemap).toContain('https://danzus.co/ai-visibility-audit')
    expect(sitemap).toContain('https://danzus.co/are-you-in-chatgpt')
    expect(sitemap).toContain('https://danzus.co/google-business-profile-tune-up')
    const guide = read('app/get-listed-in-chatgpt/page.tsx')
    expect(guide).toContain('href="/ai-search#check"')
    expect(guide).toContain('Free AI Search Check')
    expect(guide).toContain('ask every customer for a review, with no gating')
    expect(guide).not.toContain('happy customers')

    for (const path of PAGES) {
      const text = read(path)
      expect(text, path).not.toContain('—')
      expect(text.toLowerCase(), path).not.toContain('dimevision')
      expect(text.toLowerCase(), path).not.toContain('app orchid')
      expect(text.toLowerCase(), path).not.toContain('gohighlevel')
      expect(text, path).not.toMatch(/book a time|calendar|Google Calendar|schedule a call/i)
    }
  })
})
