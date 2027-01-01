import type { Metadata } from 'next'
import Link from 'next/link'
import { LegalPage } from '../LegalPage'
import { CONTACT_EMAIL, SMS_DISCLOSURE } from '../site'

const TITLE = 'Privacy Notice | DANZUS Back Office'
const DESCRIPTION =
  'Privacy notice for DANZUS Back Office. Mobile phone numbers and SMS opt-in data and consent are not shared with any third parties or affiliates.'

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: '/privacy' },
  robots: { index: true, follow: true },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: '/privacy',
    images: [{ url: '/og-home.png', width: 1200, height: 630, alt: 'DANZUS Back Office' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og-home.png'],
  },
}

export default function PrivacyPage() {
  return (
    <LegalPage kicker="DANZUS Back Office" title="Privacy">
      <p>
        DANZUS Back Office runs the site at danzus.co for Brisbane and South East Queensland trades.
      </p>
      <p>
        If you use the free-check form, we keep your name, trade, suburb, and mobile, along with the time you sent it
        and the page address it came from. {SMS_DISCLOSURE}
      </p>
      <p>
        We use this information to answer you and follow up. We keep the record only as long as we need it for the
        conversation and our own books.
      </p>
      <section id="sms">
        <h2>Text messaging (SMS)</h2>
        <p>
          We do not share, sell, rent, or trade mobile phone numbers or SMS opt-in data and consent with any third
          parties or affiliates for any purpose, including marketing or promotional purposes. Information is used only
          to reply to you and provide the service you asked for.
        </p>
      </section>
      <section id="children">
        <h2>Who this site is for</h2>
        <p>
          This site is for trade business owners and other adults making a business enquiry. We handle personal
          information in line with the Australian Privacy Principles. If you think we hold details we should not, email{' '}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> and we will review the record.
        </p>
      </section>
      <section id="analytics">
        <h2>Site measurement</h2>
        <p>
          We use Vercel Web Analytics to count page views, and Vercel Speed Insights to measure how fast pages load. We
          also count clicks on the free-check buttons, and where on the page they were. These tools don&apos;t record a
          playback of your visit, your screen, or what you type.
        </p>
      </section>
      <section id="email">
        <h2>Email</h2>
        <p>
          Commercial email comes from <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. It includes a way to stop further email at{' '}
          <Link href="/unsubscribe">danzus.co/unsubscribe</Link>.
        </p>
      </section>
      <p>
        Reply STOP to opt out of texts. Reply HELP for help. Privacy questions go to{' '}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>
    </LegalPage>
  )
}
