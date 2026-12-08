import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ContactForm } from './ContactForm'
import { PackageDemo } from './PackageDemo'
import { MobileNav } from './MobileNav'
import { Nb3Plate, NB3_SIZES, nb3SrcSet } from './Nb3Plate'
import { Reveal } from './Reveal'
import { SiteHeader } from './SiteHeader'
import { PrimaryNav } from './PrimaryNav'
import { PACKAGE_DEMOS } from '@/lib/package-demos'
import { condensed, sans } from './fonts'
import { SiteFooter } from './SiteFooter'
import { SmsDisclosure } from './SmsDisclosure'
import styles from './home.module.css'
import { CheckoutGroup, HeaderReach, HeroReach, payGroup } from './pay-choices'
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_TEL,
  LINKEDIN_URL,
  PORTRAIT_SRC,
  SITE_URL,
} from './site'
import { DEMO_TRY, TEXT_BACK_TERMS } from '@/lib/front-desk/terms'
import { FAQS, HOME_DESCRIPTION, HOME_TITLE, siteJsonLd } from '@/lib/site-schema'
import { StoryTrack } from './StoryTrack'

const TITLE = HOME_TITLE
const DESCRIPTION = HOME_DESCRIPTION

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    'AI help for small businesses',
    'small business AI help',
    'AI assistant for small business Sacramento',
    'small business automation Folsom',
    'AI assistant Roseville',
    'AI assistant El Dorado Hills',
    'missed call text back Folsom',
    'contractor lead follow up Sacramento',
    'small business website Sacramento',
    'local SEO Folsom',
    'AI search optimization',
    'DANZUS Holdings LLC',
    'Dan Johnson Folsom',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: 'DANZUS',
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: '/og-home.jpg', width: 1200, height: 630, alt: 'Dan Johnson of DANZUS in Folsom, California' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og-home.jpg'],
  },
}

const LOCAL_BUSINESS_JSONLD = siteJsonLd()

const PACKAGES = [
  {
    name: 'Missed call',
    demo: 'Lead to Booked Job' as const,
    outcome: 'A missed call becomes a text and an alert.',
    tier: 'They say what they need. You call back.',
    steps: ['Your phone rings first', 'A text goes right back', 'They say what they need', 'You get the alert'],
  },
  {
    demo: 'Estimate to payment' as const,
    name: 'Estimate to payment',
    outcome: 'An estimate becomes money in the account.',
    tier: 'Follow-up after the estimate.',
    steps: ['Draft the estimate', 'Follow up', 'Send the invoice', 'Chase the payment'],
  },
  {
    demo: 'Job Closeout' as const,
    name: 'Job Closeout',
    outcome: 'A finished job leaves a review.',
    tier: 'A review after the job is done.',
    steps: ['Completion photos', 'Review request', 'Referral ask'],
  },
  {
    demo: 'Back Office' as const,
    name: 'Back Office',
    outcome: 'Inbox, bills, and the week, together.',
    tier: 'Inbox, bills, and the week.',
    steps: ['Sort your email', 'Enter bills into your bookkeeping', 'A weekly summary'],
  },
  {
    demo: 'Customer Service' as const,
    name: 'Customer Service',
    outcome: 'An answer, a status, or you.',
    tier: 'An answer, a status, or you.',
    steps: ['FAQ answers', 'Job or order status', 'Hand off to a person'],
  },
]

const SITE_OFFERINGS: Array<{
  name: string
  outcome: string
  tier: string
  renewal: string
  steps: string[]
  groupId: string
}> = [
  {
    name: 'Website',
    outcome: 'A fast site with a way to call. You keep it.',
    tier: '$1,500 plus $49/mo hosting and small edits.',
    renewal: 'Renews monthly at $49 until you cancel. Cancel any time online, by email, or by phone.',
    steps: ['Services and towns', 'Works on a phone', 'Tap to call', 'Pages that load quickly'],
    groupId: 'website-services',
  },
  {
    name: 'Google + AI search',
    outcome: 'Google and chat tools can describe you.',
    tier: '$199/mo.',
    renewal: 'Renews monthly at $199 until you cancel. Cancel any time online, by email, or by phone.',
    steps: ['Your Google listing', 'The towns you serve', 'What you do, stated plainly', 'Easy for ChatGPT to read', 'ChatGPT business profile claimed and kept up to date (where ChatGPT supports your business type)'],
    groupId: 'search-services',
  },
  {
    name: 'DANZUS Growth',
    outcome: 'Text-back, Google and AI search, and hosting.',
    tier: '$299/mo.',
    renewal: 'Renews monthly at $299 until you cancel. Cancel any time online, by email, or by phone.',
    steps: ['Missed-call text-back', 'Google and AI search', 'Hosting and small edits'],
    groupId: 'growth-services',
  },
]

