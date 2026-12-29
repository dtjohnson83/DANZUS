import Link from 'next/link'
import styles from './au.module.css'
import { CONTACT_EMAIL, LINKEDIN_URL } from './site'
import { ABOUT_HREF, GUIDE_LINKS, SERVICE_LINKS } from '@/lib/entity'
import { HERO_COPY, SIGNUP_HREF } from '@/lib/hero-copy'

const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Free overdue invoice check')}`

export function SiteFooter() {
  return (
    <footer className={styles.footer} id="shop-footer">
      <div className={styles.shell}>
        <div className={styles.footerBrand}>
          <div>
            <p className={styles.brandName}>DANZUS BACK OFFICE</p>
            <p className={styles.brandPlace}>BRISBANE AND SEQ</p>
          </div>
        </div>
        <p className={styles.fine}>DANZUS Back Office, Brisbane and SEQ</p>
        <ul className={styles.footerLinks}>
          {SERVICE_LINKS.map((item) => (
            <li key={item.href}>
              <Link href={item.href}>{item.label}</Link>
            </li>
          ))}
          <li>
            <Link href="/tradies">Builders, sparkies, plumbers and concreters</Link>
          </li>
          <li>
            <Link href="/brisbane-seq">Brisbane and SEQ</Link>
          </li>
          {GUIDE_LINKS.map((item) => (
            <li key={item.href}>
              <Link href={item.href}>{item.label}</Link>
            </li>
          ))}
          <li>
            <a href={ABOUT_HREF}>About</a>
          </li>
          <li>
            <a href={mailto}>{CONTACT_EMAIL}</a>
          </li>
          <li>
            <a href={SIGNUP_HREF}>{HERO_COPY.primaryCta}</a>
          </li>
          <li>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-track="outbound_click"
              data-track-label="LinkedIn"
            >
              LinkedIn
            </a>
          </li>
          <li>
            <Link href="/privacy">Privacy</Link>
          </li>
          <li>
            <Link href="/terms">Terms</Link>
          </li>
          <li>
            <Link href="/cancel">Cancel</Link>
          </li>
        </ul>
        <p className={styles.fine}>© 2026 DANZUS Holdings LLC</p>
      </div>
    </footer>
  )
}
