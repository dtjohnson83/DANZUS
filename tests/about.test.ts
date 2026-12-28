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
    expect(existsSync('public/team/dan.jpg')).toBe(false)
  })

  it('uses only the approved founder facts, with no dashes or banned names', () => {
    const copy = [DAN_JOHNSON.name, DAN_JOHNSON.role, ...DAN_JOHNSON.paragraphs, DAN_JOHNSON.linkedinLabel].join(' ')
    expect(DAN_JOHNSON.name).toBe('Dan Johnson')
    expect(DAN_JOHNSON.paragraphs[0]).toBe('Dan Johnson is the founder of DANZUS, pronounced dans-us.')
    expect(copy).toContain('Dan Johnson')
    expect(copy).not.toContain("Daniel 'Dan' Johnson")
    expect(copy).not.toContain('Daniel')
    expect(copy).toContain('pronounced dans-us')
    expect(copy).toContain('lead engineer who builds and rolls out AI systems for large companies')
    expect(copy).toContain('Royal Australian Air Force until 2012')
    expect(copy).toContain('Chevron Wheatstone LNG project in Perth')
    expect(copy).toContain('2013 to 2015')
    expect(copy).toContain('Australian and US citizen')
    expect(copy).toContain('Folsom, California')
    expect(copy).toContain('Brisbane, Queensland')
    expect(copy).toContain('missed calls and paperwork')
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
    expect(nav).toContain('#about')
    expect(mobile).toContain('#about')
    expect(footer).toContain('/#about')
    expect(about.toLowerCase()).not.toContain('app orchid')
    expect(read('lib/about-people.ts').toLowerCase()).not.toContain('app orchid')
  })
})
