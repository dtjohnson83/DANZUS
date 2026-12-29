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
import { SITE_URL } from '../../site'

const PATH = '/us/hvac-answering-service'
const TITLE = 'HVAC answering service for missed calls | DANZUS'
const DESCRIPTION =
  'An HVAC answering service for missed and after-hours calls. Front Desk texts the caller back in your shop wording, asks what is wrong, and alerts you. It does not pick up and talk. 14 days free. No card needed. Then $99 a month if you say yes in writing.'

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    'HVAC answering service',
    'after hours HVAC answering',
    'missed calls HVAC',
    'HVAC answering service for small business',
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
      'No. Your phone rings first. If you miss the call, or it comes after hours and you do not pick up, the caller gets a text from your shop. The text uses wording you approved. You get an alert and call back when you can.',
  },
  {
    question: 'Do I keep my current number?',
    answer: 'Yes. We set forwarding for the calls you do not answer. The number on the truck stays the same.',
  },
  {
    question: 'What does the 14-day pilot cost?',
    answer:
      'Nothing, and no card. The 14 days start when customer texts can go out, not when you sign up. It does not become $99 a month unless you say yes in writing.',
  },
] as const

export default function HvacAnsweringPage() {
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
        kicker="Answering service for HVAC"
        title="HVAC answering service for missed and after-hours calls."
        lede="The heat died. You were on another roof. Front Desk texts that caller back in your shop's wording, asks what is wrong, and alerts you. It does not pick up the phone and talk. Your phone still rings first. For HVAC shops in the US. Try it free for 14 days. No card needed."
      />
      <TryIt />
      <HowItWorks
        steps={[
          'A customer calls your shop. Your phone rings first, including after hours.',
          'If you miss it, they get a text from your shop right after the missed call, in wording you approved.',
          'You get an alert with what they need. You call back when you can.',
        ]}
      />
      <Note id="limits" title="What you are getting">
        <p>
          This is the same Front Desk missed-call text, written the way HVAC owners still search: an answering
          service. It covers the call you could not take. It is not a person sitting on the line. You get the text and
          an alert, and you call back.
        </p>
        <p>
          The same offer for plumbers is on the <Link href="/us/front-desk">Front Desk page</Link>. A national write-up is
          on the <Link href="/us/ai-receptionist">AI receptionist page</Link>.
        </p>
      </Note>
      <PriceBlock />
      <Faq items={FAQS} />
      <AlsoAvailable />
      <RequestCall page={`${SITE_URL}${PATH}`} section="hvac-answering" />
      <OfferLinks />
    </OfferShell>
  )
}
