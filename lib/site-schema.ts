import { BRAND_MARK, BRAND_NAME, CONTACT_EMAIL, LINKEDIN_URL, SITE_URL } from '@/app/site'

export const HOME_TITLE = 'DANZUS Back Office for Brisbane and SEQ trades | danzus.co'

export const HOME_DESCRIPTION =
  'DANZUS Back Office helps Brisbane and South East Queensland builders, sparkies, plumbers and concreters get off the tools by 5. Missed-call texts go out when you cannot answer. Quotes, invoice nudges, and variations wait for your OK. Book a demo.'

export const SERVICE_AREA = [
  'Brisbane',
  'Paddington',
  'Chermside',
  'Redcliffe',
  'North Lakes',
  'South East Queensland',
] as const

export const FAQS = [
  {
    question: 'What does it cost?',
    answer:
      'A part-time office hire at A$3,500 a month is A$42,000 a year. Add 12% super ($5,040) and that is A$47,040 a year, before recruitment and leave. Founding Brisbane clients get a flat monthly rate confirmed on the call.',
  },
  {
    question: 'How long does setup take?',
    answer:
      'Setup is one 45-minute walkthrough of how you quote and chase today. Dan does it on a live screen share, using the phone, email, and job tools you already have.',
  },
  {
    question: 'Does anything go to a client without me?',
    answer:
      'Only the short missed-call text goes out when you cannot answer. Quotes, variations, and invoice reminders wait until you check them and tap send.',
  },
  {
    question: 'Do I need new software?',
    answer:
      'No. It sits with Xero, ServiceM8, Tradify, email, and SMS. You check drafts on the phone already in your pocket.',
  },
  {
    question: 'Which trades is this for?',
    answer:
      'Owner-operators who still quote at night after a day on site. The work is missed calls, quotes, invoice chasing, and written extras.',
  },
  {
    question: 'How do I start?',
    answer:
      'Send details on the form, or email dan@danzus.co. Dan replies within one business day and books a live screen share.',
  },
] as const

const businessId = `${SITE_URL}/#business`
const personId = `${SITE_URL}/#dan-johnson`

function areaServed() {
  return [
    { '@type': 'City', name: 'Brisbane', containedInPlace: { '@type': 'State', name: 'Queensland' } },
    { '@type': 'AdministrativeArea', name: 'South East Queensland' },
    ...SERVICE_AREA.filter((name) => name !== 'Brisbane' && name !== 'South East Queensland').map((name) => ({
      '@type': 'Place',
      name,
      containedInPlace: { '@type': 'City', name: 'Brisbane' },
    })),
  ]
}

function businessNode() {
  return {
    '@type': ['Organization', 'LocalBusiness', 'ProfessionalService'],
    '@id': businessId,
    name: BRAND_NAME,
    legalName: 'DANZUS Holdings LLC',
    url: SITE_URL,
    image: `${SITE_URL}${BRAND_MARK}`,
    logo: `${SITE_URL}${BRAND_MARK}`,
    email: CONTACT_EMAIL,
    description: HOME_DESCRIPTION,
    priceRange: '$$',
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
    founder: { '@id': personId },
    sameAs: [LINKEDIN_URL],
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

const SERVICES = [
  {
    name: 'Missed-Call Text-Back',
    description:
      'When you miss a call on site, a short text goes back straight away to grab the suburb and job details while your hands are full.',
    anchor: '#workflows',
  },
  {
    name: 'Voice-Note to Quote From the Ute',
    description:
      'A 20-second voice note from the ute becomes an itemised quote with 10% GST in minutes. You approve it before it goes out.',
    anchor: '#workflows',
  },
  {
    name: 'Quote and Overdue Invoice Nudges',
    description:
      'Polite Day 4 quote check-ins and Day 7 and Day 14 overdue invoice reminders, drafted for you to send.',
    anchor: '#workflows',
  },
  {
    name: 'Written Variation Sign-Off by Text',
    description:
      'Log on-site extras and get a written YES by SMS before starting the extra work.',
    anchor: '#workflows',
  },
] as const

function serviceNode(service: (typeof SERVICES)[number]) {
  return {
    '@type': 'Service',
    '@id': `${SITE_URL}/#service-${service.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
    name: service.name,
    description: service.description,
    serviceType: service.name,
    provider: { '@id': businessId },
    areaServed: areaServed(),
    url: `${SITE_URL}/${service.anchor}`,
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
        description: HOME_DESCRIPTION,
        publisher: { '@id': businessId },
        inLanguage: 'en-AU',
      },
      {
        '@type': 'WebPage',
        '@id': `${SITE_URL}/#webpage`,
        url: `${SITE_URL}/`,
        name: HOME_TITLE,
        description: HOME_DESCRIPTION,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': businessId },
        inLanguage: 'en-AU',
      },
      ...SERVICES.map((service) => serviceNode(service)),
      faqNode(),
    ],
  }
}

/** Legacy US offer exports kept so older routes still typecheck if hit during redirect. */
export const AI_HELP_PATH = '/small-business-ai-help'
export const AI_HELP_TITLE = HOME_TITLE
export const AI_HELP_DESCRIPTION = HOME_DESCRIPTION
export const AI_HELP_FAQS = FAQS
export const NATIONAL_OFFERS: Array<(typeof SERVICES)[number]> = []
export const PACKAGE_SERVICES = SERVICES

export function aiHelpPageJsonLd() {
  return siteJsonLd()
}
