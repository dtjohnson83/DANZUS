import type { Metadata } from 'next'
import { ContactForm } from '../ContactForm'
import { MobileNav } from '../MobileNav'
import { PrimaryNav } from '../PrimaryNav'
import { RealEstateDraft } from '../RealEstateDraft'
import { SiteBrand } from '../SiteBrand'
import { SiteFooter } from '../SiteFooter'
import { SiteHeader } from '../SiteHeader'
import { BRAND_NAME, CONTACT_EMAIL, SITE_URL } from '../site'
import {
  ACMA_SPAM_URL,
  KOLMEO_SURVEY_URL,
  REAL_ESTATE_DESCRIPTION,
  REAL_ESTATE_FORM_PAGE,
  REAL_ESTATE_HEADLINE,
  REAL_ESTATE_HEADER_CTA,
  REAL_ESTATE_KICKER,
  REAL_ESTATE_MICRO_COPY,
  REAL_ESTATE_PATH,
  REAL_ESTATE_PRIMARY_CTA,
  REAL_ESTATE_PROBLEMS,
  REAL_ESTATE_STEPS,
  REAL_ESTATE_SUBHEAD,
  REAL_ESTATE_TITLE,
  REAPIT_SURVEY_URL,
  RTA_APPLICATION_PROCESS_URL,
  RTA_FORM_22_URL,
  RTA_LAW_CHANGES_URL,
  VALUE_EXAMPLE,
} from '@/lib/real-estate-copy'
import { realEstateJsonLd } from '@/lib/real-estate-schema'
import styles from '../au.module.css'

