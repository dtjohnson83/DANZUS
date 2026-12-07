import type { Metadata } from 'next'
import {
  AlsoAvailable,
  Faq,
  HowItWorks,
  Included,
  Note,
  OfferHero,
  OfferJsonLd,
  OfferLinks,
  OfferShell,
  Pilot,
  PriceBlock,
  RequestCall,
  TryIt,
  offerJsonLd,
} from '../offers/OfferShell'
import { SITE_URL } from '../site'

const PATH = '/front-desk'
const TITLE = 'Front Desk for plumbers | DANZUS'
const DESCRIPTION =
  "Front Desk texts a missed caller back in your shop's voice, asks what broke, and alerts you. For plumbers in Folsom, Sacramento, Roseville, El Dorado Hills, and nearby. Try it free for 14 days. No card needed."

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    'Front Desk for plumbers',
    'missed call text back plumber',
    'plumber missed calls Folsom',
    'plumber Sacramento',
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
    question: 'What if texts are delayed while carrier registration finishes?',
    answer:
      'US carriers have to approve business texting before we can text your customers. That registration is done in your business name. It often takes a few days, and sometimes up to two weeks. We will not text the public until it is approved. Your 14-day pilot starts when those texts can go out, so a delay does not eat your trial. If a message is held up after you are live, we tell you and keep ringing your phone first, so a caller can still leave a voicemail or wait for you.',
  },
  {
    question: 'Do I have to change the number on my truck or my Google listing?',
    answer:
      'No. You keep the number you already use. We set your line to forward when you do not pick up. The first text names your shop, so the caller knows who it is from.',
  },
  {
    question: 'Will customers know this is an assistant?',
    answer:
      'The text comes from your shop, in wording you approved. It is a text, not a person pretending to be you on a voice call. If someone wants you, it is handed to you.',
  },
  {
    question: 'What if it says something wrong?',
    answer:
      'Nothing goes to customers until you sign off on the wording. A person reviews anything risky. Each month we read what was sent and fix what sounds off. If a customer is upset or unsure, you follow up.',
  },
  {
    question: 'What happens at the end of the 14 days?',
    answer:
      'Dan will show you what came in and ask if you want to keep it. It stays off the paid plan unless you say yes in writing. If you say no, we turn it off and help you drop the forwarding.',
  },
  {
    question: 'Do I need new software?',
    answer: 'No. It works with the phone you already have. You do not need a new app.',
  },
  {
    question: 'Is this only for plumbers?',
    answer:
      'This page is for plumbers first. The same setup can work for other trades later. If you are not a plumber and want to talk, request a call back anyway.',
  },
  {
    question: 'What does it cost after the pilot?',
    answer:
      '$99 a month, no setup fee, month to month. That is the founding client price. If you start at $99, that price stays for as long as you keep the plan without a break. After 3 to 5 happy founding clients, new shops pay $149 a month. Founding clients who start at $99 keep $99. Cancel any time.',
  },
] as const

export default function FrontDeskPage() {
  return (
    <OfferShell>
      <OfferJsonLd
        data={offerJsonLd({
          path: PATH,
          name: TITLE,
          description: DESCRIPTION,
          faqs: FAQS,
          areaServed: 'Folsom, Sacramento, Roseville, El Dorado Hills, and nearby',
        })}
      />
      <OfferHero
        kicker="Front Desk for plumbers"
        title="You were under a sink. The lead texted the next guy."
        lede="Front Desk texts that caller back in your shop's voice, asks what broke, and alerts you. For plumbers in Folsom, Sacramento, Roseville, El Dorado Hills, and nearby. Try it free for 14 days. No card needed."
      />
      <TryIt />
      <HowItWorks
        steps={[
          'A customer calls your number. Your phone rings first, same as today.',
          'If you miss it, they get a text from your shop within about a minute. It uses wording you approved, and it asks what they need.',
          'You get an alert. You call back when you can. If they need a person right away, it is handed to you.',
        ]}
      />
      <Included
        items={[
          "A text back on every missed call, in your shop's voice",
          'You keep your current business number. We set forwarding so missed calls reach Front Desk.',
          'A few questions you approve, such as what broke, where they are, and when they need you',
          'An alert to your phone when a lead comes in',
          'Emergencies and upset callers handed straight to you',
          'STOP, HELP, and START honored on every thread',
          'Texting registration in your business name, handled for you',
          'You read and approve the wording before any customer gets a text',
          'No new software to learn, and no setup fee',
        ]}
      />
      <Note id="limits" title="What this does not do">
        <p>Front Desk does not pick up the live call and talk for you. Your phone still rings first.</p>
        <p>
          It does not book a time on a calendar. You get the missed-call text, and an alert on your phone. You call
          back when you can.
        </p>
        <p>It is not a website or a search plan. Those are still available if you want them later.</p>
      </Note>
      <Pilot />
      <PriceBlock />
      <Faq items={FAQS} />
      <AlsoAvailable />
      <RequestCall page={`${SITE_URL}${PATH}`} section="front-desk" />
      <OfferLinks />
    </OfferShell>
  )
}
