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
import { SITE_URL } from '../../site'
import { GBP_AUDIT_STRIPE_URL, GBP_TUNE_UP_STRIPE_URL, futureStripeHref } from '@/lib/audit-request/copy'
import { nationalOfferJsonLd } from '@/lib/audit-request/schema'
import styles from '../../offers/offer.module.css'

const PATH = '/us/google-business-profile-tune-up'
const TITLE = 'Google Business Profile tune-up | DANZUS'
const DESCRIPTION =
  'A one-time Google Business Profile tune-up for shops anywhere in the United States. $99 written audit of the public listing, or $199 done for you. People still search for this as Google My Business. We never ask for your Google password.'

const FAQS = [
  {
    question: 'Do you need my Google password?',
    answer:
      'No. We never ask for your Google password. For the $199 tune-up, you add DANZUS as a manager on the listing. You can revoke that access any time.',
  },
  {
    question: 'What is the $99 audit?',
    answer:
      'A written fix list from the public listing. No login. We do not change the listing on the $99 audit.',
  },
  {
    question: 'What is the $199 tune-up?',
    answer:
      'We update categories, the description, services, photos you send, hours, and Q&A. You also get a short weekly to-do list. We do not come out to take photos.',
  },
  {
    question: 'Will you get me more reviews?',
    answer: 'No review gating, no fake reviews, and no paid review schemes. We do not buy reviews or hide bad ones.',
  },
  {
    question: 'Is this Google My Business?',
    answer:
      'People still search for it as Google My Business. The name in Google now is Google Business Profile. It is the same listing.',
  },
  {
    question: 'Where do you work?',
    answer:
      'Remote, for a shop anywhere in the United States. This is one time, not a monthly plan. Dan Johnson works from Folsom, California.',
  },
] as const

const auditPay = futureStripeHref(GBP_AUDIT_STRIPE_URL)
const tunePay = futureStripeHref(GBP_TUNE_UP_STRIPE_URL)

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    'Google Business Profile tune-up',
    'Google My Business',
    'Google Business Profile audit',
    'GBP optimization',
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

export default function GoogleBusinessProfileTuneUpPage() {
  return (
    <OfferShell>
      <OfferJsonLd
        data={nationalOfferJsonLd({
          path: PATH,
          name: TITLE,
          description: DESCRIPTION,
          serviceName: 'Google Business Profile tune-up',
          serviceType: 'Google Business Profile tune-up',
          offers: [
            {
              price: '99',
              description: 'One-time written fix list from the public listing. No login.',
            },
            {
              price: '199',
              description:
                'One-time done-for-you tune-up. Categories, description, services, photos you send, hours, Q&A, and a short weekly to-do list. Manager access that you can revoke.',
            },
          ],
          faqs: FAQS,
        })}
      />
      <OfferHero
        kicker="One time. Remote. Anywhere in the US."
        title="Google Business Profile tune-up"
        lede="A written fix list for $99, or we make the changes for $199. People still search for this as Google My Business. It is the same listing."
        primaryHref="#request"
        primaryLabel="Request a tune-up"
      />
      <section className={styles.block} id="price" aria-labelledby="price-title">
        <h2 id="price-title">Two ways to start</h2>
        <p>$99 audit. A written fix list. We look at the public listing only. No login.</p>
        <p>
          {auditPay ? (
            <a href={auditPay}>Pay $99 for the audit</a>
          ) : (
            <a href="#request">Request the $99 audit</a>
          )}
        </p>
        <p>
          $199 tune-up. Categories, description, services, photos you send, hours, and Q&A, plus a short weekly to-do
          list. We do not come out to take photos.
        </p>
        <p>
          {tunePay ? (
            <a href={tunePay}>Pay $199 for the tune-up</a>
          ) : (
            <a href="#request">Request the $199 tune-up</a>
          )}
        </p>
        <p>Both are one time. Both are remote. Both are for a shop anywhere in the United States.</p>
      </section>
      <section className={styles.block} id="included" aria-labelledby="included-title">
        <h2 id="included-title">What the $199 includes</h2>
        <ul className={styles.list}>
          <li>Categories that match the work you actually do</li>
          <li>A plain description</li>
          <li>Services listed in words a customer would use</li>
          <li>Photos you send, placed on the listing</li>
          <li>Hours that match the shop</li>
          <li>Q&A cleaned up</li>
          <li>A short weekly to-do list you can follow after we are done</li>
        </ul>
      </section>
      <Note id="access" title="Access">
        <p>The $99 audit uses the public listing. You do not log us in.</p>
        <p>
          The $199 tune-up needs manager access. You grant it, and you can revoke it any time. We never ask for your
          Google password.
        </p>
      </Note>
      <Note id="reviews" title="Reviews">
        <p>No review gating, no fake reviews, and no paid review schemes.</p>
        <p>We do not buy reviews, and we do not hide bad ones.</p>
      </Note>
      <Faq items={FAQS} />
      <section className={`${styles.block} ${styles.request}`} id="request" aria-labelledby="request-title">
        <h2 id="request-title">Request a tune-up</h2>
        <p>Choose the $99 audit or the $199 tune-up. Dan emails you about payment. This page does not charge a card.</p>
        <AuditRequestForm
          types={['gbp-99', 'gbp-199']}
          defaultType=""
          section="gbp-tune-up"
          page={`${SITE_URL}${PATH}`}
          submitLabel="Request the tune-up"
        />
        <p>
          Want us to fix these? <Link href="/#about">Request a call back</Link>.
        </p>
      </section>
      <SearchOfferLinks />
    </OfferShell>
  )
}
