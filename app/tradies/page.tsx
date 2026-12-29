import type { Metadata } from 'next'
import Link from 'next/link'
import { MarketingPage } from '../MarketingPage'
import { marketingJsonLd, pageMetadata } from '@/lib/page-schema'

const PATH = '/tradies'
const TITLE = 'Admin Help for Builders, Sparkies, Plumbers and Concreters'
const DESCRIPTION =
  'Done-for-you admin for Brisbane builders, sparkies, plumbers and concreters: missed-call text-back, quotes, invoice chasing and extras in writing. Free check.'

const FAQS = [
  {
    question: 'Do you work with sole traders?',
    answer: 'Yes. Most of the setup suits owner-operators and small crews.',
  },
  {
    question: 'Can you help with variations?',
    answer:
      'We help you put on-site extras in writing quickly, with the details the paperwork needs, for you to send and keep on file.',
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
        Admin help for builders, sparkies, plumbers and concreters in Brisbane and SEQ. Each trade loses jobs in a
        different way. The back office work is the same shape: catch the call, get the quote out, chase the invoice, and
        put extras in writing.
      </p>

      <h2 id="builders">Builders and chippies</h2>
      <p>
        Quotes often wait until night, after a day on site. A voice note from the ute can come back as a quote draft.
        Extras get agreed on the job, then the paperwork lags. We help you put those extras in writing, with the details,
        price change and date, ready for you to send and keep on file. For regulated domestic building work, check your
        contract and QBCC requirements, including QBCC variation forms. Quote follow-ups and invoice reminders wait for
        your OK. See <Link href="/quote-and-invoice-chasing">quote follow-up and invoice chasing</Link>.
      </p>

      <h2 id="electricians">Sparkies</h2>
      <p>
        Calls get missed up a ladder, in a roof, or with the board open. A short text back lets the caller send the
        suburb and the job instead of ringing the next sparky. Quote follow-ups keep the work moving after you have
        priced it. Certificates and job notes can stay in the job app you already use. See{' '}
        <Link href="/missed-call-text-back">missed call text back</Link> and{' '}
        <Link href="/quote-and-invoice-chasing">quote follow-up</Link>.
      </p>

      <h2 id="plumbers">Plumbers</h2>
      <p>
        Urgent calls often go to whoever answers first. After-hours calls are the same problem. Missed call text back
        gives the caller a way to leave the suburb and the job while you finish the current one. You ring back when you
        are free. See <Link href="/missed-call-text-back">missed call text back</Link>.
      </p>

      <h2 id="concreters">Concreters</h2>
      <p>
        Weather moves the day, and quote requests often arrive without site photos. A website with a Smart Job Intake
        form collects the job, suburb, photos and timing up front, so you are not chasing details later. Missed calls on
        site can still get a text back. See <Link href="/tradie-websites">tradie websites</Link> and{' '}
        <Link href="/missed-call-text-back">missed call text back</Link>.
      </p>
    </MarketingPage>
  )
}
