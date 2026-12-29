import { existsSync, readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { ABOUT_PEOPLE, DAN_JOHNSON, DAN_LINKEDIN_URL, DAN_PHOTO_ALT, DAN_PHOTO_SRC } from '@/lib/about-people'

function read(path: string) {
  return readFileSync(path, 'utf8')
}

describe('About Dan', () => {
  it('renders only Dan, with the reserved photo path and LinkedIn link', () => {
    expect(ABOUT_PEOPLE).toHaveLength(1)
    expect(ABOUT_PEOPLE[0]).toBe(DAN_JOHNSON)
    expect(DAN_PHOTO_SRC).toBe('/team/dan.jpg')
    expect(DAN_PHOTO_ALT).toBe('Dan Johnson, founder of DANZUS')
    expect(DAN_LINKEDIN_URL).toBe('https://www.linkedin.com/in/danjohnsondata')
    expect(existsSync('public/team/dan.jpg')).toBe(true)
  })

  it('uses only the approved founder facts, with no dashes or banned names', () => {
    const copy = [DAN_JOHNSON.name, DAN_JOHNSON.role, ...DAN_JOHNSON.paragraphs, DAN_JOHNSON.linkedinLabel].join(' ')
    expect(DAN_JOHNSON.name).toBe('Dan Johnson')
    expect(DAN_JOHNSON.paragraphs).toHaveLength(2)
    expect(DAN_JOHNSON.paragraphs[0]).toBe(
      'Dan Johnson, founder of DANZUS (pronounced dans-us). Ex-RAAF, years on big construction and engineering projects, now builds AI systems for large companies.',
    )
    expect(DAN_JOHNSON.paragraphs[1]).toBe(
      'He started DANZUS so local tradies get paid on time and stop spending Fridays on paperwork.',
    )
    expect(copy).toContain('Dan Johnson')
    expect(copy).not.toContain("Daniel 'Dan' Johnson")
    expect(copy).not.toContain('Daniel')
    expect(copy).toContain('pronounced dans-us')
    expect(copy).toContain('builds AI systems for large companies')
    expect(copy).toContain('Ex-RAAF')
    expect(copy).not.toContain('Chevron')
    expect(copy).toContain('big construction and engineering projects')
    expect(copy).not.toContain('Australian and US citizen')
    expect(copy).not.toContain('Folsom')
    expect(copy).not.toContain('Brisbane, Queensland')
    expect(copy).toContain('get paid on time')
    expect(copy).not.toMatch(/—/)
    expect(copy).not.toMatch(/–/)
    expect(copy.toLowerCase()).not.toContain('app orchid')
    expect(copy.toLowerCase()).not.toContain('dimevision')
    expect(copy.toLowerCase()).not.toContain('gohighlevel')
    expect(copy).not.toContain('Kel')
  })

  it('wires the About section into the homepage, nav, and footer', () => {
    const home = read('app/page.tsx')
    const about = read('app/AboutPeople.tsx')
    const nav = read('app/PrimaryNav.tsx')
    const mobile = read('app/MobileNav.tsx')
    const footer = read('app/SiteFooter.tsx')
    expect(home).toContain('<AboutPeople />')
    expect(about).toContain('id="about"')
    expect(about).toContain('person.photoAlt')
    expect(about).toContain('rel="noopener noreferrer"')
    expect(about).toContain('target="_blank"')
    expect(nav).toContain('ABOUT_HREF')
    expect(mobile).toContain('ABOUT_HREF')
    expect(footer).toContain('FOOTER_SITE_LINKS')
    expect(read('lib/entity.ts')).toContain("export const ABOUT_HREF = '/#about'")
    expect(read('lib/entity.ts')).toContain("{ href: ABOUT_HREF, label: 'About' }")
    expect(about.toLowerCase()).not.toContain('app orchid')
    expect(read('lib/about-people.ts').toLowerCase()).not.toContain('app orchid')
  })
})
