import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ContactForm } from './ContactForm'
import { MobileNav } from './MobileNav'
import { PrimaryNav } from './PrimaryNav'
import { SiteBrand } from './SiteBrand'
import { SiteFooter } from './SiteFooter'
import { SiteHeader } from './SiteHeader'
import { BRAND_NAME, SAMPLE_MOBILE, SITE_URL } from './site'
import { ABOUT_HREF } from '@/lib/entity'
import { HERO_COPY, SIGNUP_HASH } from '@/lib/hero-copy'
import { FAQS, HOME_DESCRIPTION, HOME_TITLE, siteJsonLd } from '@/lib/site-schema'
import styles from './au.module.css'

export const metadata: Metadata = {
  title: { absolute: HOME_TITLE },
  description: HOME_DESCRIPTION,
  keywords: [
    'DANZUS Back Office',
    'tradie admin support Brisbane',
    'tradie back office Brisbane',
    'missed call text back Brisbane',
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

function PhoneShell({
  children,
  time = '4:42 PM',
  battery = '74%',
}: {
  children: ReactNode
  time?: string
  battery?: string
}) {
  return (
    <div className={styles.phone} aria-hidden="true">
      <div className={styles.phoneBar}>
        <span>{time}</span>
        <span>5G · {battery}</span>
      </div>
      <div className={styles.phoneHead}>
        <div className={styles.phoneBrand}>DANZUS BACK OFFICE</div>
      </div>
      {children}
    </div>
  )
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
            <p className={styles.smallLine}>Done-for-you back office for Brisbane and SEQ tradies</p>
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
              <a className={styles.ghost} href="#workflows">
                {HERO_COPY.secondaryCta}
              </a>
            </div>
            <p className={styles.smallLine}>{HERO_COPY.smallLine}</p>
          </div>
          <figure className={styles.heroPhoto}>
            <Image
              src="/trade/steel-frame.jpg"
              alt="Builder checking plans beside his ute on a South East Queensland steel-frame slab"
              width={900}
              height={1125}
              priority
              sizes="(max-width: 859px) 100vw, 520px"
            />
            <figcaption>Builder checking plans beside his ute on a South East Queensland steel-frame slab.</figcaption>
          </figure>
        </section>

        <section className={`${styles.shell} ${styles.section}`} id="workflows" aria-labelledby="workflows-title">
          <p className={styles.label}>What you get</p>
          <h2 id="workflows-title">The jobs that usually wait until knock-off.</h2>
          <div className={styles.workflows}>
            <article className={styles.card}>
              <div>
                <h3>
                  <Link href="/missed-call-text-back">Missed call text back</Link>
                </h3>
                <p>
                  You miss a call on site. A short text goes back straight away, asks for the suburb and the job, and
                  leaves the rest with you.
                </p>
              </div>
              <PhoneShell time="2:16 PM" battery="91%">
                <p className={styles.bubbleThem}>
                  Sorry I missed you. This is Reid Frame Co. What suburb is the job in, and what do you need looked at?
                </p>
                <p className={styles.bubbleMe}>Paddington. Looking at a new rear deck, about 24 square metres, with a roof over it.</p>
                <p className={styles.bubbleThem}>Got it. I&apos;ll text a time once I&apos;m off the tools.</p>
              </PhoneShell>
            </article>

            <article className={styles.card}>
              <div>
                <h3>
                  <Link href="/quote-and-invoice-chasing">Quotes and invoice chasing</Link>
                </h3>
                <p>Leave a 20-second voice note from the ute. It comes back as an itemised quote draft with 10% GST.</p>
              </div>
              <PhoneShell time="4:42 PM" battery="74%">
                <div className={styles.quoteCard}>
                  <p className={styles.quoteMeta}>Quote draft Q-1042</p>
                  <h4>Rear Deck and Roof Frame</h4>
                  <p className={styles.quoteSuburb}>Paddington QLD 4064 · Sam and Claire Walsh</p>
                  <div className={styles.quoteRow}>
                    <span>Merbau deck and sub-frame (24m²)</span>
                    <span>Itemised</span>
                  </div>
                  <div className={styles.quoteRow}>
                    <span>Colorbond skillion roof and flashing</span>
                    <span>Itemised</span>
                  </div>
                  <div className={styles.quoteRow}>
                    <span>Site prep, fixings and waste removal</span>
                    <span>Itemised</span>
                  </div>
                  <div className={styles.quoteActions}>
                    <span className={styles.approve}>Check and send</span>
                    <span className={styles.edit}>Edit</span>
                  </div>
                  <p className={styles.sync}>Xero and ServiceM8 synced · Voice note 0:24</p>
                </div>
              </PhoneShell>
            </article>

            <article className={styles.card}>
              <div>
                <h3>
                  <Link href="/quote-and-invoice-chasing">Quote follow-ups and invoice reminders</Link>
                </h3>
                <p>Day 4 quote check-ins stay polite. Day 7 and Day 14 overdue invoice reminders are drafted in plain English.</p>
              </div>
              <PhoneShell time="8:05 AM" battery="62%">
                <div className={styles.nudgeList}>
                  <p className={styles.nudge}>
                    <small>Day 4 · Quote Q-1042 · Paddington</small>
                    Just checking you got the deck and roof quote. Happy to walk through it after 5 if that suits.
                  </p>
                  <p className={styles.nudge}>
                    <small>Day 7 · Invoice INV-221 · Chermside</small>
                    Friendly reminder that INV-221 is now 7 days overdue.
                  </p>
                  <p className={styles.nudge}>
                    <small>Day 14 · Invoice INV-221 · Chermside</small>
                    Second reminder for INV-221. Reply if you need the invoice sent through again.
                  </p>
                </div>
              </PhoneShell>
            </article>

            <article className={styles.card}>
              <div>
                <h3>
                  <Link href="/quote-and-invoice-chasing">Extras in writing</Link>
                </h3>
                <p>
                  Log the on-site extra and get a written variation draft with the details, price change and date, ready
                  for you to send and keep on file.
                </p>
              </div>
              <PhoneShell time="11:28 AM" battery="48%">
                <div className={styles.variation}>
                  <p className={styles.variationItem}>
                    <small>North Lakes · two extra downpipes</small>
                    Variation draft V-18: add two extra downpipes on the west wall. Includes the date, the price change
                    and when it is paid. Ready for you to send and keep on file.
                  </p>
                  <p className={styles.variationItem}>
                    <small>Check your contract</small>
                    Check your contract and QBCC requirements for variations.
                  </p>
                </div>
              </PhoneShell>
            </article>
          </div>
          <ul className={styles.extraOffers}>
            <li>
              <strong>
                <Link href="/tradie-websites">Website with a Smart Job Intake form.</Link>
              </strong>{' '}
              Job details and photos up front.
            </li>
            <li>
              <strong>
                <Link href="/tradie-websites">Google and AI search fixes.</Link>
              </strong>{' '}
              So locals can find you when they search.
            </li>
            <li>
              <strong>
                <Link href="/tradie-software-audit">Software Bill Audit.</Link>
              </strong>{' '}
              Trims overlapping trade software subscriptions.
            </li>
          </ul>
          <p className={styles.sampleNote}>
            Sample jobs are fictional. Demo texts use the ACMA sample mobile {SAMPLE_MOBILE}.
          </p>
        </section>

        {/* About Dan sits here, after the workflows. */}
        <section className={`${styles.shell} ${styles.section}`} id="about" aria-labelledby="about-title">
          <p className={styles.label}>About</p>
          <h2 id="about-title">Dan runs the back office with you.</h2>
          <p className={styles.line}>
            DANZUS Back Office is run by Dan Johnson in Brisbane. The short version is here for now.{' '}
            <a href={ABOUT_HREF}>About Dan</a>.
          </p>
        </section>

        <section className={`${styles.shell} ${styles.section}`} id="tradies" aria-labelledby="tradies-title">
          <p className={styles.label}>Who it&apos;s for</p>
          <h2 id="tradies-title">Built for the trades that still do admin after knock-off.</h2>
          <ul className={styles.extraOffers}>
            <li>
              <Link href="/tradies#builders">Builders and chippies</Link>: quotes that eat the night, and extras agreed on
              site.
            </li>
            <li>
              <Link href="/tradies#electricians">Sparkies</Link>: calls missed up a ladder or in a roof.
            </li>
            <li>
              <Link href="/tradies#plumbers">Plumbers</Link>: urgent calls that go to whoever answers first.
            </li>
            <li>
              <Link href="/tradies#concreters">Concreters</Link>: weather, site photos, and quote requests that need the
              details up front.
            </li>
          </ul>
        </section>

        <section className={`${styles.shell} ${styles.section}`} id="guarantee" aria-labelledby="guarantee-title">
          <div className={styles.guarantee}>
            <p className={styles.label}>You&apos;re in control</p>
            <h2 id="guarantee-title">You approve before anything goes out.</h2>
            <p className={styles.line}>
              When you miss a call on site, a short text goes back so the job doesn&apos;t go cold. Quotes, follow-ups,
              invoice reminders and variation drafts wait until you check them.
            </p>
          </div>
        </section>

        <section className={`${styles.shell} ${styles.section}`} id="areas" aria-labelledby="areas-title">
          <p className={styles.label}>Areas</p>
          <h2 id="areas-title">Brisbane and South East Queensland.</h2>
          <p className={styles.line}>
            Brisbane, Logan, Ipswich, Moreton Bay, Redland, Gold Coast and Sunshine Coast.{' '}
            <Link href="/brisbane-seq">See the service area</Link>.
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
            <p className={styles.label}>Free missed-call check</p>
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
