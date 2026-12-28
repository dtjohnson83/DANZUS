import { CONTACT_EMAIL } from '@/app/site'

/** Options on the contact form. The server rejects anything else. */
export const WORKFLOWS = [
  'Missed-Call Text-Back',
  'Missed-call text-back',
  'Voice-Note to Quote',
  'Quote and invoice nudges',
  'Variation sign-off by text',
  'The full Back Office setup',
  'Not sure yet',
] as const

export type Workflow = (typeof WORKFLOWS)[number]

export const CALL_REQUEST_PAGE = 'https://danzus.co/#demo'

export const CALL_REQUEST_SUCCESS = 'Got it. Dan will be in touch within one business day to book the 2-minute demo.'

export const CALL_REQUEST_SAVE_ERROR = `We could not save that. Email Dan at ${CONTACT_EMAIL}.`

export const CALL_REQUEST_INVALID = `Check the name, business, email, phone, and what we should start with. Or email Dan at ${CONTACT_EMAIL}.`

export const CALL_REQUEST_RATE = `Too many requests from this network. Email Dan at ${CONTACT_EMAIL}.`

export const CALL_REQUEST_HINT = 'This sends your demo request to Dan. He will reply within one business day.'

/** One text to the person who asked for a demo, and only after they checked the box. */
export const REQUESTER_CALL_REQUEST_TEXT =
  'DANZUS Holdings LLC: Dan got your demo request and will be in touch within one business day. Reply STOP to opt out. Msg and data rates may apply.'

export type CallRequestCode = 'saved' | 'invalid' | 'limited' | 'error'

export function messageForCode(code: string | undefined, ok: boolean): string {
  if (ok || code === 'saved') return CALL_REQUEST_SUCCESS
  if (code === 'invalid') return CALL_REQUEST_INVALID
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
  return { tone: 'info', message: 'Use the form on the homepage to book a 2-minute demo.' }
}
