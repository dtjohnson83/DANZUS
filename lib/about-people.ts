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
  name: "Daniel 'Dan' Johnson",
  initials: 'DJ',
  role: 'Founder of DANZUS',
  photoFile: DAN_PHOTO_FILE,
  photoSrc: DAN_PHOTO_SRC,
  photoAlt: DAN_PHOTO_ALT,
  paragraphs: [
    "Daniel 'Dan' Johnson is the founder of DANZUS, pronounced dans-us.",
    'Dan is a lead engineer who builds and rolls out AI systems for large companies. He served in the Royal Australian Air Force until 2012. From 2013 to 2015 he worked QA/QC on the Chevron Wheatstone LNG project in Perth, so he knows how real worksites, specs and paperwork run.',
    'He is an Australian and US citizen, based in Folsom, California, with family roots in Brisbane, Queensland.',
    'He started DANZUS to take the same AI tools big companies pay for and set them up simply for small local crews and businesses, so they stop losing jobs to missed calls and paperwork.',
  ],
  linkedinHref: DAN_LINKEDIN_URL,
  linkedinLabel: 'Connect on LinkedIn',
}

/** Homepage cards. Add a second person here when a local contact is ready. */
export const ABOUT_PEOPLE: readonly AboutPerson[] = [DAN_JOHNSON]
