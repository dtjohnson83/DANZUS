import type { Metadata } from 'next'
import Link from 'next/link'
import {
  AlsoAvailable,
  Faq,
  HowItWorks,
  Note,
  OfferHero,
  OfferJsonLd,
  OfferLinks,
  OfferShell,
  PriceBlock,
  RequestCall,
  TryIt,
  offerJsonLd,
} from '../../offers/OfferShell'
import styles from '../../offers/offer.module.css'
import { SITE_URL } from '../../site'

const PATH = '/us/plumber-answering-service'
const TITLE = 'Plumber answering service for missed calls | DANZUS'
const DESCRIPTION =
  'A plumber answering service that does not pick up the phone. Your line rings first. If you miss the call, Front Desk texts the caller right after, asks what broke, and alerts you. You call back. 14 days free. No card needed. Then $99 a month if you say yes in writing.'

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    'plumber answering service',
    'after hours plumber answering',
    'plumbing answering service',
    'missed calls plumber',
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

const FAQS = [
  {
    question: 'How is this different from an answering service?',
    answer:
      'An answering service puts a person on the phone. They take a message, and many bill by the minute or by the month for that desk. This does not pick up. Your phone rings first. If you miss the call, the caller gets a text from your shop right after, in wording you approved. You get an alert and you call them back.',
  },
  {
    question: 'Do I keep the number on the truck?',
    answer: 'Yes. We set forwarding for the calls you do not answer. You do not print a new number.',
  },
  {
    question: 'What if voicemail picks up?',
    answer:
      'Hang up before anyone answers, including voicemail, if you want to see the text. A hang-up after voicemail starts does not send it. On your own line, the text goes out when the ring is missed, not after a finished voicemail.',
  },
  {
    question: 'What does the 14-day pilot cost?',
    answer:
      'Nothing, and no card. The 14 days start when customer texts can go out, not when you sign up. It does not become $99 a month unless you say yes in writing.',
  },
] as const

export default function PlumberAnsweringPage() {
  return (
    <OfferShell>
      <OfferJsonLd
        data={offerJsonLd({
          path: PATH,
          name: TITLE,
          description: DESCRIPTION,
          faqs: FAQS,
          areaServed: 'United States',
        })}
      />
      <OfferHero
        kicker="Answering service for plumbers"
        title="A plumber answering service that texts, instead of picking up."
        lede="Owners still search for a plumber answering service. Those services usually put a person on the line and take a message. Front Desk does not. Your phone rings first. If you miss the call, the caller gets a text from your shop right after the missed call. It uses wording you approved, asks what broke, and alerts you. You call back. For plumbing shops in the US. Try it free for 14 days. No card needed."
      />
      <TryIt />
      <Note id="compare" title="What you are comparing">
        <ul className={styles.list}>
          <li>An answering service answers. This lets your phone ring, then texts the missed caller.</li>
          <li>An answering service holds the message. This asks what broke in the text and sends you the alert.</li>
          <li>You keep the number you already use. There is no new app and no per-minute desk.</li>
          <li>After the free 14 days it is $99 a month, and only if you say yes in writing.</li>
        </ul>
        <p>
          The longer local page, with the full pilot path, is <Link href="/us/front-desk">Front Desk for plumbers</Link>.
          This page stays on its own URL so it matches the words owners type: plumber answering service.
        </p>
      </Note>
      <HowItWorks
        steps={[
          'A customer calls your shop. Your phone rings first, same as today.',
          'If you miss it, they get a text from your shop right after the missed call. It uses wording you approved, and it asks what broke.',
          'You get an alert. You call back when you can.',
        ]}
      />
      <PriceBlock />
      <Faq items={FAQS} />
      <AlsoAvailable />
      <RequestCall page={`${SITE_URL}${PATH}`} section="plumber-answering" />
      <OfferLinks />
    </OfferShell>
  )
}
