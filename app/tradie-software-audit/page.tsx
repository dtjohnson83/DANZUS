import type { Metadata } from 'next'
import Link from 'next/link'
import { MarketingPage } from '../MarketingPage'
import { marketingJsonLd, pageMetadata } from '@/lib/page-schema'
import styles from '../au.module.css'

const PATH = '/tradie-software-audit'
const TITLE = 'Tradie Software Audit: Cut Overlapping Apps | DANZUS'
const DESCRIPTION =
  'Paying for more apps than you use? We review your ServiceM8, Tradify, simPRO, Fergus and Xero setup and show what to keep, merge or cut. Free check.'

const FAQS = [
  {
    question: 'Should I switch from ServiceM8 to Tradify?',
    answer:
      "Not always. Both suit small crews. Often the bigger saving is cutting add-ons and extra apps you don't use. The audit looks at what you have first.",
  },
  {
    question: 'What does the audit look at?',
    answer:
      'Every app and subscription you use to quote, schedule, invoice, text customers and get reviews, and where they overlap.',
  },
  {
    question: 'Do you sell software?',
    answer: 'No. We help you get more out of what you already pay for.',
  },
] as const

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH, index: false })

export default function TradieSoftwareAuditPage() {
  const jsonLd = marketingJsonLd({
    path: PATH,
    title: TITLE,
    description: DESCRIPTION,
    faqs: FAQS,
    crumbs: [
      { name: 'Home', path: '/' },
      { name: 'Tradie software audit', path: PATH },
    ],
    serviceType: 'Tradie software audit',
  })

  return (
    <MarketingPage
      kicker="Software audit"
      title="Tradie software audit"
      crumbs={[
        { name: 'Home', href: '/' },
        { name: 'Tradie software audit', href: PATH },
      ]}
      faqs={FAQS}
      jsonLd={jsonLd}
    >
      <p>
        If you&apos;re paying for Xero plus a few other apps and it feels like a mess, we go through what you pay for and
        what you actually use.
      </p>

      <h2>What we check</h2>
      <p>Overlap between job apps, quoting, invoicing, SMS and review tools.</p>

      <h2>Keep, merge or cut</h2>
      <table className={styles.compareTable}>
        <thead>
          <tr>
            <th>Fictional app</th>
            <th>What it does</th>
            <th>Suggestion</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Job board app</td>
            <td>Quotes and schedules</td>
            <td>Keep</td>
          </tr>
          <tr>
            <td>Second quoting add-on</td>
            <td>Same quotes again</td>
            <td>Cut</td>
          </tr>
          <tr>
            <td>Review text tool</td>
            <td>Asks for reviews after the job</td>
            <td>Merge if the job app already does it</td>
          </tr>
        </tbody>
      </table>

      <h2>Neutral comparison notes</h2>
      <p>
        ServiceM8, Tradify, simPRO and Fergus each suit different crews. We don&apos;t sell software and we don&apos;t push
        a switch.
      </p>

      <h2>Works with the Back Office service</h2>
      <p>The audit sits alongside missed-call text-back, quoting and invoice chasing.</p>
      <p>
        Related: <Link href="/quote-and-invoice-chasing">quote follow-up and invoice chasing</Link>,{' '}
        <Link href="/tradie-websites">tradie websites</Link>, and <Link href="/tradies">who it&apos;s for</Link>.
      </p>
    </MarketingPage>
  )
}
