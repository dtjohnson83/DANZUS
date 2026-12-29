import type { ReactNode } from 'react'
import Link from 'next/link'
import { ContactForm } from '../ContactForm'
import { MobileNav } from '../MobileNav'
import { PrimaryNav } from '../PrimaryNav'
import { SiteFooter } from '../SiteFooter'
import { SiteHeader } from '../SiteHeader'
import { SmsDisclosure } from '../SmsDisclosure'
import { archivo, plexSans } from '../fonts'
import home from '../home.module.css'
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_SMS,
  CONTACT_PHONE_TEL,
  SITE_URL,
} from '../site'
import { ALSO_AVAILABLE, DEMO_TRY, FRONT_DESK_PRICE, PILOT_STEPS } from '@/lib/front-desk/terms'
import styles from './offer.module.css'

const mailto = `mailto:${CONTACT_EMAIL}`

export function OfferShell({ children }: { children: ReactNode }) {
  return (
    <div className={`${home.page} ${styles.page} danzus-page ${archivo.variable} ${plexSans.variable}`}>
      <a className={home.skip} href="#content">
        Skip to content
      </a>
      <SiteHeader solid>
        <div className={home.shell}>
          <div className={`${home.headerInner} ${styles.headerRow}`}>
            <Link className={home.brand} href="/" aria-label="DANZUS home">
              <img src="/danzus-mark.svg" alt="" width={28} height={28} />
              DANZUS
            </Link>
            <PrimaryNav home="/" />
            <a
              className={`${home.call} ${styles.navCall}`}
              href={CONTACT_PHONE_TEL}
              data-track="call_click"
              data-track-location="nav"
              data-track-label={`Call ${CONTACT_PHONE_DISPLAY}`}
              data-track-section="nav"
            >
              Call <span className={styles.callNumber}>{CONTACT_PHONE_DISPLAY}</span>
            </a>
            <MobileNav home="/" />
          </div>
        </div>
      </SiteHeader>
      <main id="content" className={styles.main}>
        {children}
      </main>
      <SiteFooter />
    </div>
  )
}

export function OfferHero({
  kicker,
  title,
  lede,
  primaryHref = '#request',
  primaryLabel = 'Request a call back',
}: {
  kicker: string
  title: string
  lede: string
  primaryHref?: string
  primaryLabel?: string
}) {
  return (
    <header className={styles.hero}>
      <p className={styles.kicker}>{kicker}</p>
      <h1>{title}</h1>
      <p className={styles.lede}>{lede}</p>
      <p className={styles.contacts}>
        <a href={primaryHref} data-track="cta_click" data-track-label={primaryLabel} data-track-section="offer">
          {primaryLabel}
        </a>
        <a className={styles.phone} href={CONTACT_PHONE_TEL} data-track="call_click" data-track-location="hero" data-track-section="offer">
          Call {CONTACT_PHONE_DISPLAY}
        </a>
      </p>
    </header>
  )
}

export function OfferJsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  )
}

export function TryIt() {
  return (
    <section className={styles.block} id="try" aria-labelledby="try-title">
      <h2 id="try-title">Try it first</h2>
      <p>
        Want to see it before you talk? Call{' '}
        <a className={styles.phone} href={CONTACT_PHONE_TEL} data-track="call_click" data-track-location="try" data-track-section="offer">
          {CONTACT_PHONE_DISPLAY}
        </a>{' '}
        and hang up before anyone answers. You will get a text back. Voicemail does not send the text.
      </p>
    </section>
  )
}

