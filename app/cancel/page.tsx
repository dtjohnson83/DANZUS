import type { Metadata } from 'next'
import Link from 'next/link'
import { LegalPage } from '../LegalPage'
import legal from '../legal.module.css'
import { CONTACT_EMAIL } from '../site'
import { CancelForm } from './CancelForm'

const TITLE = 'Cancel a monthly plan | DANZUS Back Office'
const DESCRIPTION = 'Cancel a DANZUS Back Office monthly plan online. Plans renew each month until you cancel.'

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: '/cancel' },
  robots: { index: true, follow: true },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: '/cancel',
    images: [{ url: '/og-home.png', width: 1200, height: 630, alt: 'DANZUS Back Office' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og-home.png'],
  },
}

export default function CancelPage() {
  return (
    <LegalPage kicker="DANZUS Back Office" title="Cancel">
      <p>
        Monthly plans from DANZUS Back Office renew each month until you cancel. This page is how you cancel online.
        There is no separate billing login.
      </p>
      <section id="plans">
        <h2>What renews</h2>
        <ul>
          <li>
            DANZUS Back Office monthly plans renew until you cancel. Your setup fee and monthly care fee are confirmed
            in writing before billing starts.
          </li>
        </ul>
      </section>
      <section id="how">
        <h2>How to cancel</h2>
        <p>
          Use the form. It opens an email to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> with the plan
          filled in. You can also email that address yourself. Tell us the business name and which plan to stop.
        </p>
        <p>
          We confirm by email. The monthly plan stops at the end of the month already paid, and another month does not
          start.
        </p>
        <div className={legal.formBlock}>
          <CancelForm />
        </div>
      </section>
      <p>
        The same terms are on the <Link href="/terms">terms page</Link>. Questions go to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>
    </LegalPage>
  )
}