const TIERS: Array<{
  name: string
  who: string
  price: string
  setup: string
  renewal: string
  body: string
  groupId: string
}> = [
  {
    name: 'Missed-call text-back',
    who: 'Founding client price. Month to month.',
    price: '$99/mo',
    setup: 'Free 14-day pilot. No card needed. No setup fee.',
    renewal: 'Renews monthly at $99 until you cancel. Cancel any time online, by email, or by phone.',
    body: 'A text goes back when you miss a call. It does not become a paid plan unless you say yes in writing. After 3 to 5 happy founding clients, new shops pay $149 a month. Founding clients who start at $99 keep $99.',
    groupId: 'textback-pricing',
  },
  {
    name: 'Website',
    who: 'You keep the site.',
    price: '$1,500',
    setup: 'Plus $49/mo hosting and small edits.',
    renewal: 'Renews monthly at $49 until you cancel. Cancel any time online, by email, or by phone.',
    body: 'Paid 50% up front and 50% at launch.',
    groupId: 'website-pricing',
  },
  {
    name: 'Google + AI search',
    who: 'Google and chat tools.',
    price: '$199/mo',
    setup: 'Your Google listing, your towns, clear pages, and a claimed ChatGPT profile where supported.',
    renewal: 'Renews monthly at $199 until you cancel. Cancel any time online, by email, or by phone.',
    body: 'So Google and AI answers can describe your shop.',
    groupId: 'search-pricing',
  },
  {
    name: 'DANZUS Growth',
    who: 'Text-back, search, and hosting.',
    price: '$299/mo',
    setup: '',
    renewal: 'Renews monthly at $299 until you cancel. Cancel any time online, by email, or by phone.',
    body: 'Missed-call text-back, Google and AI search, and hosting.',
    groupId: 'growth-pricing',
  },
]

const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Free call request')}`

function Ghost({
  href,
  children,
  section,
  location,
}: {
  href: string
  children: string
  section: string
  location?: string
}) {
  const track = href.startsWith('tel:') ? 'call_click' : href.startsWith('sms:') ? 'text_click' : 'cta_click'
  return (
    <a
      className={styles.ghost}
      href={href}
      data-track={track}
      data-track-label={children}
      data-track-section={section}
      {...(track === 'cta_click' ? {} : { 'data-track-location': location || section })}
    >
      {children}
      <span aria-hidden="true">→</span>
    </a>
  )
}

function Flow({ steps }: { steps: string[] }) {
  return (
    <ol className={styles.flow} aria-label="Steps">
      {steps.map((step) => (
        <li key={step}>{step}</li>
      ))}
    </ol>
  )
}

