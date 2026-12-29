import type { ReactNode } from 'react'
import legal from './legal.module.css'
import styles from './au.module.css'
import { SiteBrand } from './SiteBrand'
import { SiteFooter } from './SiteFooter'
import { SiteHeader } from './SiteHeader'
import { HERO_COPY, SIGNUP_HREF } from '@/lib/hero-copy'

export function LegalPage({
  kicker,
  title,
  children,
}: {
  kicker: string
  title: string
  children: ReactNode
}) {
  return (
    <div className={`au-home ${styles.page}`}>
      <a className={styles.skip} href="#content">
        Skip to content
      </a>
      <SiteHeader solid>
        <div className={styles.shell}>
          <div className={styles.headerInner}>
            <SiteBrand />
            <a className={styles.headerCta} href={SIGNUP_HREF}>
              {HERO_COPY.primaryCta}
            </a>
          </div>
        </div>
      </SiteHeader>
      <main id="content" className={`${styles.shell} ${styles.legalMain} ${legal.main}`}>
        <p className={styles.kicker}>{kicker}</p>
        <h1>{title}</h1>
        {children}
      </main>
      <SiteFooter />
    </div>
  )
}
