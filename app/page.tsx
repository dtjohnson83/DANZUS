import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { AboutPeople } from './AboutPeople'
import { ContactForm } from './ContactForm'
import { MobileNav } from './MobileNav'
import { PrimaryNav } from './PrimaryNav'
import { SiteFooter } from './SiteFooter'
import { SiteHeader } from './SiteHeader'
import { BRAND_MARK, BRAND_NAME, SAMPLE_MOBILE, SERVICE_AREA_LABEL, SITE_URL } from './site'
import { FAQS, HOME_DESCRIPTION, HOME_TITLE, siteJsonLd } from '@/lib/site-schema'
import styles from './au.module.css'

export const metadata: Metadata = {
  title: { absolute: HOME_TITLE },
  description: HOME_DESCRIPTION,
  keywords: [
    'DANZUS Back Office',
    'Brisbane tradie back office',
    'South East Queensland builders',
    'missed call text back Brisbane',
    'tradie quoting Brisbane',
    'sparkies plumbers concreters SEQ',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_AU',
    url: SITE_URL,
    siteName: BRAND_NAME,
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [{ url: '/og-home.jpg', width: 1200, height: 630, alt: 'DANZUS Back Office for Brisbane and SEQ trades' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: ['/og-home.jpg'],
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
        <div className={styles.phoneBrand}>
          <img src={BRAND_MARK} alt="" width={22} height={22} />
          DANZUS BACK OFFICE
        </div>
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
            <Link className={styles.brand} href="/" aria-label="DANZUS Back Office home">
              <img src={BRAND_MARK} alt="" width={44} height={44} />
              <span className={styles.brandText}>
                <span className={styles.brandName}>DANZUS Back Office</span>
                <span className={styles.brandPlace}>Brisbane and SEQ</span>
              </span>
            </Link>
            <PrimaryNav />
            <MobileNav />
            <a className={styles.headerCta} href="#demo" data-track="cta_click" data-track-label="Book a demo" data-track-section="nav">
              Book a demo
            </a>
          </div>
        </div>
      </SiteHeader>

      <main id="content">
        <section className={`${styles.shell} ${styles.hero}`} aria-labelledby="hero-title">
          <div>
            <p className={styles.kicker}>{SERVICE_AREA_LABEL} trades</p>
            <h1 id="hero-title">Off the tools by 5, not quoting at 9.</h1>
            <p className={styles.lead}>
              For builders, sparkies, plumbers and concreters. Missed-call texts go out when you cannot answer. Quotes,
              invoice nudges, and variations are drafted for you to check on your phone.
            </p>
            <div className={styles.heroActions}>
              <a className={styles.primary} href="#demo" data-track="cta_click" data-track-label="Book a quick demo" data-track-section="hero">
                Book a quick demo
              </a>
              <a className={styles.ghost} href="#workflows">
                See how it works
              </a>
            </div>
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
          <p className={styles.label}>Four workflows</p>
          <h2 id="workflows-title">The jobs that usually wait until knock-off.</h2>
          <div className={styles.workflows}>
            <article className={styles.card}>
              <div>
                <h3>Missed-Call Text-Back</h3>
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
                <p className={styles.bubbleThem}>Got it. I will text a time once I am off the tools.</p>
              </PhoneShell>
            </article>

            <article className={styles.card}>
              <div>
                <h3>Voice-Note to Quote From the Ute</h3>
                <p>
                  Leave a 20-second voice note from the ute. It comes back as an itemised quote with 10% GST, ready for
                  you to approve before it goes out.
                </p>
              </div>
              <PhoneShell time="4:42 PM" battery="74%">
                <div className={styles.quoteCard}>
                  <p className={styles.quoteMeta}>Quote #Q-1042</p>
                  <h4>Rear Deck and Roof Frame</h4>
                  <p className={styles.quoteSuburb}>Paddington QLD 4064 · Sam and Claire Walsh</p>
                  <div className={styles.quoteRow}>
                    <span>Merbau deck and sub-frame (24m²)</span>
                    <span>$9,600.00</span>
                  </div>
                  <div className={styles.quoteRow}>
                    <span>Colorbond skillion roof and flashing</span>
                    <span>$4,200.00</span>
                  </div>
                  <div className={styles.quoteRow}>
                    <span>Site prep, fixings and waste removal</span>
                    <span>$1,200.00</span>
                  </div>
                  <div className={styles.quoteRow}>
                    <span>Subtotal (ex GST)</span>
                    <span>$15,000.00</span>
                  </div>
                  <div className={styles.quoteRow}>
                    <span>GST (10%)</span>
                    <span>$1,500.00</span>
                  </div>
                  <div className={styles.totalRow}>
                    <span>Total</span>
                    <strong>$16,500 inc GST</strong>
                  </div>
                  <div className={styles.quoteActions}>
                    <span className={styles.approve}>Approve and Send</span>
                    <span className={styles.edit}>Edit</span>
                  </div>
                  <p className={styles.sync}>Xero and ServiceM8 synced · Voice note 0:24</p>
                </div>
              </PhoneShell>
            </article>

            <article className={styles.card}>
              <div>
                <h3>Quote and Overdue Invoice Nudges</h3>
                <p>
                  Day 4 quote check-ins stay polite. Day 7 and Day 14 overdue invoice reminders are drafted in plain
                  English, then wait for your OK.
                </p>
              </div>
              <PhoneShell time="8:05 AM" battery="62%">
                <div className={styles.nudgeList}>
                  <p className={styles.nudge}>
                    <small>Day 4 · Quote Q-1042 · Paddington</small>
                    Just checking you got the deck and roof quote. Happy to walk through it after 5 if that suits.
                  </p>
                  <p className={styles.nudge}>
                    <small>Day 7 · Invoice INV-221 · Chermside</small>
                    Friendly reminder that INV-221 for $2,860 including GST is now 7 days overdue.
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
                <h3>Written Variation Sign-Off by Text</h3>
                <p>
                  Log the on-site extra, send the draft after you approve it, and get a written YES by SMS before you
                  start the extra work.
                </p>
              </div>
              <PhoneShell time="11:28 AM" battery="48%">
                <div className={styles.variation}>
                  <p className={styles.variationItem}>
                    <small>North Lakes · two extra downpipes</small>
                    Variation V-18: add two extra downpipes on the west wall. Extra $640 including GST. Reply YES to
                    approve before we start.
                  </p>
                  <p className={styles.bubbleMe}>YES</p>
                  <p className={styles.variationItem}>
                    <small>Logged</small>
                    Written YES received. Extra work can start.
                  </p>
                </div>
              </PhoneShell>
            </article>
          </div>
          <p className={styles.sampleNote}>
            Sample jobs are fictional. Demo texts use the ACMA sample mobile {SAMPLE_MOBILE}. Quote figures use Australian
            dollars and 10% GST.
          </p>
        </section>

        <section className={`${styles.shell} ${styles.section}`} id="guarantee" aria-labelledby="guarantee-title">
          <div className={styles.guarantee}>
            <p className={styles.label}>How sending works</p>
            <h2 id="guarantee-title">You stay in charge of what goes out.</h2>
            <p className={styles.line}>
              When you miss a call on site, a short text goes back so the job does not go cold. Every quote, variation,
              and invoice reminder waits until you check it and tap send. Cancel anytime with 30 days&apos; notice. No
              lock-in contracts.
            </p>
          </div>
        </section>

        <section className={`${styles.shell} ${styles.section}`} id="setup" aria-labelledby="setup-title">
          <p className={styles.label}>The office hire maths</p>
          <h2 id="setup-title">45-minute setup. Keep the tools you already use.</h2>
          <div className={styles.math}>
            <div className={styles.mathGrid}>
              <div className={styles.mathItem}>
                <p className={styles.label}>Part-time office hire</p>
                <p>
                  <strong>A$3,500/mo</strong> times 12 is <strong>A$42,000/yr</strong>. Add 12% super (
                  <strong>$5,040</strong>) and that is <strong>A$47,040/yr</strong> before you count recruitment, leave,
                  and the nights you still spend quoting.
                </p>
              </div>
              <div className={styles.mathItem}>
                <p className={styles.label}>DANZUS Back Office</p>
                <p>
                  Built around how you already work: Xero, ServiceM8, Tradify, email, and SMS. One 45-minute walkthrough
                  of how you quote and chase today. Founding-client pricing is confirmed on the call.
                </p>
              </div>
            </div>
            <p className={styles.fine} style={{ marginTop: 16 }}>
              Founding Brisbane clients get a flat monthly rate confirmed on the call.
            </p>
          </div>
        </section>

        <section className={`${styles.shell} ${styles.section}`} id="faq" aria-labelledby="faq-title">
          <p className={styles.label}>Questions</p>
          <h2 id="faq-title">Before the demo.</h2>
          <div className={styles.faq}>
            {FAQS.map((item) => (
              <article key={item.question}>
                <h3>{item.question}</h3>
                <p>{item.answer}</p>
              </article>
            ))}
          </div>
        </section>

        <AboutPeople />

        <section className={`${styles.shell} ${styles.section}`} id="demo" aria-labelledby="demo-title">
          <div className={styles.demo}>
            <p className={styles.label}>Book a demo</p>
            <h2 id="demo-title">See it on a live screen share.</h2>
            <p className={styles.line}>
              Tell Dan the trade and the suburb. He will show the drafts on a phone-sized screen and talk through
              founding-client pricing. Prefer email? Send a note to{' '}
              <a href="mailto:dan@danzus.co">dan@danzus.co</a>.
            </p>
            <ContactForm defaultWorkflow="The full Back Office setup" section="demo" />
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
