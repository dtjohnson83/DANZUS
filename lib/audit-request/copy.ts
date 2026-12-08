import { CONTACT_PHONE_DISPLAY } from '@/app/site'

/** Stable values stored on each request so the experiments can be measured apart. */
export const AUDIT_REQUEST_TYPES = ['free-audit', 'paid-report', 'gbp-99', 'gbp-199'] as const

export type AuditRequestType = (typeof AUDIT_REQUEST_TYPES)[number]

export const AUDIT_REQUEST_LABELS: Record<AuditRequestType, string> = {
  'free-audit': 'Free AI visibility audit',
  'paid-report': '$199 Are you in ChatGPT report',
  'gbp-99': '$99 Google Business Profile audit',
  'gbp-199': '$199 Google Business Profile tune-up',
}

/**
 * Future Stripe Payment Link for the one-time $199 Are you in ChatGPT report.
 * Leave this empty until a real link exists. An empty string keeps the button
 * on the saved request form. Do not invent a URL.
 */
export const ARE_YOU_IN_CHATGPT_REPORT_STRIPE_URL = ''

/**
 * Future Stripe Payment Link for the one-time $99 Google Business Profile audit.
 * Leave this empty until a real link exists.
 */
export const GBP_AUDIT_STRIPE_URL = ''

/**
 * Future Stripe Payment Link for the one-time $199 Google Business Profile tune-up.
 * Leave this empty until a real link exists.
 */
export const GBP_TUNE_UP_STRIPE_URL = ''

/** A real https link turns the pay button on. Anything else stays on the request form. */
export function futureStripeHref(url: string): string | null {
  if (!url.startsWith('https://')) return null
  try {
    const parsed = new URL(url)
    if (parsed.protocol !== 'https:') return null
    return parsed.toString()
  } catch {
    return null
  }
}

export const FREE_AUDIT_OFFER =
  "When your customers ask ChatGPT or Google who's the best in your trade near me, does your business come up? We'll check for free and send you a one-page report showing where you show up, who gets recommended instead, and the simple fixes that could help."

export const REPORT_CREDIT =
  'If you start Google and AI search at $199 a month, this $199 is credited. That covers the first month of the plan.'

export const REPORT_CHECKS = [
  {
    check: 'AI answers',
    detail:
      'ChatGPT, Google AI Overviews, Perplexity, and Claude are asked 3 to 5 real customer questions. Each answer is marked Named, Mentioned, or Not found.',
  },
  {
    check: 'Who gets named instead',
    detail: 'The top 3 competitors in those answers, and what they have that you do not.',
  },
  {
    check: 'Google Business Profile',
    detail: 'Whether it is claimed, whether it is complete, and whether anyone is posting.',
  },
  {
    check: 'Reviews',
    detail: 'Review count, star rating, and whether the owner replies.',
  },
  {
    check: 'Website content',
    detail: 'Plain pages for what you do, where you work, and who you are, plus a FAQ.',
  },
  {
    check: 'Can AI read the site',
    detail:
      'robots.txt is not blocking AI crawlers. The site is fast. The words are text, not pictures of text.',
  },
  {
    check: 'Details match',
    detail: 'Name, phone, and address match across the site, Google, Yelp, and Facebook.',
  },
  {
    check: 'Extras',
    detail: 'Business info markup on the site, and an llms.txt file if you have one.',
  },
] as const

export const AUDIT_REQUEST_SUCCESS =
  'Got it. Dan has the request and will email you. This form does not take a card, and it does not send a text.'

export const AUDIT_REQUEST_INVALID = `Check the name, business, website, city and state, trade, email, and request type. Phone is optional. Or call Dan at ${CONTACT_PHONE_DISPLAY}.`

export const AUDIT_REQUEST_RATE = `Too many requests from this network. Call Dan at ${CONTACT_PHONE_DISPLAY}.`

export const AUDIT_REQUEST_SAVE_ERROR = `We could not save that. Call Dan at ${CONTACT_PHONE_DISPLAY}.`

/** Visible heading. Only a saved request says it was received. */
export const AUDIT_HEADING_RECEIVED = 'Request received'

export const AUDIT_HEADING_NOT_SENT = 'Request not sent'

export const AUDIT_HEADING_OPEN = 'Request an audit'

export const AUDIT_REQUEST_HINT = 'This sends your request to Dan on this site. No text is sent from this form.'

export const AUDIT_FALLBACK_PAGE = 'https://danzus.co/ai-visibility-audit'

export function messageForAuditCode(code: string | undefined, ok: boolean): string {
  if (ok || code === 'saved') return AUDIT_REQUEST_SUCCESS
  if (code === 'invalid') return AUDIT_REQUEST_INVALID
  if (code === 'limited') return AUDIT_REQUEST_RATE
  return AUDIT_REQUEST_SAVE_ERROR
}

export function auditConfirmationView(status: string | undefined): {
  tone: 'ok' | 'problem' | 'info'
  heading: string
  message: string
} {
  if (status === 'saved') return { tone: 'ok', heading: AUDIT_HEADING_RECEIVED, message: AUDIT_REQUEST_SUCCESS }
  if (status === 'invalid') return { tone: 'problem', heading: AUDIT_HEADING_NOT_SENT, message: AUDIT_REQUEST_INVALID }
  if (status === 'limited') return { tone: 'problem', heading: AUDIT_HEADING_NOT_SENT, message: AUDIT_REQUEST_RATE }
  if (status === 'error') return { tone: 'problem', heading: AUDIT_HEADING_NOT_SENT, message: AUDIT_REQUEST_SAVE_ERROR }
  return { tone: 'info', heading: AUDIT_HEADING_OPEN, message: 'Use the audit form to send a request.' }
}
