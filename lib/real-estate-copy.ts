/** Copy and sources for the /real-estate page. Keep every figure labelled. */

export const REAL_ESTATE_PATH = '/real-estate'

export const REAL_ESTATE_TITLE = 'Real Estate Back Office for Brisbane and SEQ | DANZUS'

export const REAL_ESTATE_DESCRIPTION =
  'Done-for-you admin for Moreton Bay, Brisbane and SEQ agencies. Maintenance follow-ups, enquiry replies and vendor updates, drafted for you to check.'

export const REAL_ESTATE_KICKER = 'MORETON BAY, BRISBANE & SEQ AGENCIES'

export const REAL_ESTATE_HEADLINE = 'Less admin. Faster replies. Same personal service.'

export const REAL_ESTATE_SUBHEAD =
  'Done-for-you back office for real estate agencies. We draft maintenance updates, enquiry replies and vendor notes in your wording, around the tools you already use.'

export const REAL_ESTATE_PRIMARY_CTA = 'Book a free admin check'

export const REAL_ESTATE_HEADER_CTA = 'Free admin check'

export const REAL_ESTATE_MICRO_COPY =
  'A short chat about where the week goes. Nothing goes out without your OK.'

export const REAL_ESTATE_FORM_PAGE = 'https://danzus.co/real-estate#demo'

export const REAL_ESTATE_ROLES = [
  'Principal',
  'Property manager',
  'Sales agent',
  'Admin',
  'Other',
] as const

export type RealEstateRole = (typeof REAL_ESTATE_ROLES)[number]

export const KOLMEO_SURVEY_URL =
  'https://kolmeo.com/blog/kolmeos-state-of-property-management-survey-sets-a-new-national-benchmark-for-the-industry'

export const REAPIT_SURVEY_URL =
  'https://www.reapit.com.au/post/why-maintenance-is-the-biggest-operational-bottleneck'

export const RTA_LAW_CHANGES_URL =
  'https://www.rta.qld.gov.au/news/2025/04/30/new-queensland-rental-laws-in-effect-from-1-may-2025-and-updated-rta-forms'

export const RTA_FORM_22_URL = 'https://www.rta.qld.gov.au/forms-resources/forms/rental-application-form-22'

export const RTA_APPLICATION_PROCESS_URL =
  'https://www.rta.qld.gov.au/before-renting/applying-for-a-rental-property/application-process'

export const ACMA_SPAM_URL = 'https://www.acma.gov.au/avoid-sending-spam'

export const REAL_ESTATE_PROBLEMS = [
  {
    title: 'Property management admin',
    body: 'Maintenance is the heavy part: sorting requests, chasing tradies, and keeping tenants and owners updated. We draft those updates for you to check.',
  },
  {
    title: 'Buyer and appraisal follow-up',
    body: 'Buyer and appraisal enquiries often land after hours, or as a missed call. A drafted reply can help the team follow up the same day. Whether a faster reply wins more listings is not proven, so treat that as a hope, not a result.',
  },
  {
    title: 'Open homes and vendor updates',
    body: 'After an open home, follow-up notes can be drafted for people who agreed to hear from you. Weekly vendor updates can be drafted the same way, for the agent to check before they go.',
  },
  {
    title: 'Rental enquiries',
    body: 'Rental applications in Queensland have to follow the Residential Tenancies Authority rules, including the standardised Form 22 process.',
  },
] as const

export const REAL_ESTATE_STEPS = [
  {
    title: 'We look at where the week goes.',
    line: 'A free admin check. A short chat about maintenance, enquiries and follow-ups. No need to hand over your files.',
  },
  {
    title: 'Set up alongside the tools you already use.',
    line: 'We work with your property management and CRM tools. We do not replace them. Drafts come back in your wording, and you check each one. Nothing goes out without your OK.',
  },
  {
    title: 'Start small, then review.',
    line: 'Begin with one person or one inbox. After a few weeks, we look at what saved time and what to change.',
  },
] as const

export const VALUE_EXAMPLE = {
  enquiries: 40,
  minutesEach: 6,
  hoursWeek: 4,
  hourly: 35,
  weeks: 48,
  yearly: 6720,
} as const
