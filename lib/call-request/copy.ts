import { CONTACT_EMAIL } from '@/app/site'
import { HERO_COPY } from '@/lib/hero-copy'

/** Trades on the free-check form. The server rejects anything else. */
export const TRADES = ['Builder/Chippy', 'Electrician', 'Plumber', 'Concreter', 'Other'] as const

export type Trade = (typeof TRADES)[number]

/** Kept so older stored requests and tests can still name a workflow. */
export const WORKFLOWS = [
  'Missed-Call Text-Back',
  'Missed-call text-back',
  'Voice-Note to Quote',
  'Quote and invoice nudges',
  'Variation sign-off by text',
  'The full Back Office setup',
  'Not sure yet',
  'Free missed-call check',
] as const

export type Workflow = (typeof WORKFLOWS)[number]

export const CALL_REQUEST_PAGE = 'https://danzus.co/#demo'

export const CALL_REQUEST_SUCCESS = 'Dan will be in touch within one business day.'

export const CALL_REQUEST_SAVE_ERROR = `We couldn't save that. Email Dan at ${CONTACT_EMAIL}.`

export const CALL_REQUEST_INVALID = `Check the name, trade, suburb, and mobile. Use an Aussie mobile like 04xx xxx xxx. Or email Dan at ${CONTACT_EMAIL}.`

export const CALL_REQUEST_RATE = `Too many requests from this network. Email Dan at ${CONTACT_EMAIL}.`

export const CALL_REQUEST_HINT = 'Dan will be in touch within one business day.'

export const FORM_SUBMIT_LABEL = HERO_COPY.primaryCta

export const REAL_ESTATE_FORM_SUBMIT_LABEL = 'Book a free admin check'

export const REAL_ESTATE_FORM_INVALID = `Check the name, agency, role, suburb, and mobile. Use an Aussie mobile like 04xx xxx xxx. Or email Dan at ${CONTACT_EMAIL}.`

/** One text to the person who asked for a free check, and only after they ticked the box. */
export const REQUESTER_CALL_REQUEST_TEXT =
  'DANZUS: Dan got your free check request and will be in touch within one business day. Reply STOP to opt out.'

export type CallRequestCode = 'saved' | 'invalid' | 'limited' | 'error'

export function messageForCode(code: string | undefined, ok: boolean, realEstate = false): string {
  if (ok || code === 'saved') return CALL_REQUEST_SUCCESS
  if (code === 'invalid') return realEstate ? REAL_ESTATE_FORM_INVALID : CALL_REQUEST_INVALID
  if (code === 'limited') return CALL_REQUEST_RATE
  return CALL_REQUEST_SAVE_ERROR
}

export function confirmationView(status: string | undefined): {
  tone: 'ok' | 'problem' | 'info'
  message: string
} {
  if (status === 'saved') return { tone: 'ok', message: CALL_REQUEST_SUCCESS }
  if (status === 'invalid') return { tone: 'problem', message: CALL_REQUEST_INVALID }
  if (status === 'limited') return { tone: 'problem', message: CALL_REQUEST_RATE }
  if (status === 'error') return { tone: 'problem', message: CALL_REQUEST_SAVE_ERROR }
  return { tone: 'info', message: 'Use the form on the homepage to ask for a free overdue invoice check.' }
}
