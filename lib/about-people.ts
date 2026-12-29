/**
 * About cards for the homepage.
 *
 * Dan uses the portrait at public/team/dan.jpg.
 * Shane and the local team use a text-only card, never a photo.
 */

export const DAN_PHOTO_FILE = 'team/dan.jpg'
export const DAN_PHOTO_SRC = '/team/dan.jpg'
export const DAN_PHOTO_ALT = 'Dan Johnson, founder of DANZUS'
export const DAN_LINKEDIN_URL = 'https://www.linkedin.com/in/danjohnsondata'

export type AboutPerson = {
  id: string
  name: string
  initials: string
  role: string
  photoFile: string
  photoSrc: string
  photoAlt: string
  paragraphs: readonly string[]
  linkedinHref?: string
  linkedinLabel?: string
  plate?: boolean
}

export const DAN_JOHNSON: AboutPerson = {
  id: 'dan-johnson',
  name: 'Dan Johnson',
  initials: 'DJ',
  role: 'Founder of DANZUS',
  photoFile: DAN_PHOTO_FILE,
  photoSrc: DAN_PHOTO_SRC,
  photoAlt: DAN_PHOTO_ALT,
  paragraphs: [
    'Ex-RAAF, with a QA/QC background on oil and gas projects. Builds AI back-office systems.',
  ],
  linkedinHref: DAN_LINKEDIN_URL,
  linkedinLabel: 'Connect on LinkedIn',
}

export const SHANE_AND_TEAM: AboutPerson = {
  id: 'shane-coffey',
  name: 'Shane Coffey and local team',
  initials: 'SC',
  role: 'Brisbane partner',
  photoFile: '',
  photoSrc: '',
  photoAlt: 'Shane Coffey and local team plate',
  paragraphs: [
    'Brisbane carpenter, first client and local partner, backed by our local team in Brisbane.',
  ],
  plate: true,
}

export const ABOUT_PEOPLE: readonly AboutPerson[] = [DAN_JOHNSON, SHANE_AND_TEAM]
