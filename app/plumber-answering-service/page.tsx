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
} from '../offers/OfferShell'
import { SITE_URL } from '../site'

const PATH = '/plumber-answering-service'
const TITLE = 'Plumber answering service for missed calls | DANZUS'
const DESCRIPTION =
  'A plumber answering service for missed and after-hours calls. Front Desk texts the caller back in your shop wording, asks what broke, and alerts you. It does not pick up and talk. 14 days free. No card needed. Then $99 a month if you say yes in writing.'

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
    question: 'Is this a call center that picks up?',
    answer:
      'No. Your phone rings first. If you miss the call, the caller gets a text from your shop, in wording you approved. It asks what broke. You get an alert and call back when you can.',
  },
  {
    question: 'Do I keep the number on the truck?',
    answer: 'Yes. We set forwarding for the calls you do not answer. You do not print a new number.',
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
        title="Plumber answering service for missed and after-hours calls."
        lede="You were on a job. The phone rang out. Front Desk texts that caller back in your shop's wording, asks what broke, and alerts you. It does not pick up the phone and talk. Your phone still rings first. For plumbing shops in the US. Try it free for 14 days. No card needed."
      />
      <TryIt />
      <HowItWorks
        steps={[
          'A customer calls your shop. Your phone rings first, same as today.',
          'If you miss it, they get a text from your shop within about a minute. It uses wording you approved, and it asks what broke.',
          'You get an alert. You call back when you can.',
        ]}
      />
      <Note id="limits" title="Same Front Desk, plumber words">
        <p>
          This is the missed-call text, using the words owners still type: a plumber answering service. It is not a
          person who picks up, and it does not book a time on a calendar.
        </p>
        <p>
          The longer plumber page, with the full pilot path, is <Link href="/front-desk">Front Desk for plumbers</Link>.
        </p>
      </Note>
      <PriceBlock />
      <Faq items={FAQS} />
      <AlsoAvailable />
      <RequestCall page={`${SITE_URL}${PATH}`} section="plumber-answering" />
      <OfferLinks />
    </OfferShell>
  )
}