export default function Home() {
  return (
    <div className={`danzus-home ${styles.page} ${condensed.variable} ${sans.variable}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(LOCAL_BUSINESS_JSONLD).replace(/</g, '\\u003c'),
        }}
      />
      <script dangerouslySetInnerHTML={{ __html: 'document.documentElement.classList.add("js")' }} />
      <link
        rel="preload"
        as="image"
        href="/nb3/s1-scene-1280.webp"
        imageSrcSet={nb3SrcSet('s1-scene')}
        imageSizes={NB3_SIZES}
        fetchPriority="high"
      />
      <a className={styles.skip} href="#content">
        Skip to content
      </a>
      <SiteHeader>
        <div className={styles.shell}>
          <div className={styles.headerInner}>
            <Link className={styles.brand} href="/" aria-label="DANZUS home">
              <img src="/danzus-mark.svg" alt="" width={28} height={28} />
              DANZUS
            </Link>
            <PrimaryNav />
            <MobileNav />
            <HeaderReach />
          </div>
        </div>
      </SiteHeader>

      <main id="content">
        <StoryTrack>
          <section className={styles.storyBeat} data-beat="0" aria-labelledby="hero-title">
            <div className={styles.storyFrame}>
              <div className={styles.storyLayer} data-depth="scene">
                <Nb3Plate name="s1-scene" alt="A plumber under a kitchen sink working by headlamp" priority />
              </div>
              <div className={styles.storyLayer} data-depth="mid" data-dx="-5" data-dy="3">
                <Nb3Plate name="s1-mid" alt="" eager />
              </div>
              <div className={styles.storyLayer} data-depth="near" data-dx="6" data-dy="0">
                <Nb3Plate name="s1-near" alt="" eager />
              </div>
            </div>
            <div className={styles.storyVeil} aria-hidden="true" />
            <div className={styles.storyCopy} data-copy>
              <p className={styles.label}>For your shop</p>
              <h1 id="hero-title">Never miss another lead.</h1>
              <p className={styles.line}>You were under a sink. The lead texted the next guy.</p>
              <HeroReach />
            </div>
          </section>

          <section className={styles.storyBeat} data-beat="1" id="services" aria-labelledby="services-title">
            <div className={styles.storyFrame}>
              <div className={`${styles.storyLayer} ${styles.storyLayerScene}`} data-depth="scene">
                <div className={styles.scenePlate}>
                  <Nb3Plate name="s2-scene" alt="A phone lights up on the floor while a plumber works under the sink" />
                  <div className={styles.phoneGlass}>
                    <p className={styles.phoneIn}>
                      Sorry we missed your call! This is Oak Street Plumbing. What can we help with?
                    </p>
                    <p className={styles.phoneOut}>The kitchen sink is leaking.</p>
                  </div>
                </div>
              </div>
              <div className={styles.storyLayer} data-depth="near" data-dx="7" data-dy="4">
                <Nb3Plate name="s2-near" alt="" />
              </div>
            </div>
            <div className={styles.storyVeil} aria-hidden="true" />
            <div className={styles.storyCopy} data-copy>
              <p className={styles.label}>Missed call</p>
              <h2 id="services-title">The phone rings out.</h2>
              <p className={styles.line}>You are on the job. The lead does not wait.</p>
              <div className={styles.storyActions}>
                <Ghost href="#reply" section="services">
                  See the text
                </Ghost>
              </div>
            </div>
          </section>

          <section className={styles.storyBeat} data-beat="2" id="reply" aria-labelledby="reply-title">
            <div className={styles.storyFrame}>
              <div className={styles.storyLayer} data-depth="scene">
                <Nb3Plate name="s3-scene" alt="A homeowner reads a text on her phone next to a leaking sink" />
              </div>
            </div>
            <div className={styles.storyVeil} aria-hidden="true" />
            <div className={styles.storyCopy} data-copy>
              <p className={styles.label}>Right after</p>
              <h2 id="reply-title">A text goes back.</h2>
              <p className={styles.line}>Your shop&apos;s voice, on the phone they already use.</p>
              <div className={styles.thread} aria-label="Example missed-call text-back conversation">
                <p className={styles.msgThem} data-bubble="1">
                  Sorry I missed you. This is Oak Street Plumbing. What do you need looked at?
                </p>
                <p className={styles.msgMe} data-bubble="2">
                  Leak in the kitchen. Can you come Thursday?
                </p>
                <p className={styles.msgThem} data-bubble="3">
                  Thursday at 10 is open. I will text a reminder Wednesday. What is the street?
                </p>
                <p className={styles.msgMe} data-bubble="4">
                  412 Oak Street.
                </p>
                <p className={styles.delivered} data-bubble="5">
                  Delivered
                </p>
              </div>
              <p className={styles.storyFine}>An example missed-call text-back. Not a real customer.</p>
              <div className={styles.storyActions}>
                <Ghost href="#alert" section="reply">
                  See the alert
                </Ghost>
              </div>
            </div>
          </section>

          <section className={styles.storyBeat} data-beat="3" id="alert" aria-labelledby="alert-title">
            <div className={styles.storyFrame}>
              <div className={styles.storyLayer} data-depth="scene">
                <Nb3Plate name="s4-scene" alt="A tradesman checks his phone on the edge of his van at dusk" />
              </div>
            </div>
            <div className={styles.storyVeil} aria-hidden="true" />
            <div className={styles.storyCopy} data-copy>
              <p className={styles.label}>Your alert</p>
              <h2 id="alert-title">You hear about it.</h2>
              <p className={styles.line}>They say what they need. You call back when you can.</p>
              <div className={styles.storyActions}>
                <Ghost href="#packages" section="alert">
                  See the packages
                </Ghost>
              </div>
            </div>
          </section>
        </StoryTrack>

        <section className={styles.stack} id="packages" aria-labelledby="packages-title">
          <Reveal portion={0}>
            <p className={styles.label}>Packages</p>
            <h2 id="packages-title">One shop. A few jobs.</h2>
            <p className={styles.line}>A text goes back when you miss a call. 14 days free. No card.</p>
            <p className={styles.priceNote}>{TEXT_BACK_TERMS}</p>
            <p className={styles.priceNote}>
              <Link href="/front-desk">Front Desk for plumbers</Link> is this text-back. The same offer is also written
              as an <Link href="/ai-receptionist">AI receptionist</Link> for service businesses in the US, and as an
              answering service for <Link href="/hvac-answering-service">HVAC</Link> and{' '}
              <Link href="/plumber-answering-service">plumbers</Link>.
            </p>
            <CheckoutGroup {...payGroup('textback-services')} />
            <div className={styles.packages}>
              {PACKAGES.map((item) => (
                <article className={styles.package} key={item.name}>
                  <div>
                    <h3>{item.name}</h3>
                    <p>{item.outcome}</p>
                    <p className={styles.fit}>{item.tier}</p>
                    <Flow steps={item.steps} />
                  </div>
                  <PackageDemo slug={PACKAGE_DEMOS[item.demo]} title={item.name} />
                </article>
              ))}
            </div>
          </Reveal>
          <div className={styles.photoBand} data-band="search" id="site">
            <div className={styles.photoMedia} data-parallax="0.18">
              <Nb3Plate
                name="s5-scene"
                alt="A business owner searches on a laptop at his kitchen table in the evening"
              />
            </div>
            <div className={styles.photoCopy}>
              <p className={styles.label}>Site and search</p>
              <h2 id="site-title">Found before they call.</h2>
              <p className={styles.line}>A site and search, on the same menu.</p>
              <p className={styles.priceNote}>
                DANZUS provides <Link href="/small-business-ai-help">AI help for small businesses</Link> in Sacramento,
                Folsom, Roseville, and El Dorado Hills.
              </p>
              <p className={styles.priceNote}>
                Anywhere in the US, request a <Link href="/ai-visibility-audit">free AI visibility audit</Link>, a
                one-time <Link href="/google-business-profile-tune-up">Google Business Profile tune-up</Link>, or the{' '}
                <Link href="/are-you-in-chatgpt">$199 Are you in ChatGPT report</Link>. The $199 report is credited if
                you start Google and AI search at $199 a month.
              </p>
            </div>
          </div>
          <Reveal>
            <div className={styles.packages}>
              {SITE_OFFERINGS.map((item) => (
                <article className={styles.package} key={item.name}>
                  <div>
                    <h3>{item.name}</h3>
                    <p>{item.outcome}</p>
                    <p className={styles.fit}>{item.tier}</p>
                    <p className={styles.rateRenew}>{item.renewal}</p>
                    <Flow steps={item.steps} />
                    <CheckoutGroup {...payGroup(item.groupId)} />
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </section>

        <section className={styles.scene} id="pricing" aria-labelledby="pricing-title">
          <Reveal>
            <p className={styles.label}>Pricing</p>
            <h2 id="pricing-title">Simple prices.</h2>
            <p className={styles.line}>Monthly plans renew until you cancel.</p>
            <div className={styles.rates}>
              {TIERS.map((tier) => (
                <article className={styles.rate} key={tier.name}>
                  <div>
                    <h3 className={styles.rateName}>{tier.name}</h3>
                    <p>{tier.who}</p>
                  </div>
                  <p>{tier.body}</p>
                  <div>
                    <p className={styles.ratePrice}>{tier.price}</p>
                    {tier.setup ? <p className={styles.rateSetup}>{tier.setup}</p> : null}
                  </div>
                  <p className={styles.rateRenew}>{tier.renewal}</p>
                  <CheckoutGroup {...payGroup(tier.groupId)} />
                </article>
              ))}
            </div>
            <p className={styles.priceNote}>
              Monthly plans renew each month until you cancel. Cancel any time on the{' '}
              <Link href="/cancel">cancel page</Link>, by email, or by phone. The $1,500 website is paid once.
            </p>
          </Reveal>
        </section>

        <section className={styles.stack} id="faq" aria-labelledby="faq-title">
          <Reveal>
            <p className={styles.label}>Questions</p>
            <h2 id="faq-title">Before the call.</h2>
            <div className={styles.faq}>
              {FAQS.map((item) => (
                <article key={item.question}>
                  <h3>{item.question}</h3>
                  <p>{item.answer}</p>
                </article>
              ))}
            </div>
          </Reveal>
        </section>

        <section className={styles.scene} id="about" aria-labelledby="about-title">
          <div className={styles.photoBand} data-band="close">
            <div className={styles.photoMedia} data-parallax="0.14">
              <Nb3Plate name="s4-scene" alt="A work van in a driveway at dusk" />
            </div>
            <div className={styles.photoCopy}>
              <p className={styles.label}>About</p>
              <p className={styles.line}>He lives in Folsom and sets this up for local shops.</p>
              <div className={styles.photoActions}>
                <a
                  className={styles.solid}
                  href={CONTACT_PHONE_TEL}
                  data-track="call_click"
                  data-track-location="section"
                  data-track-label="Call or text Dan"
                  data-track-section="about"
                >
                  Call or text Dan
                  <span aria-hidden="true">→</span>
                </a>
              </div>
              <p className={styles.line}>Or request a call back. Dan will call you within one business day.</p>
            </div>
          </div>
          <Reveal>
            <div className={styles.about}>
              <figure>
                {PORTRAIT_SRC ? (
                  <div className={styles.frame}>
                    <Image
                      src={PORTRAIT_SRC}
                      alt="Dan Johnson, Folsom, California"
                      fill
                      sizes="280px"
                      quality={85}
                      className={styles.portrait}
                    />
                  </div>
                ) : (
                  <div className={styles.frame} role="img" aria-label="Portrait placeholder for Dan Johnson">
                    <span className={styles.monogram}>DJ</span>
                    <small>Photograph coming</small>
                  </div>
                )}
                <figcaption className={styles.caption}>
                  Dan Johnson
                  <span>Folsom, California</span>
                </figcaption>
              </figure>
              <div>
                <p className={styles.label}>About</p>
                <h2 id="about-title">Dan Johnson, Folsom.</h2>
                <div className={styles.bio}>
                  <p>Sacramento, Roseville, and El Dorado Hills are in range.</p>
                  <p>Builds AI tools for large companies. Former Royal Australian Air Force.</p>
                  <p>The company is DANZUS Holdings LLC.</p>
                  <a
                    className={styles.linkedin}
                    href={LINKEDIN_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-track="outbound_click"
                    data-track-label="LinkedIn"
                  >
                    Dan Johnson on LinkedIn
                    <small>linkedin.com/in/danjohnsondata</small>
                  </a>
                </div>
                <p className={styles.phoneLine}>
                  <a href={CONTACT_PHONE_TEL} data-track="call_click" data-track-location="section">
                    {CONTACT_PHONE_DISPLAY}
                  </a>
                </p>
                <SmsDisclosure />
                <p className={styles.priceNote}>{DEMO_TRY}</p>
                <p className={styles.priceNote}>
                  Monthly plans renew each month until you cancel: $99, $49, $199, or $299, as listed above. Cancel
                  online at <Link href="/cancel">danzus.co/cancel</Link>.
                </p>
                <a className={styles.contactMail} href={mailto}>
                  {CONTACT_EMAIL}
                </a>
              </div>
            </div>
            <ContactForm />
          </Reveal>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
