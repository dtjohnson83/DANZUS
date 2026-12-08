import { SITE_URL } from '@/app/site'

export function nationalOfferJsonLd(input: {
  path: string
  name: string
  description: string
  serviceName: string
  serviceType: string
  offers: readonly { price: string; description: string }[]
  faqs: readonly { question: string; answer: string }[]
}) {
  const url = `${SITE_URL}${input.path}`
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: input.name,
        description: input.description,
        isPartOf: `${SITE_URL}/`,
        inLanguage: 'en-US',
      },
      {
        '@type': 'Service',
        name: input.serviceName,
        serviceType: input.serviceType,
        description: input.description,
        provider: { '@type': 'Organization', name: 'DANZUS Holdings LLC', url: SITE_URL },
        areaServed: { '@type': 'Country', name: 'United States' },
        url,
        ...(input.offers.length
          ? {
              offers: input.offers.map((offer) => ({
                '@type': 'Offer',
                priceCurrency: 'USD',
                price: offer.price,
                description: offer.description,
              })),
            }
          : {}),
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
    ],
  }
}
