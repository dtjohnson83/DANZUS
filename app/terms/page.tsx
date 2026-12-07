import type { Metadata } from 'next'
import { LegalPage } from '../LegalPage'
import { CONTACT_EMAIL, CONTACT_PHONE_DISPLAY, CONTACT_PHONE_TEL } from '../site'

const TITLE = 'Terms and SMS Policy | DANZUS Holdings LLC'
const DESCRIPTION =
  'Terms for DANZUS Holdings LLC, including SMS terms for people who call or text (916) 404-6129. Message frequency varies. Reply STOP to opt out.'

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: '/terms' },
  robots: { index: true, follow: true },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: '/terms',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'DANZUS Holdings LLC' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og-image.png'],
  },
}

export default function TermsPage() {
  return (
    <LegalPage kicker="DANZUS Holdings LLC" title="Terms">
      <p>
        DANZUS Holdings LLC sets up websites, missed-call text-back, and local search for small businesses. The
        prices on this site are the current menu. Missed-call text-back, also called Front Desk, is month to month
        after a free 14-day pilot. No card is needed. The 14 days start when customer texts can go out, not on signup.
        It does not become a paid plan unless you say yes in writing. There is no setup fee. A website is paid 50% up
        front and 50% at launch, and you keep the site.
      </p>
      <section id="sms">
        <h2>DANZUS Text Messaging Program</h2>
        <p>
          When you call or text{' '}
          <a href={CONTACT_PHONE_TEL} data-track="call_click" data-track-location="section">
            {CONTACT_PHONE_DISPLAY}
          </a>
          , or enter your number on our contact form and check the SMS consent box, you agree to receive text messages
          from DANZUS Holdings LLC. Messages cover missed-call replies, answers to your inquiry, appointment scheduling
          and reminders, and customer care. Message frequency varies. Message and data rates may apply. Reply STOP to
          opt out at any time; you will get one confirmation and no further messages. Reply HELP for help, or contact{' '}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> or {CONTACT_PHONE_DISPLAY}. Carriers are not liable
          for delayed or undelivered messages. See our Privacy Policy at{' '}
          <a href="https://danzus.co/privacy">https://danzus.co/privacy</a>.
        </p>
        <p>Consent is not a condition of purchase.</p>
        <p>You don&apos;t have to agree to texts to buy anything.</p>
      </section>
      <section id="billing">
        <h2>Billing & cancellation</h2>
        <p>
          Missed-call text-back, also called Front Desk: Renews monthly at $99 until you cancel. Cancel any time
          online, by email, or by phone. The pilot is free for 14 days, and no card is needed. The 14 days start when
          customer texts can go out, not on signup. It does not become a paid plan unless you say yes in writing. There
          is no setup fee. $99 a month is the founding client price. If you start at $99, you keep $99 for as long as
          you keep the plan without a break. After 3 to 5 happy founding clients, new shops pay $149 a month. Founding
          clients who start at $99 keep $99.
        </p>
        <p>Website hosting and small edits: Renews monthly at $49 until you cancel. Cancel any time online, by email, or by phone. The $1,500 website build is paid 50% up front and 50% at launch. You pay that once.</p>
        <p>Google and AI search: Renews monthly at $199 until you cancel. Cancel any time online, by email, or by phone.</p>
        <p>
          DANZUS Growth: Renews monthly at $299 until you cancel. Cancel any time online, by email, or by phone. If you stay on
          DANZUS Growth for 6 months, the website costs $750 instead of $1,500. You pay it once. If you cancel before month 6, the website is $1,500 and we bill the other $750. After month 6 it
          continues month to month at $299 until cancelled.
        </p>
        <p>
          Cancel online at any time at <a href="https://danzus.co/cancel">https://danzus.co/cancel</a>. You can also
          email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> or call {CONTACT_PHONE_DISPLAY}. Say which plan
          to stop. We confirm by email. The plan then stops at the end of the month already paid, and another month
          does not start. If you have not said yes in writing, or you stop missed-call text-back during the free
          14-day pilot, the $99 monthly charge does not start. We will tell you before a price changes.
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
