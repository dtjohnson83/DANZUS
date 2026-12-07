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

const PATH = '/ai-receptionist'
const TITLE = 'AI receptionist for small service businesses | DANZUS'
const DESCRIPTION =
  'DANZUS is an AI receptionist in the words owners search for. Today it is missed-call text-back: a text in about a minute, a few questions, and an alert to the owner. It does not pick up the phone and talk. 14 days free. No card needed. Then $99 a month if you say yes in writing.'

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    'AI receptionist',
    'AI answering service',
    'missed calls',
    'AI receptionist for small business',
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
    question: 'Does this answer the phone?',
    answer:
      'No. Your phone still rings first. If you miss the call, the caller gets a text from your business, in wording you approved. It asks what they need and alerts you. It does not pick up the live call and talk.',
  },
  {
    question: 'Who is this for?',
    answer:
      'Service businesses in the United States that live on the phone: trades, shops, and appointment businesses. It is not limited to one city.',
  },
  {
    question: 'Will the text say it is an assistant?',
    answer:
      'No. The first text comes from your business, in wording you approved. It is a text, not a person pretending to be you on a voice call. If someone wants you, it is handed to you.',
  },
  {
    question: 'When do the 14 free days start?',
    answer:
      'When customer texts can actually go out, not on the day you sign up. Carrier registration is in your business name. It often takes a few days, and sometimes up to two weeks. If texts are not ready yet, the clock does not run.',
  },
  {
    question: 'What happens at the end of the 14 days?',
    answer:
      'Dan walks you through what came in. It does not become a paid plan unless you say yes in writing. Email is fine. If you say no, we turn it off.',
  },
  {
    question: 'What does it cost after the pilot?',
    answer:
      '$99 a month, no setup fee, month to month. That is the founding client price. If you start at $99, that price stays for as long as you keep the plan without a break. After 3 to 5 happy founding clients, new shops pay $149 a month. Founding clients who start at $99 keep $99.',
  },
] as const

export default function AiReceptionistPage() {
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
        kicker="AI receptionist"
        title="AI receptionist for the calls you miss."
        lede="Owners look up an AI receptionist. Here is what DANZUS does today. When a service business in the US misses a call, we text that caller back in about a minute, in wording you approved, ask what they need, and alert you. It does not pick up the phone and talk. Your phone still rings first. Try it free for 14 days. No card needed."
      />
      <TryIt />
      <HowItWorks
        steps={[
          'A customer calls your number. Your phone rings first, same as today.',
          'If you miss it, they get a text from your business within about a minute. It uses wording you approved, and it asks what they need.',
          'You get an alert. You call back when you can. If they need a person right away, it is handed to you.',
        ]}
      />
      <Included
        items={[
          "A text back on every missed call, in your business's own wording",
          'You keep your current number. We set forwarding so missed calls reach Front Desk.',
          'A few questions you approve before anything is sent',
          'An alert to your phone when a lead comes in',
          'Emergencies and upset callers handed straight to you',
          'STOP, HELP, and START honored on every thread',
          'Texting registration in your business name, handled for you',
          'No new software to learn, and no setup fee',
        ]}
      />
      <Note id="limits" title="What this does not do">
        <p>
          This is missed-call text-back. It is not a live voice receptionist. Front Desk does not pick up the call and
          talk for you.
        </p>
        <p>It does not book a time on a calendar. You get the missed-call text and an alert. You call back when you can.</p>
        <p>It is not a website or a search plan. Those are still available if you want them later.</p>
      </Note>
      <Pilot />
      <PriceBlock />
      <Faq items={FAQS} />
      <AlsoAvailable />
      <RequestCall page={`${SITE_URL}${PATH}`} section="ai-receptionist" />
      <OfferLinks />
    </OfferShell>
  )
}
