import type { Metadata } from 'next'
import Link from 'next/link'
import { MarketingPage } from '../MarketingPage'
import { marketingJsonLd, pageMetadata } from '@/lib/page-schema'

const PATH = '/tradie-websites'
const TITLE = 'Tradie Websites Brisbane with Job Intake Form | DANZUS'
const DESCRIPTION =
  'Clean websites for Brisbane and SEQ tradies, with a Smart Job Intake form so quote requests arrive with photos and details. Google and AI search setup included.'

const FAQS = [
  {
    question: 'What should a tradie website include?',
    answer:
      'Your services, the areas you cover, photos of real work, reviews, a click-to-call button and a simple job request form.',
  },
  {
    question: 'Do I own my website?',
    answer: 'Yes. The domain and content are yours.',
  },
  {
    question: 'Will a website get me to the top of Google?',
    answer:
      'No one can promise that. A clear site with correct business details, service pages and reviews gives you a better chance of showing up locally and in AI answers.',
  },
  {
    question: 'Can you fix my Google Business Profile?',
    answer: 'Yes. We tidy categories, services, service areas, photos and contact details.',
  },
] as const

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH, index: false })

export default function TradieWebsitesPage() {
  const jsonLd = marketingJsonLd({
    path: PATH,
    title: TITLE,
    description: DESCRIPTION,
    faqs: FAQS,
    crumbs: [
      { name: 'Home', path: '/' },
      { name: 'Tradie websites', path: PATH },
    ],
    serviceType: 'Tradie websites',
  })

  return (
    <MarketingPage
      kicker="Tradie websites"
      title="Tradie websites built for Brisbane and SEQ"
      crumbs={[
        { name: 'Home', href: '/' },
        { name: 'Tradie websites', href: PATH },
      ]}
      faqs={FAQS}
      jsonLd={jsonLd}
    >
      <p>A simple, fast website that makes it easy for locals to call or send a job request with photos and details.</p>

      <h2>Smart Job Intake form</h2>
      <p>
        The form asks for the job, the suburb, photos and timing. Requests land with you, so you can quote from the
        details instead of chasing them later.
      </p>

      <h2>Google and AI search setup</h2>
      <p>
        We keep business details consistent, add service pages, tidy the Google Business Profile, and publish a sitemap
        and llms.txt so search and AI tools can read the site.
      </p>

      <h2>Review requests</h2>
      <p>After the job, a polite text can ask the customer for a Google review.</p>

      <h2>Missed-call text-back can be added</h2>
      <p>
        If calls still go unanswered on site, <Link href="/missed-call-text-back">missed call text back</Link> can sit
        with the website.
      </p>
      <p>
        Related: <Link href="/tradie-software-audit">tradie software audit</Link> and{' '}
        <Link href="/tradies">who it&apos;s for</Link>.
      </p>
    </MarketingPage>
  )
}
