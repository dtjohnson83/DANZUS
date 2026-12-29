import { BRAND_NAME, CONTACT_EMAIL, LINKEDIN_URL, SITE_URL } from '@/app/site'
import { ENTITY_STATEMENT, SERVICE_LINKS } from '@/lib/entity'
import { HERO_COPY } from '@/lib/hero-copy'

export const HOME_TITLE = 'Back Office for Brisbane Tradies: Invoice Follow-Up | DANZUS'

export const HOME_DESCRIPTION =
  'Done-for-you back office for Brisbane and SEQ tradies. Overdue invoice chasing, quote follow-ups, and after-hours admin, with Xero, MYOB and QuickBooks.'

export const SERVICE_AREA = [
  'Brisbane',
  'Logan City',
  'Ipswich',
  'City of Moreton Bay',
  'Redland City',
  'Gold Coast',
  'Sunshine Coast',
  'South East Queensland',
] as const

export const COST_FAQ_ANSWER =
  'One-off setup is A$1,500 to A$2,500, paid 50/50. Monthly care is A$500 to A$750 a month as one flat fee. No lock-in. Cancel any time. You pay your own tool subscriptions separately. Not happy in the first 60 days? Tell us and your next month is free.'

export const FAQS = [
  {
    question: 'What does the free overdue invoice check cover?',
    answer:
      'A quick chat about how you follow up late invoices and quotes. We line up polite follow-ups in your words. You check each one before it goes out.',
  },
  {
    question: 'Do you send reminders without me?',
    answer: 'No. We line up the follow-ups. You check each one before it goes out.',
  },
  {
    question: 'Does this guarantee I get paid?',
    answer: 'No. Payment still depends on the customer.',
  },
  {
    question: 'Do I need new software?',
    answer: 'No. It works with Xero, MYOB and QuickBooks. We never replace your accounting or compliance tools.',
  },
  {
    question: 'How do I start?',
    answer: 'Get the free check. Tell us your name, trade, suburb and mobile, and Dan gets back to you within one business day.',
  },
  {
    question: 'What does it cost?',
    answer: COST_FAQ_ANSWER,
  },
] as const

const businessId = `${SITE_URL}/#business`
const personId = `${SITE_URL}/#dan-johnson`

function areaServed() {
  return SERVICE_AREA.map((name) =>
    name === 'South East Queensland'
      ? { '@type': 'AdministrativeArea', name }
      : { '@type': 'City', name, containedInPlace: { '@type': 'State', name: 'Queensland' } },
  )
}

function businessNode() {
  return {
    '@type': ['Organization', 'ProfessionalService'],
    '@id': businessId,
    name: BRAND_NAME,
    alternateName: ['DANZUS', 'Danzus Back Office'],
    legalName: 'DANZUS Back Office',
    url: SITE_URL,
    image: `${SITE_URL}/danzus-mark.svg`,
    logo: `${SITE_URL}/danzus-mark.svg`,
    email: CONTACT_EMAIL,
    description: ENTITY_STATEMENT,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Brisbane',
      addressRegion: 'QLD',
      addressCountry: 'AU',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      email: CONTACT_EMAIL,
      contactType: 'customer service',
      areaServed: 'AU',
      availableLanguage: 'English',
    },
    areaServed: areaServed(),
    knowsAbout: [
      'tradie back office',
      'overdue invoice follow-up',
      'quote follow-up',
      'Xero',
      'MYOB',
      'QuickBooks',
    ],
    founder: { '@id': personId },
    sameAs: [LINKEDIN_URL],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'DANZUS Back Office services',
      itemListElement: SERVICE_LINKS.map((item) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: item.label,
          url: `${SITE_URL}${item.href}`,
        },
      })),
    },
  }
}

function personNode() {
  return {
    '@type': 'Person',
    '@id': personId,
    name: 'Dan Johnson',
    url: LINKEDIN_URL,
    jobTitle: 'Founder',
    email: CONTACT_EMAIL,
    worksFor: { '@id': businessId },
    sameAs: [LINKEDIN_URL],
  }
}

function faqNode() {
  return {
    '@type': 'FAQPage',
    '@id': `${SITE_URL}/#faq`,
    url: `${SITE_URL}/#faq`,
    mainEntity: FAQS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  }
}

export function siteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      businessNode(),
      personNode(),
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: BRAND_NAME,
        url: SITE_URL,
        description: ENTITY_STATEMENT,
        publisher: { '@id': businessId },
        inLanguage: 'en-AU',
      },
      {
        '@type': 'WebPage',
        '@id': `${SITE_URL}/#webpage`,
        url: `${SITE_URL}/`,
        name: HOME_TITLE,
        description: ENTITY_STATEMENT,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': businessId },
        inLanguage: 'en-AU',
      },
      faqNode(),
    ],
  }
}

/** Legacy US offer exports kept so quarantined routes still typecheck. */
export const AI_HELP_PATH = '/us/small-business-ai-help'
export const AI_HELP_TITLE = HOME_TITLE
export const AI_HELP_DESCRIPTION = HOME_DESCRIPTION
export const AI_HELP_FAQS = FAQS
export const NATIONAL_OFFERS: Array<{ name: string; description: string; anchor: string }> = []
export const PACKAGE_SERVICES = SERVICE_LINKS.map((item) => ({
  name: item.label,
  description: item.label,
  anchor: item.href,
}))

export function aiHelpPageJsonLd() {
  return siteJsonLd()
}

export { HERO_COPY }