export const metadata: Metadata = {
  title: { absolute: REAL_ESTATE_TITLE },
  description: REAL_ESTATE_DESCRIPTION,
  keywords: [
    'DANZUS Back Office',
    'real estate back office Brisbane',
    'property management admin Moreton Bay',
    'South East Queensland real estate agencies',
  ],
  alternates: { canonical: REAL_ESTATE_PATH },
  openGraph: {
    type: 'website',
    locale: 'en_AU',
    url: `${SITE_URL}${REAL_ESTATE_PATH}`,
    siteName: BRAND_NAME,
    title: REAL_ESTATE_TITLE,
    description: REAL_ESTATE_DESCRIPTION,
    images: [
      {
        url: '/og-real-estate.png',
        width: 1200,
        height: 630,
        alt: 'DANZUS Back Office for Moreton Bay, Brisbane and SEQ real estate agencies',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: REAL_ESTATE_TITLE,
    description: REAL_ESTATE_DESCRIPTION,
    images: ['/og-real-estate.png'],
  },
}

export default function RealEstatePage() {
  const jsonLd = realEstateJsonLd()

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
            <PrimaryNav home="/" current="real-estate" />
            <MobileNav home="/" current="real-estate" />
            <a
              className={styles.headerCta}
              href="#demo"
              data-track="cta_click"
              data-track-label={REAL_ESTATE_HEADER_CTA}
              data-track-section="nav"
            >
              {REAL_ESTATE_HEADER_CTA}
            </a>
          </div>
        </div>
      </SiteHeader>

      <main id="content">
        <section className={`${styles.shell} ${styles.hero}`} aria-labelledby="hero-title">
          <div className={styles.heroCopy}>
            <p className={styles.heroKicker}>{REAL_ESTATE_KICKER}</p>
            <h1 id="hero-title">{REAL_ESTATE_HEADLINE}</h1>
            <p className={styles.lead}>{REAL_ESTATE_SUBHEAD}</p>
            <div className={styles.heroActions}>
              <a
                className={styles.primary}
                href="#demo"
                data-track="cta_click"
                data-track-label={REAL_ESTATE_PRIMARY_CTA}
                data-track-section="hero"
              >
                {REAL_ESTATE_PRIMARY_CTA}
              </a>
            </div>
            <p className={styles.smallLine}>{REAL_ESTATE_MICRO_COPY}</p>
          </div>
          <RealEstateDraft />
        </section>

        <section className={`${styles.shell} ${styles.section}`} id="problems" aria-labelledby="problems-title">
          <h2 id="problems-title">Where the week goes.</h2>
          <ol className={styles.problemGrid}>
            {REAL_ESTATE_PROBLEMS.map((problem, index) => (
              <li key={problem.title} className={styles.problemCard}>
                <span className={styles.stepNum}>{index + 1}</span>
                <strong>{problem.title}</strong>
                <span>{problem.body}</span>
                {index === 0 ? (
                  <span className={styles.sourceNote}>
                    In Kolmeo&apos;s 2026 State of Property Management survey, 63% of property managers said they feel
                    overwhelmed.{' '}
                    <a href={KOLMEO_SURVEY_URL} rel="noopener noreferrer">
                      Kolmeo survey, July 2026
                    </a>
                    . In Reapit&apos;s State of the Australian Real Estate 2026 report, 49.9% of agencies said tenants
                    want faster replies.{' '}
                    <a href={REAPIT_SURVEY_URL} rel="noopener noreferrer">
                      Reapit vendor survey
                    </a>
                    . Queensland rental laws also changed on 1 May 2025.{' '}
                    <a href={RTA_LAW_CHANGES_URL} rel="noopener noreferrer">
                      RTA rental law changes
                    </a>
                    .
                  </span>
                ) : null}
                {index === 1 ? (
                  <span className={styles.sourceNote}>
                    Assumption: a drafted reply may help the team keep up. This is not a proven listing result. A missed
                    call can be followed with a short text draft for you to check.
                  </span>
                ) : null}
                {index === 3 ? (
                  <span className={styles.sourceNote}>
                    From 1 May 2025, a property manager or owner must use a standardised tenancy application form for
                    general tenancies. Form 22 is the RTA form for that. Applicants must get at least 2 ways to apply, and
                    one must not be a restricted way. You can only ask for the information on that form.{' '}
                    <a href={RTA_FORM_22_URL} rel="noopener noreferrer">
                      RTA Form 22
                    </a>
                    {' · '}
                    <a href={RTA_APPLICATION_PROCESS_URL} rel="noopener noreferrer">
                      RTA application process
                    </a>
                    .
                  </span>
                ) : null}
              </li>
            ))}
          </ol>
        </section>

        <section
          className={`${styles.shell} ${styles.section} ${styles.howSection}`}
          id="how-it-works"
          aria-labelledby="steps-title"
        >
          <div>
            <h2 id="steps-title">How it works.</h2>
            <ol className={styles.stepRow}>
              {REAL_ESTATE_STEPS.map((step, index) => (
                <li key={step.title}>
                  <span className={styles.stepNum}>{index + 1}</span>
                  <strong>{step.title}</strong>
                  <span>{step.line}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={`${styles.shell} ${styles.section}`} id="worth" aria-labelledby="worth-title">
          <h2 id="worth-title">What it could be worth.</h2>
          <p className={`${styles.line} ${styles.wideLine}`}>
            Example only, based on assumptions. Staff time only. Not a guarantee.
          </p>
          <table className={styles.specTable}>
            <caption className={styles.specCaption}>Example only, based on assumptions</caption>
            <tbody>
              <tr>
                <th scope="row">Enquiries and follow-ups</th>
                <td>
                  {VALUE_EXAMPLE.enquiries} a week <span className={styles.assumeTag}>Assumption</span>
                </td>
              </tr>
              <tr>
                <th scope="row">Time saved each</th>
                <td>
                  {VALUE_EXAMPLE.minutesEach} minutes <span className={styles.assumeTag}>Assumption</span>
                </td>
              </tr>
              <tr>
                <th scope="row">Time saved</th>
                <td>
                  {VALUE_EXAMPLE.hoursWeek} hours a week{' '}
                  <span className={styles.assumeTag}>
                    Assumption: {VALUE_EXAMPLE.enquiries} x {VALUE_EXAMPLE.minutesEach} minutes
                  </span>
                </td>
              </tr>
              <tr>
                <th scope="row">Hourly staff cost</th>
                <td>
                  A${VALUE_EXAMPLE.hourly} an hour <span className={styles.assumeTag}>Assumption</span>
                </td>
              </tr>
              <tr>
                <th scope="row">Working weeks</th>
                <td>
                  {VALUE_EXAMPLE.weeks} weeks <span className={styles.assumeTag}>Assumption</span>
                </td>
              </tr>
              <tr>
                <th scope="row">Staff time</th>
                <td>
                  About A${VALUE_EXAMPLE.yearly.toLocaleString('en-AU')} a year{' '}
                  <span className={styles.assumeTag}>
                    Assumption: {VALUE_EXAMPLE.hoursWeek} x {VALUE_EXAMPLE.hourly} x {VALUE_EXAMPLE.weeks}
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </section>

        <section className={`${styles.shell} ${styles.section}`} id="spam" aria-labelledby="spam-title">
          <h2 id="spam-title">Marketing messages.</h2>
          <p className={`${styles.line} ${styles.wideLine}`}>
            Marketing texts and emails only go to people who agreed to hear from you. They always say who they are from
            and include an easy opt-out.{' '}
            <a href={ACMA_SPAM_URL} rel="noopener noreferrer">
              ACMA spam rules
            </a>
            .
          </p>
        </section>

        <section className={`${styles.shell} ${styles.section}`} id="demo" aria-labelledby="demo-title">
          <span id="free-check" />
          <div className={styles.demo}>
            <h2 id="demo-title">Book a free admin check.</h2>
            <p className={styles.line}>
              Tell us the agency and the suburb. Prefer email? Send a note to{' '}
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
            </p>
            <ContactForm section="demo" page={REAL_ESTATE_FORM_PAGE} variant="real-estate" />
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
