import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { pageMetadata } from '@/lib/page-schema'

function read(path: string) {
  return readFileSync(path, 'utf8')
}

describe('readability and old offer pages', () => {
  it('uses AA button fill, muted small text, square fields, and focus rings', () => {
    const tokens = read('app/danzus-tokens.css')
    const css = read('app/au.module.css')
    expect(tokens).toContain('--danzus-button: #a75527')
    expect(tokens).toContain('--danzus-button-hover: #9a4d22')
    expect(tokens).toContain('--danzus-muted: #3d433e')
    expect(tokens).toContain('--danzus-input-border: #1c352d')
    expect(tokens).toContain('--danzus-focus: #1c352d')
    expect(tokens).toContain('--danzus-focus-on-dark: #f3efe6')
    expect(css).toContain('background: var(--danzus-button)')
    expect(css).toContain('background: var(--danzus-button-hover)')
    expect(css).toContain('.smallLine {\n  margin-top: 12px;\n  color: var(--danzus-muted);')
    expect(css).toContain('.stepRow span:not(.stepNum) {\n  color: var(--danzus-muted);')
    expect(css).toContain('color: var(--danzus-muted);\n  margin-top: 8px;')
    expect(css).toContain('.formHint {\n  color: var(--danzus-muted);')
    expect(css).toContain('.footerLegal a {\n  color: var(--danzus-muted);')
    expect(css).toContain('color: var(--danzus-eucalyptus);')
    expect(css).toContain('.stepNum {\n  font-family: var(--mono);\n  font-size: var(--dz-text-eyebrow);\n  font-weight: 500;')
    expect(css).toContain('font-weight: 500;\n  letter-spacing: 0.08em;')
    expect(css).toContain('border: 1px solid var(--danzus-input-border);\n  border-radius: 0;')
    expect(css).toContain('.aboutLinkedin {\n  display: inline-flex;')
    expect(css).toMatch(/\.aboutLinkedin \{[\s\S]*?border-radius: 0;/)
    expect(css).toMatch(/\.page nav\.menuPanel,[\s\S]*?border-radius: 0;/)
    expect(css).toMatch(/\.approve,\n\.edit \{[\s\S]*?border-radius: 0;/)
    expect(css).toContain('outline: 2px solid var(--danzus-focus);')
    expect(css).toContain('outline: 2px solid var(--danzus-focus-on-dark);')
    expect(css).toContain('.page summary:focus-visible')
    expect(css).toContain('.header button:focus-visible')
  })

  it('keeps the old US offer pages noindex and out of nav, footer, sitemap, and llms.txt', () => {
    const missed = read('app/missed-call-text-back/page.tsx')
    const audit = read('app/tradie-software-audit/page.tsx')
    const footer = read('app/SiteFooter.tsx')
    const nav = read('app/PrimaryNav.tsx')
    const mobile = read('app/MobileNav.tsx')
    const sitemap = read('public/sitemap.xml')
    const llms = read('public/llms.txt')
    const full = read('public/llms-full.txt')
    expect(missed).toContain('index: false')
    expect(audit).toContain('index: false')
    expect(pageMetadata({ title: 'Missed', description: 'Missed', path: '/missed-call-text-back', index: false }).robots).toEqual({
      index: false,
      follow: false,
      googleBot: { index: false, follow: false },
    })
    expect(pageMetadata({ title: 'Audit', description: 'Audit', path: '/tradie-software-audit', index: false }).robots).toEqual({
      index: false,
      follow: false,
      googleBot: { index: false, follow: false },
    })
    for (const text of [footer, nav, mobile, sitemap, llms, full]) {
      expect(text).not.toContain('/missed-call-text-back')
      expect(text).not.toContain('/tradie-software-audit')
    }
    expect(missed).toContain('Missed call text back')
    expect(audit).toContain('Tradie software audit')
  })

  it('removes the missed-call guide link from quote follow-up templates', () => {
    const guide = read('app/guides/quote-follow-up-templates/page.tsx')
    expect(guide).not.toContain('/guides/auto-reply-missed-calls-iphone-android')
    expect(guide).not.toContain('/missed-call-text-back')
    expect(guide).not.toContain('auto reply to missed calls')
    expect(guide).toContain('/quote-and-invoice-chasing')
    expect(guide).toContain('/guides/chase-unpaid-invoices-tradie')
    expect(guide).toContain('Quote follow-up templates that don\'t sound pushy')
  })
})
