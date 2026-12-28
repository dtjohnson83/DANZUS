import type { Metadata } from 'next'
import { LegalPage } from '../LegalPage'
import { CONTACT_EMAIL, CONTACT_PHONE_DISPLAY, CONTACT_PHONE_TEL } from '../site'

const TITLE = 'Terms and SMS Policy | DANZUS Back Office'
const DESCRIPTION =
  'Terms for DANZUS Back Office, including SMS terms. Message frequency varies. Reply STOP to opt out.'

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: '/terms' },
  robots: { index: true, follow: true },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: '/terms',
    images: [{ url: '/og-home.jpg', width: 1200, height: 630, alt: 'DANZUS Back Office' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og-home.jpg'],
  },
}

export default function TermsPage() {
  return (
    <LegalPage kicker="DANZUS Back Office" title="Terms">
      <p>
        DANZUS Back Office drafts missed-call replies, quotes, invoice nudges, and variation sign-off for Brisbane and
        South East Queensland builders, sparkies, plumbers and concreters. Nothing goes to a client until you check it
        and tap send. Founding-client pricing is confirmed on a 2-minute demo. This site does not publish an AUD
        subscription price.
      </p>
      <section id="sms">
        <h2>DANZUS Text Messaging Program</h2>
        <p>
          If you enter your number on our demo form and check the SMS consent box, we send at most one confirmation text
          about your request. Msg and data rates may apply. Reply STOP to opt out at any time. You will get one
          confirmation and no further messages. Reply HELP for help, or contact{' '}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. Carriers are not liable for delayed or undelivered
          messages. See our Privacy Policy at <a href="https://danzus.co/privacy">https://danzus.co/privacy</a>.
        </p>
        <p>Consent is not a condition of purchase.</p>
        <p>You don&apos;t have to agree to texts to buy anything.</p>
      </section>
      <section id="billing">
        <h2>Billing & cancellation</h2>
        <p>
          If you start a monthly plan, it renews each month until you cancel. Cancel any time online, by email, or by
          phone. Founding-client pricing is set on the demo, not as a public rate card on this site.
        </p>
        <p>
          Cancel online at any time at <a href="https://danzus.co/cancel">https://danzus.co/cancel</a>. You can also
          email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. Say which plan to stop. We confirm by email.
          The plan then stops at the end of the month already paid, and another month does not start. We will tell you
          before a price changes.
        </p>
      </section>
      <section id="copyright">
        <h2>Copyright and DMCA</h2>
        <p>
          DANZUS Holdings LLC&apos;s designated agent is Daniel Johnson, 2108 N St #18348, Sacramento, CA 95816, phone{' '}
          <a href={CONTACT_PHONE_TEL}>{CONTACT_PHONE_DISPLAY}</a>, email{' '}
          <a href={`mailto:${CONTACT_EMAIL}`}>dan@danzus.co</a>. The U.S. Copyright Office DMCA designated agent
          registration number is DMCA-1085182. The Copyright Office directory is at{' '}
          <a href="https://dmca.copyright.gov/osp/">https://dmca.copyright.gov/osp/</a>.
        </p>
        <p>
          If you think we used your photo, writing, or other work without permission, send the designated agent a
          takedown notice. Include:
        </p>
        <ul>
          <li>Your name, mailing address, phone number, and email if you have one</li>
          <li>The work you claim is infringed, or a representative list if many works are on one site</li>
          <li>The page address of the material, or enough detail for us to find it</li>
          <li>A statement that you have a good faith belief the use is not authorized by the owner, the owner&apos;s agent, or the law</li>
          <li>A statement under penalty of perjury that the notice is accurate and that you are the owner or are allowed to act for the owner</li>
          <li>Your physical or electronic signature</li>
        </ul>
        <p>
          Send copyright notices by email to <a href={`mailto:${CONTACT_EMAIL}`}>dan@danzus.co</a>, or by mail or phone
          to the designated agent above.
        </p>
      </section>
    </LegalPage>
  )
}
