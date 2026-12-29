import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { RESULTS } from '@/config/results'
import { HERO_LOOP } from '@/app/hero-loop'
import { SAMPLE_PHOTO_BASE, TRADES } from '@/app/sample-sites/trades'
import { CONTACT_PHONE_TEL } from '@/app/site'

describe('sample sites and home extras', () => {
  it('links four invented trades and calls the DANZUS line', () => {
    expect(TRADES.map((trade) => trade.path)).toEqual(['/demo/plumber', '/demo/hvac', '/demo/auto', '/demo/salon'])
    expect(TRADES.map((trade) => trade.name)).toEqual([
      'Ridgeline Plumbing Co.',
      'Comfort Peak Heating & Air',
      'Oak Avenue Auto Works',
      'Willow & Brass Studio',
    ])
    expect(CONTACT_PHONE_TEL).toBe('tel:+19164046129')
    expect(TRADES.map((trade) => trade.photos.hero)).toEqual([
      `${SAMPLE_PHOTO_BASE}/plumber/hero.webp`,
      `${SAMPLE_PHOTO_BASE}/hvac/hero.webp`,
      `${SAMPLE_PHOTO_BASE}/auto/hero.webp`,
      `${SAMPLE_PHOTO_BASE}/salon/hero.webp`,
    ])
    const sample = readFileSync('app/sample-sites/SampleSite.tsx', 'utf8')
    expect(sample).toContain('Sample site by')
    expect(sample).toContain('Not a real business.')
    expect(sample).toContain('Back to DANZUS')
    expect(sample).toContain('data-track="nav_click"')
    expect(readFileSync('next.config.js', 'utf8')).toContain("pathname: '/samples-branded/**'")
    expect(readFileSync('lib/hero-copy.ts', 'utf8')).toContain("Stop spending Friday chasing money you're owed.")
    expect(readFileSync('app/SampleMenu.tsx', 'utf8')).toContain('sample_open')
    const copy = JSON.stringify(TRADES)
    expect(copy).not.toMatch(/—|DimeVision|App Orchid|GoHighLevel/i)
  })

  it('keeps demo pages out of the sitemap and leaves robots open', () => {
    const sitemap = readFileSync('public/sitemap.xml', 'utf8')
    const robots = readFileSync('public/robots.txt', 'utf8')
    expect(sitemap).not.toContain('/demo')
    expect(robots).toContain('Allow: /')
    expect(robots).not.toContain('Disallow: /demo')
  })

  it('keeps a full-bleed hero and natural scroll', () => {
    const css = readFileSync('app/au.module.css', 'utf8')
    const page = readFileSync('app/page.tsx', 'utf8')
    const nav = readFileSync('app/MobileNav.tsx', 'utf8')
    expect(page).toContain('HERO_COPY.headline')
    expect(page).toContain('CrtMonitor')
    expect(readFileSync('app/CrtMonitor.tsx', 'utf8')).toContain('aria-label="DANZUS Back Office"')
    expect(readFileSync('app/CrtMonitor.tsx', 'utf8')).toContain('M309 334H771V427H309Z')
    expect(readFileSync('app/CrtMonitor.tsx', 'utf8')).toContain('shapeRendering="crispEdges"')
    expect(readFileSync('app/CrtMonitor.tsx', 'utf8')).not.toContain('PixelText')
    expect(readFileSync('app/CrtMonitor.tsx', 'utf8')).not.toContain('font-family')
    expect(css).toContain('max-width: 1279px')
    expect(css).toContain('min-width: 1024px')
    expect(css).toContain('.heroMonitor')
    expect(page).toContain('Three steps. You OK every')
    expect(page).toContain('follow-up.')
    expect(page).toContain('keepTogether')
    expect(css).toContain('white-space: nowrap')
    expect(css).toContain('min(1040px')
    expect(css).toContain('text-wrap: balance')
    expect(page).toContain('can OK.')
    expect(css).toContain('.crtSorted')
    expect(css).toContain('opacity: 1')
    expect(readFileSync('app/CrtMonitor.tsx', 'utf8')).toContain('SORTED_PATH')
    expect(readFileSync('app/CrtMonitor.tsx', 'utf8')).not.toContain('clipPath')
    expect(css).toContain('word-spacing: 0.18em')
    expect(css).not.toContain('letter-spacing: -0.02em')
    expect(page).not.toContain('BOOKED.')
    expect(page).not.toContain('storyPin')
    expect(css).toContain('#165b38')
    expect(css).toContain('#e4e2dc')
    expect(nav).toContain('Open menu')
    expect(nav).toContain('aria-expanded')
    expect(nav).not.toContain('href="#work"')
  })

  it('ships an empty results list and the approved hero loop', () => {
    expect(RESULTS).toEqual([])
    expect(HERO_LOOP.desktop.mp4).toContain('danzus-hero-v3-desktop.mp4')
    expect(HERO_LOOP.desktop.webm).toContain('danzus-hero-v3-desktop.webm')
    expect(HERO_LOOP.desktop.poster).toContain('danzus-hero-v3-desktop-poster.webp')
    expect(HERO_LOOP.mobile.mp4).toContain('danzus-hero-v3-mobile.mp4')
    expect(HERO_LOOP.mobile.webm).toContain('danzus-hero-v3-mobile.webm')
    expect(HERO_LOOP.mobile.poster).toContain('danzus-hero-v3-mobile-poster.webp')
  })
})
