import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { demoClient } from '@/config/clients/demo'
import { priceMenuGuide } from '@/lib/lead-flow/guard'
import { SMS_TEXT_BACK_DETAIL, TEXT_BACK_TERMS } from '@/lib/front-desk/terms'

function read(path: string) {
  return readFileSync(path, 'utf8')
}

function walk(dir: string, out: string[] = []) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name)
    if (statSync(path).isDirectory()) walk(path, out)
    else if (/\.(tsx|ts|txt|xml)$/.test(name)) out.push(path)
  }
  return out
}

describe('Front Desk offer pages', () => {
  it('uses the approved plumber headline, the live form, and the hang-up demo', () => {
    const plumber = read('app/front-desk/page.tsx')
    const shell = read('app/offers/OfferShell.tsx')
    expect(plumber).toContain('You were under a sink. The lead texted the next guy.')
    expect(plumber).toContain('Front Desk for plumbers')
    expect(plumber).toContain('asks what broke')
    expect(plumber).toContain('Folsom, Sacramento, Roseville, El Dorado Hills')
    expect(plumber).not.toContain('HVAC')
    expect(shell).toContain('Request a call back')
    expect(shell).toContain('defaultWorkflow="Missed-call text-back"')
    expect(shell).toContain('hang up before anyone answers')
    expect(shell).toContain('Voicemail does not send the text.')
    expect(shell).toContain('CONTACT_PHONE_DISPLAY')
    expect(shell).toContain('You do not need to give a card to start.')
    expect(plumber).toContain('No card needed')
    expect(read('app/site.ts')).toContain('(916) 404-6129')
    expect(TEXT_BACK_TERMS).toContain('14-day')
    expect(TEXT_BACK_TERMS).toContain('say yes in writing')
    expect(TEXT_BACK_TERMS).toContain('$149 a month')
    expect(TEXT_BACK_TERMS).toContain('Founding clients who start at $99 keep $99')
  })

  it('keeps each offer URL distinct and honest about text-back', () => {
    const receptionist = read('app/ai-receptionist/page.tsx')
    const hvac = read('app/hvac-answering-service/page.tsx')
    const answering = read('app/plumber-answering-service/page.tsx')
    expect(receptionist).toContain("canonical: PATH")
    expect(receptionist).toContain("const PATH = '/ai-receptionist'")
    expect(hvac).toContain("const PATH = '/hvac-answering-service'")
    expect(answering).toContain("const PATH = '/plumber-answering-service'")
    expect(read('app/front-desk/page.tsx')).toContain("const PATH = '/front-desk'")
    expect(receptionist).toContain('It does not pick up the phone and talk')
    expect(receptionist).toContain('not a live voice receptionist')
    expect(hvac).toContain('HVAC answering service')
    expect(answering).toContain('Plumber answering service')
    expect(answering).toContain('href="/front-desk"')
    for (const page of [receptionist, hvac, answering, read('app/front-desk/page.tsx')]) {
      expect(page).not.toMatch(/hours-based|callback window|Jobber|Housecall Pro|Google Calendar/i)
      expect(page).not.toContain('—')
      expect(page.toLowerCase()).not.toContain('dimevision')
      expect(page.toLowerCase()).not.toContain('app orchid')
      expect(page.toLowerCase()).not.toContain('gohighlevel')
      expect(page).not.toMatch(/Ted Klein|testimonial|missed-call statistic/i)
    }
  })

  it('links the new pages from the homepage and drops the card-up-front pilot', () => {
    const home = read('app/page.tsx')
    expect(home).toContain('href="/front-desk"')
    expect(home).toContain('href="/ai-receptionist"')
    expect(home).toContain('href="/hvac-answering-service"')
    expect(home).toContain('href="/plumber-answering-service"')
    expect(home).not.toContain('30-day')
    expect(home).not.toContain('Add a card')

    const published = walk('app').concat(['public/llms.txt', 'public/llms-full.txt', 'public/sitemap.xml'])
    for (const path of published) {
      if (path.includes('contextkit') || path.includes('family-agent')) continue
      const text = read(path)
      expect(text, path).not.toContain('30-day pilot')
      expect(text, path).not.toContain('Add a card now')
      expect(text, path).not.toContain('Start the free 30-day pilot')
    }
  })

  it('keeps the texted price menu inside one text', () => {
    expect(demoClient.priceMenu[0]?.detail).toBe(SMS_TEXT_BACK_DETAIL)
    expect(demoClient.priceMenu[0]?.amounts).toEqual([99, 149])
    const fallback = `Here's the menu, and Dan confirms it on a call. ${priceMenuGuide(demoClient.priceMenu)}`
    expect(fallback.length).toBeLessThanOrEqual(480)
    expect(fallback).toContain('14-day pilot')
    expect(fallback).not.toContain('30-day')
  })
})
