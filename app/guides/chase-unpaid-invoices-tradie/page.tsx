import type { Metadata } from 'next'
import Link from 'next/link'
import { MarketingPage } from '../../MarketingPage'
import { marketingJsonLd, pageMetadata } from '@/lib/page-schema'
import styles from '../../au.module.css'

const PATH = '/guides/chase-unpaid-invoices-tradie'
const TITLE = 'How to Chase Unpaid Invoices as a Tradie (Templates)'
const DESCRIPTION =
  'A simple, polite way to chase overdue invoices, with SMS and email templates for day 1, day 7 and day 14. Written for Aussie tradies on the tools.'

const FAQS = [
  {
    question: 'When should I chase an overdue invoice?',
    answer: 'Check it arrived, then send a short reminder on the due date or the next day, again around day 7, and again around day 14.',
  },
  {
    question: 'What should an invoice reminder say?',
    answer: 'The invoice number, that it is overdue, how to pay, and a simple way to reply if something is wrong.',
  },
  {
    question: 'Is it better to text or email?',
    answer: 'Use the channel the customer already uses with you. A short text is fine for a reminder. Email is better when you need to attach the invoice again.',
  },
] as const

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH })

export default function ChaseUnpaidInvoicesGuide() {
  const jsonLd = marketingJsonLd({
    path: PATH,
    title: TITLE,
    description: DESCRIPTION,
    faqs: FAQS,
    crumbs: [
      { name: 'Home', path: '/' },
      { name: 'Guides', path: '/guides/chase-unpaid-invoices-tradie' },
      { name: 'Chase unpaid invoices', path: PATH },
    ],
    article: { datePublished: '2026-12-29', dateModified: '2026-12-29' },
  })

  return (
    <MarketingPage
      kicker="Guide"
      title="How to chase unpaid invoices without losing the customer"
      crumbs={[
        { name: 'Home', href: '/' },
        { name: 'Chase unpaid invoices', href: PATH },
      ]}
      faqs={FAQS}
      jsonLd={jsonLd}
    >
      <p>
        Chase unpaid invoices with a short, polite reminder that names the invoice, says it is overdue, and makes it easy
        to pay or reply. Most tradies do not need a harsh letter on day one. They need a clear trail: the invoice went
        out, a reminder followed, and the customer had a chance to say if something was wrong.
      </p>
      <p>
        This guide is general information for Aussie trade businesses. It is not legal advice. If a customer disputes the
        work or the invoice, get advice that fits your contract before you escalate.
      </p>

      <h2>Before you chase</h2>
      <p>
        Check the payment terms on the quote and the invoice. Then check the invoice actually arrived. A surprising number
        of late payments start with an email in junk, a wrong address, or a PDF the customer never opened. Resend it if
        you are not sure. Note the date you sent it.
      </p>
      <p>
        Also check your own records. If a variation was agreed on site and never made it onto the invoice, sort that
        before you chase. Customers push back when the paperwork does not match what they remember.
      </p>

      <h2>A simple timeline</h2>
      <table className={styles.compareTable}>
        <thead>
          <tr>
            <th>When</th>
            <th>What to do</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Due date, or day 1 overdue</td>
            <td>Short reminder. Assume they missed it.</td>
          </tr>
          <tr>
            <td>Day 7</td>
            <td>Second reminder. Ask them to reply if there is a problem.</td>
          </tr>
          <tr>
            <td>Day 14</td>
            <td>Clearer reminder. Say you will phone if you do not hear back.</td>
          </tr>
        </tbody>
      </table>

      <h2>SMS templates</h2>
      <p className={styles.template}>{`Hi Sam, just a reminder that invoice INV-221 is due today. Reply if you need it sent again. Thanks, Dan`}</p>
      <p className={styles.template}>{`Hi Sam, invoice INV-221 is now 7 days overdue. Can you let me know when it will be paid, or if something needs fixing on the invoice?`}</p>
      <p className={styles.template}>{`Hi Sam, INV-221 is still unpaid after 14 days. Please pay this week or call me so we can sort it out.`}</p>

      <h2>Email templates</h2>
      <p className={styles.template}>{`Subject: Invoice INV-221 is overdue

Hi Sam,

A quick reminder that invoice INV-221 is now overdue. I have attached it again. If anything on it looks wrong, reply and I will check it.

Thanks,
Dan`}</p>
      <p className={styles.template}>{`Subject: Second reminder for invoice INV-221

Hi Sam,

Invoice INV-221 is still unpaid. Please arrange payment, or reply with a time that suits for a quick call.

Thanks,
Dan`}</p>

      <h2>When to phone</h2>
      <p>
        Phone if the texts and emails get no reply, or if the customer says they never got the invoice. Keep the call
        short. Confirm they have the invoice, ask when it will be paid, and write down what they said. A call is also
        better when the job was large or the relationship matters more than the reminder itself.
      </p>

      <h2>When to send a formal letter</h2>
      <p>
        If reminders and a phone call go nowhere, a formal letter can set out the invoice, the due date, and what you
        will do next. For disputes, payment claims, or debt recovery, get advice that fits your contract and the rules
        that apply to the job. Do not threaten steps you are not ready to take.
      </p>

      <h2>How DANZUS drafts reminders for you</h2>
      <p>
        DANZUS Back Office drafts the day 7 and day 14 reminders in plain English. You check each one and send it. See{' '}
        <Link href="/quote-and-invoice-chasing">quote follow-up and invoice chasing</Link>, or use the{' '}
        <Link href="/guides/quote-follow-up-templates">quote follow-up templates</Link> if the job is still at quote
        stage.
      </p>
    </MarketingPage>
  )
}
