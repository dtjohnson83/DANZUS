import type { Metadata } from 'next'
import Link from 'next/link'
import { MarketingPage } from '../MarketingPage'
import { ENTITY_STATEMENT } from '@/lib/entity'
import { marketingJsonLd, pageMetadata } from '@/lib/page-schema'

const PATH = '/brisbane-seq'
const TITLE = 'Back Office for Tradies Across Brisbane and SEQ | DANZUS'
const DESCRIPTION =
  'DANZUS Back Office helps tradies across Brisbane, Logan, Ipswich, Moreton Bay, Redland, the Gold Coast and Sunshine Coast. Done for you. Free check.'

const FAQS = [
  {
    question: 'Do you only work in Brisbane?',
    answer:
      'No. The service covers Brisbane, Logan, Ipswich, Moreton Bay, Redland, the Gold Coast and the Sunshine Coast.',
  },
  {
    question: 'Do you come to the site?',
    answer: 'Setup is on a call or screen share. After that, the work runs from your phone.',
  },
  {
    question: 'Can you cover a suburb that is not listed?',
    answer: 'If you run a trade business in South East Queensland, ask on the free check.',
  },
] as const

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH })

export default function BrisbaneSeqPage() {
  const jsonLd = marketingJsonLd({
    path: PATH,
    title: TITLE,
    description: DESCRIPTION,
    faqs: FAQS,
    crumbs: [
      { name: 'Home', path: '/' },
      { name: 'Brisbane and SEQ', path: PATH },
    ],
  })

  return (
    <MarketingPage
      kicker="Service area"
      title="Back office for tradies across Brisbane and SEQ"
      crumbs={[
        { name: 'Home', href: '/' },
        { name: 'Brisbane and SEQ', href: PATH },
      ]}
      faqs={FAQS}
      jsonLd={jsonLd}
    >
      <p>{ENTITY_STATEMENT}</p>

      <h2>Areas covered</h2>
      <ul>
        <li>Brisbane: Chermside, Paddington, Carindale, Wynnum</li>
        <li>Logan: Springwood, Beenleigh</li>
        <li>Ipswich: Springfield, Ripley</li>
        <li>Moreton Bay: North Lakes, Redcliffe, Caboolture</li>
        <li>Redland: Cleveland, Capalaba</li>
        <li>Gold Coast and Sunshine Coast</li>
      </ul>

      <h2>How it works remotely</h2>
      <p>Setup is on a call or screen share. After that, everything runs from your phone.</p>

      <h2>What you get</h2>
      <p>
        <Link href="/missed-call-text-back">Missed call text back</Link>,{' '}
        <Link href="/quote-and-invoice-chasing">quote follow-up and invoice chasing</Link>,{' '}
        <Link href="/tradie-websites">tradie websites</Link>, and a{' '}
        <Link href="/tradie-software-audit">tradie software audit</Link>.
      </p>
    </MarketingPage>
  )
}
