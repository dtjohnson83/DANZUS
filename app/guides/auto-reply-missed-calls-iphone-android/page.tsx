import type { Metadata } from 'next'
import Link from 'next/link'
import { MarketingPage } from '../../MarketingPage'
import { marketingJsonLd, pageMetadata } from '@/lib/page-schema'

const PATH = '/guides/auto-reply-missed-calls-iphone-android'
const TITLE = 'Auto Reply to Missed Calls on iPhone or Android: What Works'
const DESCRIPTION =
  "What iPhone and Android can and can't do for missed-call auto replies, and how tradies set up a text back that works while they're on the tools."

const FAQS = [
  {
    question: 'Can an iPhone automatically text back a missed call?',
    answer:
      'Not in the way most tradies mean. You can reply with a message when you decline a call while it is ringing. A call that rings out does not send that reply by itself.',
  },
  {
    question: 'Is there an app that texts back missed calls on Android?',
    answer:
      'Some Android phones and apps can send a message after a missed call, but it depends on the phone, the app, and the permissions. It is easy for those setups to miss calls that ring out or arrive while you are on another job.',
  },
] as const

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH, index: false })

export default function AutoReplyMissedCallsGuide() {
  const jsonLd = marketingJsonLd({
    path: PATH,
    title: TITLE,
    description: DESCRIPTION,
    faqs: FAQS,
    crumbs: [
      { name: 'Home', path: '/' },
      { name: 'Auto reply to missed calls', path: PATH },
    ],
    article: { datePublished: '2026-12-29', dateModified: '2026-12-29' },
  })

  return (
    <MarketingPage
      kicker="Guide"
      title="Can your phone auto reply to missed calls?"
      crumbs={[
        { name: 'Home', href: '/' },
        { name: 'Auto reply to missed calls', href: PATH },
      ]}
      faqs={FAQS}
      jsonLd={jsonLd}
    >
      <p>
        Most phones can send a quick reply if you decline a call while it is ringing. That is not the same as an
        automatic text after a call rings out. Tradies miss calls because their hands are full, not because they saw the
        call and chose to decline it. A useful missed-call text has to work when you never touch the phone.
      </p>
      <p>
        Phone makers change these screens from time to time. Check the current behaviour on your own iPhone or Android
        before you rely on it for customers.
      </p>

      <h2>What an iPhone can do</h2>
      <p>
        On iPhone, you can decline an incoming call and send a message such as &quot;Can&apos;t talk now.&quot; That only
        works if you see the call and decline it. If the phone rings out in the ute, or you are up a ladder and never
        look at the screen, the caller gets no text. Focus modes can silence calls. They do not turn a missed call into a
        useful job enquiry.
      </p>
      <p>
        There is no built-in iPhone setting that texts every missed caller and asks for the suburb and the job. Shortcuts
        and third-party apps are limited by what iOS allows, and they often fail on the calls that matter: the ones you
        never answered.
      </p>

      <h2>What Android can do</h2>
      <p>
        Android varies by maker. Some phones let you reject a call with a message. Some can show a missed-call
        notification with a reply shortcut. A few apps offer missed-call auto replies. Those setups depend on
        permissions, battery settings, and whether the app is allowed to run in the background. A call that rings out can
        still slip through if the app was asleep or the phone blocked it.
      </p>
      <p>
        Even when an Android auto reply works, the default message is often too vague for a trade job. &quot;Sorry I
        missed your call&quot; does not get you the suburb, the problem, or a photo.
      </p>

      <h2>Why these miss calls that ring out</h2>
      <p>
        The calls you lose on site are usually the ones you never handled. The phone rang. You did not decline it. You
        did not send a reply. The caller waited, then rang the next tradie. A decline-to-reply button does not cover that
        case. Neither does a voicemail greeting that asks them to leave a message they may not bother to leave.
      </p>

      <h2>Call forwarding to a text-back line</h2>
      <p>
        A more reliable setup is call forwarding when you do not answer. The customer still rings your normal mobile.
        If you miss it, the call forwards and a short text goes back asking for the suburb and the job. You keep the
        number on the ute and the website. You ring back when you are free.
      </p>
      <p>
        That is what <Link href="/missed-call-text-back">missed call text back</Link> does. It does not answer with a
        robot voice. It gives the caller a simple way to tell you what they need. See also the other{' '}
        <Link href="/guides/quote-follow-up-templates">quote follow-up templates</Link> if the next job is already at
        quote stage.
      </p>
    </MarketingPage>
  )
}
