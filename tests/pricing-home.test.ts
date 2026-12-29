import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { COST_FAQ_ANSWER, FAQS } from '@/lib/site-schema'

describe('homepage AUD pricing', () => {
  it('shows the AUD ranges and the 60-day promise, with no US dollar tiers', () => {
    const home = readFileSync('app/page.tsx', 'utf8')
    const schema = readFileSync('lib/site-schema.ts', 'utf8')
    expect(home).toContain('A$1,500 to A$2,500')
    expect(home).toContain('A$500 to A$750')
    expect(home).toContain('Our promise: Not happy in the first 60 days? Tell us and your next month is free.')
    expect(COST_FAQ_ANSWER).toContain('A$1,500 to A$2,500')
    expect(COST_FAQ_ANSWER).toContain('A$500 to A$750')
    expect(FAQS.find((item) => item.question === 'What does it cost?')?.answer).toBe(COST_FAQ_ANSWER)
    expect(schema).toContain(COST_FAQ_ANSWER)
    for (const text of [home, schema, COST_FAQ_ANSWER]) {
      expect(text).not.toMatch(/\$99|\$149|\$199|\$299/)
      expect(text).not.toContain('$1,500 site')
      expect(text).not.toContain('$49/mo')
      expect(text).not.toContain('14-day')
    }
  })
})
