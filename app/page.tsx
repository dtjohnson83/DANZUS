import type { Metadata } from 'next'
import Link from 'next/link'
import { AboutPeople } from './AboutPeople'
import { ContactForm } from './ContactForm'
import { CrtMonitor } from './CrtMonitor'
import { InvoiceDraft } from './InvoiceDraft'
import { MobileNav } from './MobileNav'
import { PrimaryNav } from './PrimaryNav'
import { SiteBrand } from './SiteBrand'
import { SiteFooter } from './SiteFooter'
import { SiteHeader } from './SiteHeader'
import { BRAND_NAME, SITE_URL } from './site'
import { HERO_COPY, SIGNUP_HASH } from '@/lib/hero-copy'
import { HOME_DESCRIPTION, HOME_TITLE, siteJsonLd } from '@/lib/site-schema'
import styles from './au.module.css'

export const metadata: Metadata = {
  title: { absolute: HOME_TITLE },
  description: HOME_DESCRIPTION,
  keywords: [
    'DANZUS Back Office',
    'tradie admin support Brisbane',
    'overdue invoice follow-up Brisbane',
    'tradie back office Brisbane',
    'South East Queensland builders',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_AU',
    url: SITE_URL,
    siteName: BRAND_NAME,
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [{ url: '/og-home.png', width: 1200, height: 630, alt: 'DANZUS Back Office for Brisbane tradies' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: ['/og-home.png'],
  },
}

const HOME_FAQS = [
  { question: 'Do you send reminders without me?', answer: 'No. Every follow-up waits for you.' },
  { question: 'Does this guarantee I get paid?', answer: 'No. Payment still depends on the customer.' },
  { question: 'Do I need new software?', answer: 'No. It works alongside the tools you already use.' },
  { question: 'How do I start?', answer: 'Leave your name, trade, suburb and mobile.' },
  {
    question: 'What does it cost?',
    answer:
      'Setup once, then one flat monthly fee. No lock-in. Not happy in the first 60 days? Tell us and your next month is free. We work out the numbers with you on the free check.',
  },
] as const

const OFFERS = [
  { href: '/quote-and-invoice-chasing', title: 'Chasing overdue invoices', line: 'Polite reminders in your words.' },
  { href: '/quote-and-invoice-chasing#variations', title: 'Written variations', line: 'Extras drafted, ready to sign.' },
  { href: '/missed-call-text-back', title: 'Missed-call text-back', line: "A quick text when you can't answer." },
  { href: '/tradie-websites', title: 'Tradie websites', line: 'Simple sites that get calls.' },
  { href: '/tradie-software-audit', title: 'Software audit', line: 'Check what you pay for.' },
] as const

export default function Home() {
  const jsonLd = siteJsonLd()

  return (
    <div className={`au-home ${styles.page}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
        }}
      />
      <a className={styles.skip} href="#content">
        Skip to content
      </a>
      <SiteHeader>
        <div className={styles.shell}>
          <div className={styles.headerInner}>
            <SiteBrand />
            <PrimaryNav />
            <MobileNav />
            <a
              className={styles.headerCta}
              href={SIGNUP_HASH}
              data-track="cta_click"
              data-track-label={HERO_COPY.primaryCta}
              data-track-section="nav"
            >
              {HERO_COPY.primaryCta}
            </a>
          </div>
        </div>
      </SiteHeader>

      <main id="content">
        <section className={`${styles.shell} ${styles.hero}`} aria-labelledby="hero-title">
          <div>
            <p className={styles.kicker}>{HERO_COPY.eyebrow}</p>
            <h1 id="hero-title">{HERO_COPY.headline}</h1>
            <p className={styles.lead}>{HERO_COPY.subhead}</p>
            <div className={styles.heroActions}>
              <a
                className={styles.primary}
                href={SIGNUP_HASH}
                data-track="cta_click"
                data-track-label={HERO_COPY.primaryCta}
                data-track-section="hero"
              >
                {HERO_COPY.primaryCta}
              </a>
              <a className={styles.ghost} href="#steps">
                {HERO_COPY.secondaryCta}
              </a>
            </div>
          </div>
          <CrtMonitor />
        </section>

        <section className={`${styles.below} ${styles.section} ${styles.visualSection}`} id="sample-follow-up" aria-labelledby="sample-title">
          <div>
            <h2 id="sample-title">A sample reminder.</h2>
            <p className={styles.line}>A sample draft for a fictional customer.</p>
          </div>
          <InvoiceDraft />
        </section>

        <section className={`${styles.below} ${styles.section}`} id="steps" aria-labelledby="steps-title">
          <h2 id="steps-title">Three steps, start to paid.</h2>
          <ol className={styles.stepRow}>
            <li>
              <strong>Job done, invoice sent</strong>
              <span>Customer has the invoice.</span>
            </li>
            <li>
              <strong>Extras drafted in writing</strong>
              <span>A written variation, ready to send.</span>
            </li>
            <li>
              <strong>You check it, it goes</strong>
              <span>One tap when it looks right.</span>
            </li>
          </ol>
        </section>

        <section className={`${styles.below} ${styles.proof}`} aria-label="Industry survey">
          <p>
            In a{' '}
            <a
              href="https://www.servicetitan.com/guides/australian-state-of-the-trades-report-2026"
              target="_blank"
              rel="noopener noreferrer"
            >
              2026 ServiceTitan survey
            </a>{' '}
            of 1,000+ Aussie tradies, 57% named billing and getting paid their top pain.
          </p>
        </section>

        <section className={`${styles.below} ${styles.section}`} id="offers" aria-labelledby="offers-title">
          <h2 id="offers-title">What we do.</h2>
          <ul className={styles.offerGrid}>
            {OFFERS.map((offer) => (
              <li key={offer.href}>
                <Link className={styles.offerCard} href={offer.href}>
                  <strong>{offer.title}</strong>
                  <span>{offer.line}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className={styles.smallLine}>
            No lock-in. Not happy in the first 60 days? Tell us and your next month is free.
          </p>
        </section>

        <AboutPeople />

        <section className={`${styles.below} ${styles.section} ${styles.faqSection}`} id="faq" aria-labelledby="faq-title">
          <h2 id="faq-title">Before the free check.</h2>
          <div className={styles.faqList}>
            {HOME_FAQS.map((item) => (
              <details key={item.question} className={styles.faqItem}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className={`${styles.below} ${styles.section}`} id="demo" aria-labelledby="demo-title">
          <span id="free-check" />
          <div className={styles.demo}>
            <h2 id="demo-title">Tell us the trade and the suburb.</h2>
            <p className={styles.line}>
              Prefer email? Send a note to <a href="mailto:dan@danzus.co">dan@danzus.co</a>.
            </p>
            <ContactForm section="demo" />
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
