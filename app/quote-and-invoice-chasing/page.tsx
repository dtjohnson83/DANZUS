import type { Metadata } from 'next'
import Link from 'next/link'
import { MarketingPage } from '../MarketingPage'
import { marketingJsonLd, pageMetadata } from '@/lib/page-schema'

const PATH = '/quote-and-invoice-chasing'
const TITLE = 'Quote Follow-Up and Invoice Chasing for Tradies | DANZUS'
const DESCRIPTION =
  'Voice-note quote drafts, polite quote follow-ups and overdue invoice reminders for Brisbane tradies, drafted for you to check and send. Free check.'

const FAQS = [
  {
    question: 'How does a voice note become a quote?',
    answer:
      'You record a short voice note after looking at the job. It comes back as an itemised quote draft with 10% GST for you to check, edit and send.',
  },
  {
    question: 'When should I follow up a quote?',
    answer:
      'A quick check-in a couple of days after sending, then another about a week later, works for most jobs. We draft both for you.',
  },
  {
    question: 'Will chasing invoices upset my customers?',
    answer: "Not if it's polite and clear. Reminders are short, friendly and factual, and you approve each one.",
  },
  {
    question: 'Does it work with Xero?',
    answer: 'Yes. It works alongside Xero and job apps like ServiceM8 and Tradify.',
  },
] as const

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH })

export default function QuoteAndInvoiceChasingPage() {
  const jsonLd = marketingJsonLd({
    path: PATH,
    title: TITLE,
    description: DESCRIPTION,
    faqs: FAQS,
    crumbs: [
      { name: 'Home', path: '/' },
      { name: 'Quotes and invoice chasing', path: PATH },
    ],
    serviceType: 'Quote follow-up and invoice chasing',
  })

  return (
    <MarketingPage
      kicker="Quotes and invoices"
      title="Quotes and invoice chasing, sorted for you"
      crumbs={[
        { name: 'Home', href: '/' },
        { name: 'Quotes and invoice chasing', href: PATH },
      ]}
      faqs={FAQS}
      jsonLd={jsonLd}
    >
      <p>
        Send a voice note from the ute and get an itemised quote draft back with 10% GST. We draft the follow-ups and
        reminders too, and nothing goes out until you say so.
      </p>

      <h2>Voice note to quote draft</h2>
      <p>
        A fictional sample: rear deck and roof frame in Paddington, itemised with 10% GST, ready for you to check, edit
        and send.
      </p>

      <h2>Quote follow-up</h2>
      <p>
        Day 2 and Day 5 style check-ins stay polite. See the{' '}
        <Link href="/guides/quote-follow-up-templates">quote follow-up templates</Link>.
      </p>

      <h2>Overdue invoice reminders</h2>
      <p>
        Day 7 and Day 14 reminders are drafted for you to approve. See{' '}
        <Link href="/guides/chase-unpaid-invoices-tradie">how to chase unpaid invoices</Link>.
      </p>

      <h2 id="variations">Extras in writing</h2>
      <p>
        Log the on-site extra and get a written variation draft with the details, price change and date, ready for you to
        send and keep on file. Check your contract and QBCC requirements for variations.
      </p>

      <h2>Works with the tools you already use</h2>
      <p>
        Setup is one walkthrough of how you invoice and follow up today, using Xero, ServiceM8, Tradify, email and SMS.
        You keep the tools you already use.
      </p>
      <p>
        Related: <Link href="/missed-call-text-back">missed call text back</Link>,{' '}
        <Link href="/tradie-software-audit">tradie software audit</Link>, and <Link href="/tradies">who it&apos;s for</Link>.
      </p>
    </MarketingPage>
  )
}
