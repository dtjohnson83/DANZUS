import type { Metadata } from 'next'
import Link from 'next/link'
import { MarketingPage } from '../MarketingPage'
import { marketingJsonLd, pageMetadata } from '@/lib/page-schema'

const PATH = '/tradies'
const TITLE = 'Admin Help for Builders, Sparkies, Plumbers and Concreters'
const DESCRIPTION =
  'Done-for-you back office for Brisbane builders, sparkies, plumbers and concreters: overdue invoices, quote follow-ups and after-hours admin. Free check.'

const FAQS = [
  {
    question: 'Do you work with sole traders?',
    answer: 'Yes. Most of the setup suits owner-operators and small crews.',
  },
  {
    question: 'Do you replace Xero, MYOB or QuickBooks?',
    answer: 'No. We work with the accounting tools you already use.',
  },
  {
    question: "Do you cover my trade if it's not listed?",
    answer: 'If you run a trade business in SEQ, ask on the free check.',
  },
] as const

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH })

export default function TradiesPage() {
  const jsonLd = marketingJsonLd({
    path: PATH,
    title: TITLE,
    description: DESCRIPTION,
    faqs: FAQS,
    crumbs: [
      { name: 'Home', path: '/' },
      { name: 'Tradies', path: PATH },
    ],
  })

  return (
    <MarketingPage
      kicker="Who it's for"
      title="Built for builders, sparkies, plumbers and concreters"
      crumbs={[
        { name: 'Home', href: '/' },
        { name: 'Tradies', href: PATH },
      ]}
      faqs={FAQS}
      jsonLd={jsonLd}
    >
      <p>
        Done-for-you back office for builders, sparkies, plumbers and concreters in Brisbane and SEQ. The work is the
        same shape: chase the overdue invoice, follow up the quote, and keep after-hours admin off Friday night.
      </p>

      <h2 id="builders">Builders and chippies</h2>
      <p>
        Quotes often wait until night, after a day on site. Quote follow-ups and invoice reminders are drafted for you
        to check. See <Link href="/quote-and-invoice-chasing">quote follow-up and invoice chasing</Link>.
      </p>

      <h2 id="electricians">Sparkies</h2>
      <p>
        After a day on the tools, unpaid invoices and quiet quotes pile up. We line up polite follow-ups in your words.
        See <Link href="/quote-and-invoice-chasing">quote follow-up</Link>.
      </p>

      <h2 id="plumbers">Plumbers</h2>
      <p>
        Urgent jobs fill the day, and the invoice chase waits until Friday. We take that admin so you can knock off on
        time.
      </p>

      <h2 id="concreters">Concreters</h2>
      <p>
        Weather moves the day, and quotes go quiet. Follow-ups on day 2 and day 5 keep the job from hanging. See{' '}
        <Link href="/guides/quote-follow-up-templates">quote follow-up templates</Link>.
      </p>
    </MarketingPage>
  )
}
