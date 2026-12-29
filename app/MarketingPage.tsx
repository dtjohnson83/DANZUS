import type { ReactNode } from 'react'
import Link from 'next/link'
import { MobileNav } from './MobileNav'
import { PrimaryNav } from './PrimaryNav'
import { SiteBrand } from './SiteBrand'
import { SiteFooter } from './SiteFooter'
import { SiteHeader } from './SiteHeader'
import { HERO_COPY, SIGNUP_HREF } from '@/lib/hero-copy'
import type { FaqItem } from '@/lib/page-schema'
import styles from './au.module.css'

export function MarketingPage({
  kicker,
  title,
  crumbs,
  faqs,
  jsonLd,
  children,
}: {
  kicker: string
  title: string
  crumbs: Array<{ name: string; href: string }>
  faqs: readonly FaqItem[]
  jsonLd: unknown
  children: ReactNode
}) {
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
      <SiteHeader solid>
        <div className={styles.shell}>
          <div className={styles.headerInner}>
            <SiteBrand />
            <PrimaryNav home="/" />
            <MobileNav home="/" />
            <a className={styles.headerCta} href={SIGNUP_HREF}>
              {HERO_COPY.primaryCta}
            </a>
          </div>
        </div>
      </SiteHeader>
      <main id="content" className={`${styles.shell} ${styles.marketingMain}`}>
        <nav className={styles.crumbs} aria-label="Breadcrumb">
          {crumbs.map((crumb, index) => (
            <span key={crumb.href}>
              {index > 0 ? ' / ' : null}
              {index === crumbs.length - 1 ? crumb.name : <Link href={crumb.href}>{crumb.name}</Link>}
            </span>
          ))}
        </nav>
        <p className={styles.kicker}>{kicker}</p>
        <h1>{title}</h1>
        <div className={styles.marketingBody}>{children}</div>
        <section className={styles.section} id="faq" aria-labelledby="faq-title">
          <p className={styles.label}>Questions</p>
          <h2 id="faq-title">Common questions</h2>
          <div className={styles.faq}>
            {faqs.map((item) => (
              <article key={item.question}>
                <h3>{item.question}</h3>
                <p>{item.answer}</p>
              </article>
            ))}
          </div>
        </section>
        <section className={`${styles.section} ${styles.demo}`} aria-labelledby="cta-title">
          <p className={styles.label}>Free check</p>
          <h2 id="cta-title">Start with the free overdue invoice check.</h2>
          <p className={styles.line}>Tell us your name, trade, suburb and mobile. Dan gets back to you within one business day.</p>
          <p className={styles.heroActions}>
            <a className={styles.primary} href={SIGNUP_HREF}>
              {HERO_COPY.primaryCta}
            </a>
          </p>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
