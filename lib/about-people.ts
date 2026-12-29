/**
 * About cards for the homepage.
 *
 * Drop a real portrait at public/team/dan.jpg to replace the DJ monogram.
 * A later local contact can use public/team/kel.jpg with the same card.
 * Only Dan is listed for now.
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
    'Dan Johnson, founder of DANZUS (pronounced dans-us). Ex-RAAF, years on big construction and engineering projects, now builds AI systems for large companies.',
    'He started DANZUS so local tradies get paid on time and stop spending Fridays on paperwork.',
  ],
  linkedinHref: DAN_LINKEDIN_URL,
  linkedinLabel: 'Connect on LinkedIn',
}

/** Homepage cards. Add a second person here when a local contact is ready. */
export const ABOUT_PEOPLE: readonly AboutPerson[] = [DAN_JOHNSON]
