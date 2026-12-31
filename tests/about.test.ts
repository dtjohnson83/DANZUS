import { existsSync, readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import {
  ABOUT_PEOPLE,
  DAN_JOHNSON,
  DAN_LINKEDIN_URL,
  DAN_PHOTO_ALT,
  DAN_PHOTO_SRC,
  SHANE_AND_TEAM,
} from '@/lib/about-people'

function read(path: string) {
  return readFileSync(path, 'utf8')
}

describe('About Dan', () => {
  it('renders Dan and the local team, with the reserved photo path and LinkedIn link', () => {
    expect(ABOUT_PEOPLE).toHaveLength(2)
    expect(ABOUT_PEOPLE[0]).toBe(DAN_JOHNSON)
    expect(ABOUT_PEOPLE[1]).toBe(SHANE_AND_TEAM)
    expect(DAN_PHOTO_SRC).toBe('/team/dan.jpg')
    expect(DAN_PHOTO_ALT).toBe('Dan Johnson, founder of DANZUS')
    expect(DAN_LINKEDIN_URL).toBe('https://www.linkedin.com/in/danjohnsondata')
    expect(existsSync('public/team/dan.jpg')).toBe(true)
    expect(SHANE_AND_TEAM.plate).toBe(true)
    expect(SHANE_AND_TEAM.photoFile).toBe('')
  })

  it('uses only the approved founder facts, with no dashes or banned names', () => {
    const copy = [DAN_JOHNSON.name, DAN_JOHNSON.role, ...DAN_JOHNSON.paragraphs, DAN_JOHNSON.linkedinLabel].join(' ')
    expect(DAN_JOHNSON.name).toBe('Dan Johnson')
    expect(DAN_JOHNSON.paragraphs).toHaveLength(1)
    expect(DAN_JOHNSON.paragraphs[0]).toBe(
      'Ex-RAAF, with a QA/QC background on oil and gas projects. Builds AI back-office systems.',
    )
    expect(copy).toContain('Dan Johnson')
    expect(copy).not.toContain("Daniel 'Dan' Johnson")
    expect(copy).not.toContain('Daniel')
    expect(copy).toContain('Ex-RAAF')
    expect(copy).toContain('QA/QC')
    expect(copy).not.toContain('Chevron')
    expect(copy).not.toContain('Folsom')
    expect(copy).not.toMatch(/—/)
    expect(copy).not.toMatch(/–/)
    expect(copy.toLowerCase()).not.toContain('app orchid')
    expect(copy.toLowerCase()).not.toContain('dimevision')
    expect(copy.toLowerCase()).not.toContain('gohighlevel')
    expect(SHANE_AND_TEAM.name).toBe('Shane Coffey')
    expect(SHANE_AND_TEAM.paragraphs[0]).toBe('Brisbane carpenter and local partner, backed by our local team in Brisbane.')
  })

  it('wires the About section into the homepage and nav', () => {
    const home = read('app/page.tsx')
    const about = read('app/AboutPeople.tsx')
    const nav = read('app/PrimaryNav.tsx')
    const mobile = read('app/MobileNav.tsx')
    expect(home).toContain('<AboutPeople />')
    expect(about).toContain('id="about"')
    expect(about).toContain('person.photoAlt')
    expect(about).toContain('rel="noopener noreferrer"')
    expect(about).toContain('target="_blank"')
    expect(about).toContain('aboutPhoto')
    expect(nav).toContain('#about')
    expect(mobile).toContain('#about')
    expect(read('lib/entity.ts')).toContain("export const ABOUT_HREF = '/#about'")
    expect(about.toLowerCase()).not.toContain('app orchid')
    expect(read('lib/about-people.ts').toLowerCase()).not.toContain('app orchid')
  })
})
