import Link from 'next/link'
import { SiteBrand } from './SiteBrand'
import styles from './au.module.css'
import { CONTACT_EMAIL } from './site'

const mailto = `mailto:${CONTACT_EMAIL}`

function brisbaneYear() {
  return new Intl.DateTimeFormat('en-AU', { timeZone: 'Australia/Brisbane', year: 'numeric' }).format(new Date())
}

export function SiteFooter() {
  return (
    <footer className={styles.footer} id="shop-footer">
      <div className={styles.shell}>
        <div className={styles.footerTop}>
          <SiteBrand cursor={false} />
          <p className={styles.footerContact}>
            <a href={mailto}>{CONTACT_EMAIL}</a>
            {' · '}
            Brisbane & SEQ, Australia
          </p>
        </div>
        <div className={styles.footerBase}>
          <p>© {brisbaneYear()} DANZUS</p>
          <ul className={styles.footerLegal}>
            <li>
              <Link href="/real-estate">Real estate</Link>
            </li>
            <li>
              <Link href="/privacy">Privacy</Link>
            </li>
            <li>
              <Link href="/terms">Terms</Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
