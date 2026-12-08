import Link from 'next/link'
import styles from './home.module.css'
import { CONTACT_EMAIL, CONTACT_PHONE_DISPLAY, CONTACT_PHONE_SMS, CONTACT_PHONE_TEL, LINKEDIN_URL } from './site'

const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Free call request')}`

export function SiteFooter() {
  return (
    <footer className={styles.footer} id="shop-footer">
      <div className={styles.shell}>
        <p className={styles.operated}>Operated by DANZUS Holdings LLC</p>
        <p>Folsom, California. Contractors, trades, and local services in Sacramento, Folsom, and nearby.</p>
        <ul className={styles.footerLinks}>
          <li>
            <a href={CONTACT_PHONE_TEL} data-track="call_click" data-track-location="footer">
              Call {CONTACT_PHONE_DISPLAY}
            </a>
          </li>
          <li>
            <a href={CONTACT_PHONE_SMS} data-track="text_click" data-track-location="footer">
              Text {CONTACT_PHONE_DISPLAY}
            </a>
          </li>
          <li>
            <a href={mailto}>{CONTACT_EMAIL}</a>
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
            <Link href="/front-desk" data-track="nav_click" data-track-label="Front Desk" data-track-location="footer">
              Front Desk for plumbers
            </Link>
          </li>
          <li>
            <Link
              href="/ai-receptionist"
              data-track="nav_click"
              data-track-label="AI receptionist"
              data-track-location="footer"
            >
              AI receptionist
            </Link>
          </li>
          <li>
            <Link
              href="/hvac-answering-service"
              data-track="nav_click"
              data-track-label="HVAC answering service"
              data-track-location="footer"
            >
              HVAC answering service
            </Link>
          </li>
          <li>
            <Link
              href="/plumber-answering-service"
              data-track="nav_click"
              data-track-label="Plumber answering service"
              data-track-location="footer"
            >
              Plumber answering service
            </Link>
          </li>
          <li>
            <Link
              href="/small-business-ai-help"
              data-track="nav_click"
              data-track-label="AI help"
              data-track-location="footer"
            >
              AI help for small businesses
            </Link>
          </li>
          <li>
            <Link href="/ai-search" data-track="nav_click" data-track-label="AI search" data-track-location="footer">
              AI search
            </Link>
          </li>
          <li>
            <Link
              href="/get-listed-in-chatgpt"
              data-track="nav_click"
              data-track-label="Listed in ChatGPT"
              data-track-location="footer"
            >
              Get listed in ChatGPT
            </Link>
          </li>
          <li>
            <Link
              href="/ai-visibility-audit"
              data-track="nav_click"
              data-track-label="AI visibility audit"
              data-track-location="footer"
            >
              Free AI visibility audit
            </Link>
          </li>
          <li>
            <Link
              href="/are-you-in-chatgpt"
              data-track="nav_click"
              data-track-label="Are you in ChatGPT"
              data-track-location="footer"
            >
              Are you in ChatGPT
            </Link>
          </li>
          <li>
            <Link
              href="/google-business-profile-tune-up"
              data-track="nav_click"
              data-track-label="Google Business Profile tune-up"
              data-track-location="footer"
            >
              Google Business Profile tune-up
            </Link>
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
        <p className={styles.smsNote}>
          Message frequency varies. Msg &amp; data rates may apply. Reply STOP to opt out, HELP for help.
        </p>
        <p className={styles.fine}>© 2026 DANZUS Holdings LLC</p>
      </div>
    </footer>
  )
}
