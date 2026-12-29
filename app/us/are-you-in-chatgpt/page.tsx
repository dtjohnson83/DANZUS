import type { Metadata } from 'next'
import Link from 'next/link'
import { AuditRequestForm } from '../../AuditRequestForm'
import {
  Faq,
  Note,
  OfferHero,
  OfferJsonLd,
  OfferShell,
  SearchOfferLinks,
} from '../../offers/OfferShell'
import { ReportChecks } from '../../offers/ReportChecks'
import { SITE_URL } from '../../site'
import {
  ARE_YOU_IN_CHATGPT_REPORT_STRIPE_URL,
  REPORT_CREDIT,
  futureStripeHref,
} from '@/lib/audit-request/copy'
import { nationalOfferJsonLd } from '@/lib/audit-request/schema'
import styles from '../../offers/offer.module.css'

const PATH = '/us/are-you-in-chatgpt'
const TITLE = 'Are you in ChatGPT? ChatGPT SEO report | DANZUS'
const DESCRIPTION =
  'A $199 Are you in ChatGPT report for ChatGPT SEO, answer engine optimization, and generative engine optimization. See who gets named instead, and the fixes. The $199 is credited if you start Google and AI search at $199 a month.'

const FAQS = [
  {
    question: 'What do people call this work?',
    answer:
      'Generative engine optimization, ChatGPT SEO, or answer engine optimization. This report is that check, in plain English.',
  },
  {
    question: 'Is the $199 credited?',
    answer: REPORT_CREDIT,
  },
  {
    question: 'Does this page charge my card?',
    answer: 'No. Request the $199 report and Dan emails you about payment. This page does not charge a card.',
  },
  {
    question: 'Who is this for?',
    answer: 'A shop anywhere in the United States. The work is remote. Dan Johnson works from Folsom, California.',
  },
] as const

const payHref = futureStripeHref(ARE_YOU_IN_CHATGPT_REPORT_STRIPE_URL)

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    'Are you in ChatGPT',
    'ChatGPT SEO',
    'answer engine optimization',
    'generative engine optimization',
    'DANZUS',
  ],
  alternates: { canonical: PATH },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: `${SITE_URL}${PATH}`,
    siteName: 'DANZUS',
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'DANZUS Holdings LLC' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og-image.png'],
  },
}

export default function AreYouInChatGptPage() {
  return (
    <OfferShell>
      <OfferJsonLd
        data={nationalOfferJsonLd({
          path: PATH,
          name: TITLE,
          description: DESCRIPTION,
          serviceName: 'Are you in ChatGPT report',
          serviceType: 'ChatGPT SEO report',
          offers: [
            {
              price: '199',
              description: `One-time $199 report. ${REPORT_CREDIT}`,
            },
          ],
          faqs: FAQS,
        })}
      />
      <OfferHero
        kicker="ChatGPT SEO"
        title="Are you in ChatGPT?"
        lede="A one-time $199 report. We ask ChatGPT, Google, Perplexity, and Claude the questions your customers ask. You see where you are named, who gets recommended instead, and the fixes."
        primaryHref={payHref ?? '#request'}
        primaryLabel={payHref ? 'Pay $199 for the report' : 'Request the $199 report'}
      />
      <Note id="terms" title="The names people search">
        <p>
          Shops also look for this as generative engine optimization, ChatGPT SEO, or answer engine optimization. This
          report is that check, written in plain English.
        </p>
        <p>{REPORT_CREDIT}</p>
        <p>
          The short version is the <Link href="/us/ai-visibility-audit">free audit</Link>.
        </p>
      </Note>
      <section className={styles.block} id="path" aria-labelledby="path-title">
        <h2 id="path-title">How this fits</h2>
        <ol className={`${styles.list} ${styles.steps}`}>
          <li>
            Free check. Run the <Link href="/us/ai-search#check">AI Search Check</Link>, or request the{' '}
            <Link href="/us/ai-visibility-audit">free audit</Link>.
          </li>
          <li>Paid report. This page is the $199 write-up. {REPORT_CREDIT}</li>
          <li>
            Monthly plan. <Link href="/us/small-business-ai-help">Google and AI search</Link> is $199 a month after that.
          </li>
        </ol>
      </section>
      <ReportChecks />
      <Note id="pay" title="Payment">
        <p>
          {payHref
            ? 'Use the pay button above to pay $199. The form is there if you would rather have Dan email you first.'
            : 'Request the $199 report below. Dan emails you about payment. This page does not charge a card.'}
        </p>
      </Note>
      <Faq items={FAQS} />
      <section className={`${styles.block} ${styles.request}`} id="request" aria-labelledby="request-title">
        <h2 id="request-title">Request the $199 report</h2>
        <AuditRequestForm
          types={['paid-report', 'free-audit']}
          defaultType="paid-report"
          section="are-you-in-chatgpt"
          page={`${SITE_URL}${PATH}`}
          submitLabel="Request the $199 report"
        />
        <p>
          Want us to fix these? <Link href="/#about">Request a call back</Link>.
        </p>
      </section>
      <SearchOfferLinks />
    </OfferShell>
  )
}
