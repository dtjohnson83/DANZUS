import { CONTACT_PHONE_DISPLAY } from '@/app/site'

/** Options on the contact form. The server rejects anything else. */
export const WORKFLOWS = [
  'Missed-call text-back',
  'A new website',
  'Google and AI search',
  'DANZUS Growth',
  'Website or Facebook lead response',
  'Quote follow-up',
  'A follow-up text you approve',
  'Google review requests',
  'Invoices, payment reminders, or sorting your email',
  'FAQ chat',
  'Not sure yet',
] as const

export type Workflow = (typeof WORKFLOWS)[number]

export const CALL_REQUEST_PAGE = 'https://danzus.co/#about'

export const CALL_REQUEST_SUCCESS = 'Got it. Dan will call you within one business day.'

export const CALL_REQUEST_SAVE_ERROR = `We could not save that. Call Dan at ${CONTACT_PHONE_DISPLAY}.`

export const CALL_REQUEST_INVALID = `Check the name, business, email, phone, and what we should start with. Or call Dan at ${CONTACT_PHONE_DISPLAY}.`

export const CALL_REQUEST_RATE = `Too many requests from this network. Call Dan at ${CONTACT_PHONE_DISPLAY}.`

export const CALL_REQUEST_HINT = 'This sends your request to Dan on this site. He will call you within one business day.'

/** One text to the person who asked for a call, and only after they checked the box. */
export const REQUESTER_CALL_REQUEST_TEXT =
  'DANZUS Holdings LLC: Dan got your request and will call you within one business day. Reply STOP to opt out. Msg & data rates may apply.'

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
  return { tone: 'info', message: 'Use the form on the homepage to request a call back.' }
}
