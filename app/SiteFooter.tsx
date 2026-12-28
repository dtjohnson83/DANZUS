import Link from 'next/link'
import styles from './au.module.css'
import { BRAND_MARK, CONTACT_EMAIL, LINKEDIN_URL, SMS_DISCLOSURE } from './site'

const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Book a demo')}`

export function SiteFooter() {
  return (
    <footer className={styles.footer} id="shop-footer">
      <div className={styles.shell}>
        <div className={styles.footerBrand}>
          <img src={BRAND_MARK} alt="DANZUS Back Office Queensland mark" width={56} height={56} />
          <div>
            <p className={styles.brandName}>DANZUS Back Office</p>
            <p className={styles.fine}>Brisbane and South East Queensland</p>
          </div>
        </div>
        <p className={styles.fine}>
          Operated by DANZUS Holdings LLC. Missed-call texts can go out when you cannot answer. Quotes, variations, and
          invoice reminders wait for your OK.
        </p>
        <ul className={styles.footerLinks}>
          <li>
            <a href={mailto}>{CONTACT_EMAIL}</a>
          </li>
          <li>
            <a href="/#about">About</a>
          </li>
          <li>
            <a href="#demo">Book a demo</a>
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
        <p className={styles.smsNote}>{SMS_DISCLOSURE}</p>
        <p className={styles.fine}>© 2026 DANZUS Holdings LLC</p>
      </div>
    </footer>
  )
}
