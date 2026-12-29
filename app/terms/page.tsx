import type { Metadata } from 'next'
import { LegalPage } from '../LegalPage'
import { CONTACT_EMAIL, SMS_DISCLOSURE } from '../site'

const TITLE = 'Terms and SMS Policy | DANZUS Back Office'
const DESCRIPTION =
  'Terms for DANZUS Back Office, including SMS terms. At most one confirmation text if you tick the SMS box. Reply STOP to opt out.'

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: '/terms' },
  robots: { index: true, follow: true },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: '/terms',
    images: [{ url: '/og-home.png', width: 1200, height: 630, alt: 'DANZUS Back Office' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og-home.png'],
  },
}

export default function TermsPage() {
  return (
    <LegalPage kicker="DANZUS Back Office" title="Terms">
      <p>
        DANZUS Back Office drafts missed-call replies, quotes, invoice nudges, and written variation drafts for trade
        businesses. A short missed-call text can go out when you can&apos;t answer. Quotes, variation drafts, and invoice
        reminders wait until you check them. Check your contract and QBCC requirements for variations. Setup and monthly
        care are confirmed in writing before billing starts.
      </p>
      <section id="sms">
        <h2>DANZUS text messages</h2>
        <p>
          {SMS_DISCLOSURE} You will get one confirmation and no further messages. Contact{' '}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> if you need help. Carriers are not liable for delayed
          or undelivered messages. See our Privacy Policy at{' '}
          <a href="https://danzus.co/privacy">https://danzus.co/privacy</a>.
        </p>
        <p>Consent is not a condition of purchase.</p>
        <p>You don&apos;t have to agree to texts to buy anything.</p>
      </section>
      <section id="billing">
        <h2>Billing & cancellation</h2>
        <p>
          If you start a monthly plan, it renews each month until you cancel. Cancel any time online or by email, or
          reply to your back-office chat. Your setup fee and monthly care fee are confirmed in writing before billing
          starts.
        </p>
        <p>
          Cancel online at any time at <a href="https://danzus.co/cancel">https://danzus.co/cancel</a>. You can also
          email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. Say which plan to stop. We confirm by email.
          The plan then stops at the end of the month already paid, and another month does not start. We will tell you
          before a price changes.
        </p>
      </section>
      <section id="copyright">
        <h2>Copyright</h2>
        <p>
          The writing, photos, and marks on this site belong to DANZUS Holdings LLC unless noted otherwise. If you think
          we used your photo, writing, or other work without permission, email{' '}
          <a href={`mailto:${CONTACT_EMAIL}`}>dan@danzus.co</a> with the page address and a short description of the
          work.
        </p>
      </section>
    </LegalPage>
  )
}
