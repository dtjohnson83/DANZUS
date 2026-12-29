import Link from 'next/link'
import { SiteBrand } from './SiteBrand'
import styles from './au.module.css'
import { CONTACT_EMAIL, LINKEDIN_URL } from './site'
import { FOOTER_GUIDE_LINKS, FOOTER_OFFER_LINKS, FOOTER_SITE_LINKS } from '@/lib/entity'

const mailto = `mailto:${CONTACT_EMAIL}`

export function SiteFooter() {
  return (
    <footer className={styles.footer} id="shop-footer">
      <div className={styles.shell}>
        <div className={styles.footerTop}>
          <SiteBrand />
          <div className={styles.footerCols}>
            <nav aria-labelledby="footer-offers">
              <p className={styles.footerLabel} id="footer-offers">
                What we do
              </p>
              <ul className={styles.footerList}>
                {FOOTER_OFFER_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-labelledby="footer-guides">
              <p className={styles.footerLabel} id="footer-guides">
                Guides
              </p>
              <ul className={styles.footerList}>
                {FOOTER_GUIDE_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-labelledby="footer-danzus">
              <p className={styles.footerLabel} id="footer-danzus">
                DANZUS
              </p>
              <ul className={styles.footerList}>
                {FOOTER_SITE_LINKS.map((item) => (
                  <li key={item.href}>
                    <a href={item.href}>{item.label}</a>
                  </li>
                ))}
                <li>
                  <a href={mailto}>{CONTACT_EMAIL}</a>
                </li>
              </ul>
            </nav>
          </div>
        </div>
        <div className={styles.footerBase}>
          <p>© 2026 DANZUS</p>
          <ul className={styles.footerLegal}>
            <li>
              <Link href="/privacy">Privacy</Link>
            </li>
            <li>
              <Link href="/terms">Terms</Link>
            </li>
            <li>
              <Link href="/cancel">Cancel</Link>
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
          </ul>
        </div>
      </div>
    </footer>
  )
}
