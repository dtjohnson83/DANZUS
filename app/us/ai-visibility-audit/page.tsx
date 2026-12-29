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
import { FREE_AUDIT_OFFER, REPORT_CREDIT } from '@/lib/audit-request/copy'
import { nationalOfferJsonLd } from '@/lib/audit-request/schema'
import styles from '../../offers/offer.module.css'

const PATH = '/us/ai-visibility-audit'
const TITLE = 'Free AI visibility audit | DANZUS'
const DESCRIPTION = FREE_AUDIT_OFFER

const FAQS = [
  {
    question: 'Is the free audit a ranking?',
    answer:
      'No. It shows where you show up today. DANZUS does not promise that ChatGPT or Google will name your business.',
  },
  {
    question: 'How is this different from the AI Search Check?',
    answer:
      'The check on the AI search page scores the public website. This audit is a one-page report: where you show up, who gets named instead, and the simple fixes.',
  },
  {
    question: 'Does this form text me?',
    answer: 'No. No text is sent from this form. Phone is optional.',
  },
  {
    question: 'Who is this for?',
    answer:
      'A shop anywhere in the United States. The work is remote. Dan Johnson works from Folsom, California.',
  },
  {
    question: 'What if I want you to fix it?',
    answer: `Request a call back. Google and AI search is $199 a month. ${REPORT_CREDIT}`,
  },
] as const

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    'AI visibility audit',
    'free AI visibility audit',
    'ChatGPT for small business',
    'AI search',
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

export default function AiVisibilityAuditPage() {
  return (
    <OfferShell>
      <OfferJsonLd
        data={nationalOfferJsonLd({
          path: PATH,
          name: TITLE,
          description: DESCRIPTION,
          serviceName: 'Free AI visibility audit',
          serviceType: 'AI visibility audit',
          offers: [],
          faqs: FAQS,
        })}
      />
      <OfferHero
        kicker="Free AI visibility audit"
        title="Does your business come up?"
        lede={FREE_AUDIT_OFFER}
        primaryHref="#request"
        primaryLabel="Request the free audit"
      />
      <section className={styles.block} id="path" aria-labelledby="path-title">
        <h2 id="path-title">How this fits</h2>
        <ol className={`${styles.list} ${styles.steps}`}>
          <li>
            Free check. Run the <Link href="/us/ai-search#check">AI Search Check</Link>, or request the free audit on
            this page. The check scores the public website. The audit is a one-page report.
          </li>
          <li>
            Paid report. The <Link href="/us/are-you-in-chatgpt">$199 Are you in ChatGPT report</Link> writes those
            findings out. {REPORT_CREDIT}
          </li>
          <li>
            Monthly plan. <Link href="/us/small-business-ai-help">Google and AI search</Link> is $199 a month. That is
            the work that keeps the listing and the pages current.
          </li>
        </ol>
      </section>
      <ReportChecks />
      <Note id="scope" title="What you get">
        <p>
          The free audit is one page. It shows where you show up, who gets recommended instead, and the simple fixes
          that could help.
        </p>
        <p>The $199 report writes the same checks out in full. {REPORT_CREDIT}</p>
        <p>This is remote, for a shop anywhere in the United States. It is not a ranking, and it does not send a text.</p>
      </Note>
      <Faq items={FAQS} />
      <section className={`${styles.block} ${styles.request}`} id="request" aria-labelledby="request-title">
        <h2 id="request-title">Request the free audit</h2>
        <AuditRequestForm
          types={['free-audit', 'paid-report']}
          defaultType="free-audit"
          section="ai-visibility-audit"
          page={`${SITE_URL}${PATH}`}
          submitLabel="Request the free audit"
        />
        <p>
          Want us to fix these? <Link href="/#about">Request a call back</Link>.
        </p>
      </section>
      <SearchOfferLinks />
    </OfferShell>
  )
}