export function Note({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section className={styles.block} id={id} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`}>{title}</h2>
      {children}
    </section>
  )
}

export function HowItWorks({ steps }: { steps: readonly string[] }) {
  return (
    <section className={styles.block} id="how" aria-labelledby="how-title">
      <h2 id="how-title">How it works</h2>
      <ol className={`${styles.list} ${styles.steps}`}>
        {steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
    </section>
  )
}

export function Included({ items }: { items: readonly string[] }) {
  return (
    <section className={styles.block} id="included" aria-labelledby="included-title">
      <h2 id="included-title">What&apos;s included</h2>
      <ul className={styles.list}>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  )
}

export function Pilot() {
  return (
    <section className={styles.block} id="pilot" aria-labelledby="pilot-title">
      <h2 id="pilot-title">What the pilot looks like</h2>
      <p>The pilot is free for 14 days. You do not need to give a card to start.</p>
      <p>Here is the path:</p>
      <ol className={`${styles.list} ${styles.steps}`}>
        {PILOT_STEPS.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
    </section>
  )
}

export function PriceBlock() {
  return (
    <section className={styles.block} id="price" aria-labelledby="price-title">
      <h2 id="price-title">Price</h2>
      <p>{FRONT_DESK_PRICE}</p>
      <p>
        Cancel online at <Link href="/cancel">danzus.co/cancel</Link>, by email at{' '}
        <a href={mailto}>{CONTACT_EMAIL}</a>, or by phone at{' '}
        <a className={styles.phone} href={CONTACT_PHONE_TEL}>
          {CONTACT_PHONE_DISPLAY}
        </a>
        .
      </p>
    </section>
  )
}

export function AlsoAvailable() {
  return (
    <section className={styles.block} id="also" aria-labelledby="also-title">
      <h2 id="also-title">Also available</h2>
      <p>{ALSO_AVAILABLE}</p>
    </section>
  )
}

export function RequestCall({ page, section }: { page: string; section: string }) {
  return (
    <section className={`${styles.block} ${styles.request}`} id="request" aria-labelledby="request-title">
      <h2 id="request-title">Request a call back</h2>
      <ContactForm defaultWorkflow="Missed-call text-back" section={section} page={page} />
      <p className={styles.fine}>
        Or{' '}
        <a className={styles.phone} href={CONTACT_PHONE_TEL} data-track="call_click" data-track-location="request" data-track-section={section}>
          call
        </a>{' '}
        or{' '}
        <a className={styles.phone} href={CONTACT_PHONE_SMS} data-track="text_click" data-track-location="request" data-track-section={section}>
          text
        </a>{' '}
        <span className={styles.phone}>{CONTACT_PHONE_DISPLAY}</span>, or email <a href={mailto}>{CONTACT_EMAIL}</a>.{' '}
        {DEMO_TRY}
      </p>
      <SmsDisclosure />
    </section>
  )
}

export function Faq({ items }: { items: readonly { question: string; answer: string }[] }) {
  return (
    <section className={styles.block} id="faq" aria-labelledby="faq-title">
      <h2 id="faq-title">Questions</h2>
      {items.map((item) => (
        <article key={item.question}>
          <h3 className={styles.question}>{item.question}</h3>
          <p>{item.answer}</p>
        </article>
      ))}
    </section>
  )
}

export function offerJsonLd(input: {
  path: string
  name: string
  description: string
  faqs: readonly { question: string; answer: string }[]
  areaServed: string
}) {
  const url = `${SITE_URL}${input.path}`
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: input.name,
        description: input.description,
        isPartOf: `${SITE_URL}/`,
        inLanguage: 'en-US',
      },
      {
        '@type': 'Service',
        name: 'Front Desk missed-call text-back',
        serviceType: 'Missed-call text-back',
        description: input.description,
        provider: { '@type': 'Organization', name: 'DANZUS Holdings LLC', url: SITE_URL },
        areaServed: input.areaServed,
        url,
        offers: {
          '@type': 'Offer',
          priceCurrency: 'USD',
          price: '99',
          unitText: 'MONTH',
          description: FRONT_DESK_PRICE,
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        url: `${url}#faq`,
        mainEntity: input.faqs.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: { '@type': 'Answer', text: item.answer },
        })),
      },
    ],
  }
}

export function OfferLinks() {
  return (
    <p className={styles.fine}>
      <Link href="/front-desk">Front Desk for plumbers</Link>
      {' · '}
      <Link href="/ai-receptionist">AI receptionist</Link>
      {' · '}
      <Link href="/hvac-answering-service">HVAC answering service</Link>
      {' · '}
      <Link href="/plumber-answering-service">Plumber answering service</Link>
    </p>
  )
}

export function SearchOfferLinks() {
  return (
    <p className={styles.fine}>
      <Link href="/ai-visibility-audit">Free AI visibility audit</Link>
      {' · '}
      <Link href="/are-you-in-chatgpt">Are you in ChatGPT report</Link>
      {' · '}
      <Link href="/google-business-profile-tune-up">Google Business Profile tune-up</Link>
      {' · '}
      <Link href="/ai-search">AI search</Link>
    </p>
  )
}
