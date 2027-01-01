import type { Metadata } from 'next'
import { AboutPeople } from './AboutPeople'
import { ContactForm } from './ContactForm'
import { InvoiceDraft } from './InvoiceDraft'
import { MobileNav } from './MobileNav'
import { PrimaryNav } from './PrimaryNav'
import { SiteBrand } from './SiteBrand'
import { SiteFooter } from './SiteFooter'
import { SiteHeader } from './SiteHeader'
import { SpecCursor } from './SpecCursor'
import { BRAND_NAME, CONTACT_EMAIL, SITE_URL } from './site'
import { HERO_COPY, SIGNUP_HASH } from '@/lib/hero-copy'
import { FAQS, HOME_DESCRIPTION, HOME_TITLE, siteJsonLd } from '@/lib/site-schema'
import styles from './au.module.css'

export const metadata: Metadata = {
  title: { absolute: HOME_TITLE },
  description: HOME_DESCRIPTION,
  keywords: [
    'DANZUS Back Office',
    'tradie back office Brisbane',
    'overdue invoice follow-up Brisbane',
    'South East Queensland tradies',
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

const PILLARS = [
  { title: 'Get paid', line: 'Polite follow-ups on overdue invoices, lined up in your own words.' },
  { title: 'Knock off on time', line: 'After-hours admin handled so evenings and Fridays stay yours.' },
  {
    title: 'No job left hanging',
    line: 'Quote follow-ups queued automatically, like polite check-ins on day 2 and day 5.',
  },
] as const

const STEPS = [
  {
    title: 'Set up around your existing tools.',
    line: 'Works with Xero, MYOB, and QuickBooks. We never replace your accounting or compliance tools.',
  },
  {
    title: 'You check every message.',
    line: 'Follow-ups are drafted for your review, and nothing goes out without your OK.',
  },
  {
    title: 'Looked after every month.',
    line: 'We keep it running and send a short monthly report: money chased, time saved, and jobs followed up.',
  },
] as const

const WHY = [
  'Setup fitted to your business and how you talk.',
  'Ongoing upkeep so you never think about it.',
  'A real person to email when you need a tweak: dan@danzus.co.',
  'Proof every month in a clear, short report.',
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
              data-track-label={HERO_COPY.headerCta}
              data-track-section="nav"
            >
              {HERO_COPY.headerCta}
            </a>
          </div>
        </div>
      </SiteHeader>

      <main id="content">
        <section className={`${styles.shell} ${styles.hero}`} aria-labelledby="hero-title">
          <div className={styles.heroCopy}>
            <p className={styles.heroKicker}>
              {HERO_COPY.eyebrow}
              <SpecCursor />
            </p>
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
            </div>
            <p className={styles.smallLine}>{HERO_COPY.microCopy}</p>
          </div>
          <InvoiceDraft />
        </section>

        <section className={`${styles.shell} ${styles.section}`} id="pillars" aria-labelledby="pillars-title">
          <h2 id="pillars-title">The back office, done for you.</h2>
          <ul className={styles.pillarGrid}>
            {PILLARS.map((pillar) => (
              <li key={pillar.title} className={styles.pillarCard}>
                <strong>{pillar.title}</strong>
                <span>{pillar.line}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className={`${styles.shell} ${styles.section} ${styles.howSection}`} id="how-it-works" aria-labelledby="steps-title">
          <div>
            <h2 id="steps-title">How it works.</h2>
            <ol className={styles.stepRow}>
              {STEPS.map((step, index) => (
                <li key={step.title}>
                  <span className={styles.stepNum}>{index + 1}</span>
                  <strong>{step.title}</strong>
                  <span>{step.line}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={`${styles.shell} ${styles.section}`} id="why" aria-labelledby="why-title">
          <h2 id="why-title">Same reason you pay a bookkeeper.</h2>
          <ul className={styles.whyList}>
            {WHY.map((item) => {
              const [before, after] = item.split(CONTACT_EMAIL)
              return (
                <li key={item}>
                  {after === undefined ? (
                    item
                  ) : (
                    <>
                      {before}
                      <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
                      {after}
                    </>
                  )}
                </li>
              )
            })}
          </ul>
        </section>

        <section className={`${styles.shell} ${styles.section}`} id="pricing" aria-labelledby="pricing-title">
          <h2 id="pricing-title">Pricing.</h2>
          <table className={styles.specTable}>
            <caption className={styles.specCaption}>DANZUS Back Office · AUD</caption>
            <tbody>
              <tr>
                <th scope="row">One-off setup</th>
                <td>A$1,500 to A$2,500 (paid 50/50)</td>
              </tr>
              <tr>
                <th scope="row">Monthly care</th>
                <td>A$500 to A$750 a month (one flat fee)</td>
              </tr>
            </tbody>
          </table>
          <ul className={styles.priceNotes}>
            <li>No lock-in. Cancel any time.</li>
            <li>Own tools. You pay your own tool subscriptions separately.</li>
            <li>Our promise: Not happy in the first 60 days? Tell us and your next month is free.</li>
          </ul>
        </section>

        <AboutPeople />

        <section className={`${styles.shell} ${styles.section} ${styles.faqSection}`} id="faq" aria-labelledby="faq-title">
          <h2 id="faq-title">Before the free check.</h2>
          <div className={styles.faqList}>
            {FAQS.map((item) => (
              <details key={item.question} className={styles.faqItem}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className={`${styles.shell} ${styles.section}`} id="demo" aria-labelledby="demo-title">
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
