import type { Metadata } from 'next'
import Link from 'next/link'
import { ContactForm } from './ContactForm'
import { CrtMonitor } from './CrtMonitor'
import { MobileNav } from './MobileNav'
import { PrimaryNav } from './PrimaryNav'
import { SiteBrand } from './SiteBrand'
import { SiteFooter } from './SiteFooter'
import { SiteHeader } from './SiteHeader'
import { BRAND_NAME, SAMPLE_MOBILE, SITE_URL } from './site'
import { HERO_COPY, SIGNUP_HASH } from '@/lib/hero-copy'
import { FAQS, HOME_DESCRIPTION, HOME_TITLE, siteJsonLd } from '@/lib/site-schema'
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
            <p className={styles.smallLine}>{HERO_COPY.smallLine}</p>
          </div>
          <CrtMonitor />
        </section>

        <section className={`${styles.shell} ${styles.section}`} id="steps" aria-labelledby="steps-title">
          <p className={styles.label}>From finished job to paid</p>
          <h2 id="steps-title">
            Three steps. You OK every <span className={styles.keepTogether}>follow-up</span>.
          </h2>
          <ol className={styles.steps}>
            <li>
              <strong>Job done.</strong> The work is finished and the customer has the invoice details.
            </li>
            <li>
              <strong>Invoice and written variation.</strong> The invoice goes out, and any on-site extra is drafted in
              writing with the details, price change and date, ready for you to send and keep on file.
            </li>
            <li>
              <strong>Polite follow-ups you OK.</strong> If the invoice is overdue, we line up a short reminder in your
              words. Nothing goes out without your OK.
            </li>
          </ol>
          <p className={styles.sampleNote}>Check your contract and QBCC requirements for variations.</p>
        </section>

        <section className={`${styles.shell} ${styles.section}`} id="sample-follow-up" aria-labelledby="sample-title">
          <p className={styles.label}>Sample follow-up</p>
          <h2 id="sample-title">A polite overdue invoice text.</h2>
          <div className={styles.phone} aria-hidden="true">
            <div className={styles.phoneBar}>
              <span>8:05 AM</span>
              <span>5G · 62%</span>
            </div>
            <div className={styles.phoneHead}>
              <div className={styles.phoneBrand}>DANZUS BACK OFFICE</div>
            </div>
            <p className={styles.nudge}>
              <small>Day 7 · Invoice INV-221</small>
              Friendly reminder that INV-221 is now 7 days overdue. Reply if you need the invoice sent through again.
            </p>
          </div>
          <p className={styles.sampleNote}>
            Sample jobs are fictional. Demo texts use the ACMA sample mobile {SAMPLE_MOBILE}.
          </p>
        </section>

        <section className={`${styles.shell} ${styles.section}`} id="pillars" aria-labelledby="pillars-title">
          <p className={styles.label}>Also on the tools</p>
          <h2 id="pillars-title">Two more jobs that usually wait until knock-off.</h2>
          <div className={styles.workflows}>
            <article className={styles.card}>
              <h3>Knock off on time</h3>
              <p>A quote drafted from a voice note before you leave site, ready for you to check and send.</p>
            </article>
            <article className={styles.card}>
              <h3>No job left hanging</h3>
              <p>
                Quote follow-ups, missed-call text-back, and an intake form so the next job does not sit unanswered. You
                still OK what goes out.
              </p>
            </article>
          </div>
        </section>

        <section className={`${styles.shell} ${styles.section}`} id="setup" aria-labelledby="setup-title">
          <p className={styles.label}>Setup</p>
          <h2 id="setup-title">How setup works.</h2>
          <p className={styles.line}>
            One walkthrough of how you invoice and follow up today, using Xero, ServiceM8, Tradify, email and SMS. You
            keep the tools you already use.
          </p>
        </section>

        {/* About Dan sits here, after setup. */}
        <section className={`${styles.shell} ${styles.section}`} id="about" aria-labelledby="about-title">
          <p className={styles.label}>About</p>
          <h2 id="about-title">Dan runs the back office with you.</h2>
          <p className={styles.line}>
            DANZUS Back Office is run by Dan Johnson in Brisbane. The short version sits here for the About Dan section.
          </p>
        </section>

        <section className={`${styles.shell} ${styles.section}`} id="other-services" aria-labelledby="other-title">
          <p className={styles.label}>Other services</p>
          <h2 id="other-title">Website, search, and software.</h2>
          <p className={styles.line}>
            <Link href="/tradie-websites">Website and intake form</Link>, Google and AI search fixes, and a{' '}
            <Link href="/tradie-software-audit">software bill audit</Link>.
          </p>
        </section>

        <section className={`${styles.shell} ${styles.section}`} id="faq" aria-labelledby="faq-title">
          <p className={styles.label}>Questions</p>
          <h2 id="faq-title">Before the free check.</h2>
          <div className={styles.faq}>
            {FAQS.map((item) => (
              <article key={item.question}>
                <h3>{item.question}</h3>
                <p>{item.answer}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={`${styles.shell} ${styles.section}`} id="demo" aria-labelledby="demo-title">
          <span id="free-check" />
          <div className={styles.demo}>
            <p className={styles.label}>Free overdue invoice check</p>
            <h2 id="demo-title">Tell us the trade and the suburb.</h2>
            <p className={styles.line}>
              Leave your name, trade, suburb, and mobile. Prefer email? Send a note to{' '}
              <a href="mailto:dan@danzus.co">dan@danzus.co</a>.
            </p>
            <ContactForm section="demo" />
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
