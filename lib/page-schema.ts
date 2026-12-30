import { CONTACT_EMAIL, LINKEDIN_URL, SITE_URL } from '@/app/site'
import { ENTITY_STATEMENT } from '@/lib/entity'

const businessId = `${SITE_URL}/#business`
const personId = `${SITE_URL}/#dan-johnson`

export type FaqItem = { question: string; answer: string }

export function pageMetadata(input: {
  title: string
  description: string
  path: string
  index?: boolean
}) {
  const index = input.index !== false
  return {
    title: { absolute: input.title },
    description: input.description,
    alternates: { canonical: input.path },
    robots: index
      ? { index: true, follow: true }
      : { index: false, follow: false, googleBot: { index: false, follow: false } },
    openGraph: {
      type: 'website' as const,
      locale: 'en_AU',
      url: `${SITE_URL}${input.path}`,
      siteName: 'DANZUS Back Office',
      title: input.title,
      description: input.description,
      images: [{ url: '/og-home.png', width: 1200, height: 630, alt: 'DANZUS Back Office for Brisbane tradies' }],
    },
    twitter: {
      card: 'summary_large_image' as const,
      title: input.title,
      description: input.description,
      images: ['/og-home.png'],
    },
  }
}

export function marketingJsonLd(input: {
  path: string
  title: string
  description: string
  faqs: readonly FaqItem[]
  crumbs: Array<{ name: string; path: string }>
  serviceType?: string
  article?: { datePublished: string; dateModified: string }
}) {
  const url = `${SITE_URL}${input.path}`
  const graph: Array<Record<string, unknown>> = [
    {
      '@type': ['Organization', 'ProfessionalService'],
      '@id': businessId,
      name: 'DANZUS Back Office',
      legalName: 'DANZUS Back Office',
      url: SITE_URL,
      email: CONTACT_EMAIL,
      description: ENTITY_STATEMENT,
    },
    {
      '@type': 'Person',
      '@id': personId,
      name: 'Dan Johnson',
      jobTitle: 'Founder',
      url: LINKEDIN_URL,
    },
    {
      '@type': input.article ? 'Article' : 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: input.title,
      description: input.description,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': businessId },
      inLanguage: 'en-AU',
      ...(input.article
        ? {
            headline: input.title,
            datePublished: input.article.datePublished,
            dateModified: input.article.dateModified,
            author: { '@id': personId },
            publisher: { '@id': businessId },
          }
        : {}),
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: input.crumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.name,
        item: `${SITE_URL}${crumb.path === '/' ? '/' : crumb.path}`,
      })),
    },
    {
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      url: `${url}#faq`,
      mainEntity: input.faqs.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    },
  ]

  if (input.serviceType) {
    graph.push({
      '@type': 'Service',
      '@id': `${url}#service`,
      name: input.serviceType,
      serviceType: input.serviceType,
      description: input.description,
      provider: { '@id': businessId },
      areaServed: { '@type': 'AdministrativeArea', name: 'South East Queensland' },
      url,
    })
  }

  return { '@context': 'https://schema.org', '@graph': graph }
}
