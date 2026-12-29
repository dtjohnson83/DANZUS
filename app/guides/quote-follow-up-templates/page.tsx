import type { Metadata } from 'next'
import Link from 'next/link'
import { MarketingPage } from '../../MarketingPage'
import { marketingJsonLd, pageMetadata } from '@/lib/page-schema'
import styles from '../../au.module.css'

const PATH = '/guides/quote-follow-up-templates'
const TITLE = 'Quote Follow-Up Templates for Tradies (SMS and Email)'
const DESCRIPTION =
  'Copy-and-paste quote follow-up texts and emails for Aussie tradies, with a simple timing plan so you can follow up without sounding pushy today.'

const FAQS = [
  {
    question: 'How long should I wait before following up a quote?',
    answer: 'Wait two or three days after sending, unless the customer asked for a quicker call.',
  },
  {
    question: 'How many times should I follow up?',
    answer: 'Two or three times is enough for most jobs: a few days later, about a week later, then a last check around two weeks.',
  },
  {
    question: 'What should a quote follow-up text say?',
    answer: 'Name the job, ask if they got the quote, and offer a short call. Do not pile on pressure.',
  },
] as const

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH })

export default function QuoteFollowUpGuide() {
  const jsonLd = marketingJsonLd({
    path: PATH,
    title: TITLE,
    description: DESCRIPTION,
    faqs: FAQS,
    crumbs: [
      { name: 'Home', path: '/' },
      { name: 'Quote follow-up templates', path: PATH },
    ],
    article: { datePublished: '2026-12-29', dateModified: '2026-12-29' },
  })

  return (
    <MarketingPage
      kicker="Guide"
      title="Quote follow-up templates that don't sound pushy"
      crumbs={[
        { name: 'Home', href: '/' },
        { name: 'Quote follow-up templates', href: PATH },
      ]}
      faqs={FAQS}
      jsonLd={jsonLd}
    >
      <p>
        Follow up a quote with a short check-in that asks if they got it and offers to walk through it. The aim is to
        make the next step easy, not to crowd the customer. Most people are busy. A polite note a few days later is
        normal. Three messages in one afternoon is not.
      </p>
      <p>
        These templates are for Aussie tradies who quote, then wait. Change the names and the job. Keep the tone plain.
      </p>

      <h2>Timing</h2>
      <p>
        Send the quote, then leave a couple of days. Follow up after two or three days. If you hear nothing, follow up
        again about a week after the quote went out. A last check around two weeks is enough for most jobs. After that,
        leave the door open and move on.
      </p>
      <p>
        If the customer said they would decide by Friday, wait until Friday. Following up the next morning makes you look
        like you were not listening.
      </p>

      <h2>SMS templates</h2>
      <p className={styles.template}>{`Hi Claire, just checking you got the deck and roof quote. Happy to walk through it after 5 if that suits.`}</p>
      <p className={styles.template}>{`Hi Claire, following up on the Paddington deck quote. Any questions I can answer before you decide?`}</p>
      <p className={styles.template}>{`Hi Claire, last check on the deck quote. If the timing has changed, no worries. Just let me know either way.`}</p>

      <h2>Email templates</h2>
      <p className={styles.template}>{`Subject: Deck and roof quote

Hi Claire,

Just checking the quote arrived. I can walk through the scope after 5 if that helps.

Thanks,
Dan`}</p>
      <p className={styles.template}>{`Subject: Following up on the deck quote

Hi Claire,

A short follow-up on the quote for the rear deck and roof. If you are comparing a few options, I am happy to explain what is included.

Thanks,
Dan`}</p>

      <h2>If they say they are comparing quotes</h2>
      <p>
        Thank them and offer to clarify anything that is hard to compare, such as inclusions, exclusions, and timing. Do
        not bag the other tradie. If they want a cheaper number, decide whether the job still makes sense for you. A
        follow-up is not a discount by default.
      </p>

      <h2>How DANZUS drafts follow-ups</h2>
      <p>
        DANZUS Back Office drafts polite quote check-ins for you to approve and send. You stay in charge of the wording, the timing, and whether a follow-up goes out at all. See{' '}
        <Link href="/quote-and-invoice-chasing">quote follow-up and invoice chasing</Link>. If the job is already
        invoiced, use the guide on{' '}
        <Link href="/guides/chase-unpaid-invoices-tradie">chasing unpaid invoices</Link>.
      </p>
      <p>
        If the first problem is a missed call rather than a quiet quote, see{' '}
        <Link href="/guides/auto-reply-missed-calls-iphone-android">auto reply to missed calls</Link>.
      </p>
    </MarketingPage>
  )
}
