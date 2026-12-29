import type { Metadata } from 'next'
import Link from 'next/link'
import { MarketingPage } from '../MarketingPage'
import { SAMPLE_MOBILE } from '../site'
import { marketingJsonLd, pageMetadata } from '@/lib/page-schema'
import styles from '../au.module.css'

const PATH = '/missed-call-text-back'
const TITLE = 'Missed Call Text Back for Tradies | DANZUS Back Office'
const DESCRIPTION =
  "Miss a call on site and your caller gets a short text back straight away. Done-for-you missed-call text-back for Brisbane and SEQ tradies. Free check."

const FAQS = [
  {
    question: 'What is missed call text back?',
    answer:
      "It's an automatic text that goes to someone who called and didn't get an answer, asking what they need and where the job is.",
  },
  {
    question: 'Can I keep my existing mobile number?',
    answer:
      "Yes. Your calls forward to the text-back line only when you don't answer, so customers still ring the number they know.",
  },
  {
    question: 'Does it work on iPhone?',
    answer:
      "Yes. It uses call forwarding from your mobile, so it doesn't rely on phone apps that only work on Android.",
  },
  {
    question: 'Is an AI receptionist better than text-back?',
    answer:
      'It depends. An AI receptionist talks to callers with a generated voice. Text-back sends a short text and lets the customer reply in their own words. Many tradies prefer text because customers can answer when it suits them.',
  },
  {
    question: 'Will it text landlines or withheld numbers?',
    answer: 'No. Texts only go to mobiles. Landline and withheld callers still show in your call log.',
  },
  {
    question: 'Do you set it up for me?',
    answer: "Yes. It's done for you, and we check it with you before it goes live.",
  },
] as const

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH, index: false })

export default function MissedCallTextBackPage() {
  const jsonLd = marketingJsonLd({
    path: PATH,
    title: TITLE,
    description: DESCRIPTION,
    faqs: FAQS,
    crumbs: [
      { name: 'Home', path: '/' },
      { name: 'Missed call text back', path: PATH },
    ],
    serviceType: 'Missed-call text-back',
  })

  return (
    <MarketingPage
      kicker="Missed call text back"
      title="Missed call text back for tradies"
      crumbs={[
        { name: 'Home', href: '/' },
        { name: 'Missed call text back', href: PATH },
      ]}
      faqs={FAQS}
      jsonLd={jsonLd}
    >
      <p>
        Missed call text back sends a short text to anyone who rings while you can&apos;t answer, so they can tell you the
        suburb and the job instead of ringing the next tradie.
      </p>

      <h2>How it works</h2>
      <ol>
        <li>The call rings out while you&apos;re on the tools.</li>
        <li>A short text goes back from your business line.</li>
        <li>The caller replies with the suburb and the job.</li>
        <li>You ring back when you&apos;re free.</li>
      </ol>
      <p className={styles.template}>
        {`Sample thread. Demo texts use the ACMA sample mobile ${SAMPLE_MOBILE}.
Caller: missed call
DANZUS: Sorry I missed you. What suburb is the job in, and what do you need looked at?
Caller: Chermside. Hot water system not heating.`}
      </p>

      <h2>Text-back or AI receptionist?</h2>
      <table className={styles.compareTable}>
        <thead>
          <tr>
            <th>Option</th>
            <th>What the caller gets</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Missed call text back</td>
            <td>A short text. No robot voice. This is what DANZUS does.</td>
          </tr>
          <tr>
            <td>AI receptionist</td>
            <td>A generated voice answers and talks to the caller.</td>
          </tr>
          <tr>
            <td>Virtual receptionist</td>
            <td>A person answers the call.</td>
          </tr>
        </tbody>
      </table>

      <h2>Works with your phone and apps</h2>
      <p>
        You keep your number. It works with iPhone and Android through call forwarding, and sits alongside ServiceM8,
        Tradify and Xero. We confirm the exact forwarding setup with you before it goes live.
      </p>

      <h2>What the text says</h2>
      <p className={styles.template}>Sorry I missed you. This is the team at your trade business. What suburb is the job in, and what do you need looked at?</p>
      <p className={styles.template}>Got your message. I&apos;ll ring you back when I&apos;m off the tools.</p>

      <h2>Done for you</h2>
      <p>We set it up, write the message with you, and check it&apos;s working.</p>
      <p>
        Related: <Link href="/quote-and-invoice-chasing">quote follow-up and invoice chasing</Link>,{' '}
        <Link href="/tradie-websites">tradie websites</Link>, and <Link href="/tradies">who it&apos;s for</Link>.
      </p>
    </MarketingPage>
  )
}
