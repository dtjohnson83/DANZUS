import { CONTACT_EMAIL, SITE_URL } from '@/app/site'
import {
  REAL_ESTATE_DESCRIPTION,
  REAL_ESTATE_PATH,
  REAL_ESTATE_TITLE,
} from '@/lib/real-estate-copy'

const businessId = `${SITE_URL}/#business`
const url = `${SITE_URL}${REAL_ESTATE_PATH}`

export function realEstateJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['Organization', 'ProfessionalService'],
        '@id': businessId,
        name: 'DANZUS Back Office',
        legalName: 'DANZUS Back Office',
        url: SITE_URL,
        email: CONTACT_EMAIL,
      },
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: REAL_ESTATE_TITLE,
        description: REAL_ESTATE_DESCRIPTION,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': businessId },
        inLanguage: 'en-AU',
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Real estate', item: url },
        ],
      },
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: 'DANZUS Back Office for real estate agencies',
        serviceType: 'Real estate agency back office',
        description: REAL_ESTATE_DESCRIPTION,
        provider: { '@id': businessId },
        areaServed: [
          { '@type': 'AdministrativeArea', name: 'Moreton Bay' },
          { '@type': 'City', name: 'Brisbane', containedInPlace: { '@type': 'State', name: 'Queensland' } },
          { '@type': 'AdministrativeArea', name: 'South East Queensland' },
        ],
        url,
      },
    ],
  }
}
