export const ENTITY_STATEMENT =
  "DANZUS Back Office (pronounced dans-us) lines up polite overdue invoice follow-ups and written variation drafts for builders, sparkies, plumbers and concreters in Brisbane and South East Queensland. Quote drafts and missed-call text-back sit alongside that. Nothing goes out without the tradie's OK."

export const ABOUT_HREF = '/#about'

export const SERVICE_LINKS = [
  { href: '/missed-call-text-back', label: 'Missed call text back' },
  { href: '/quote-and-invoice-chasing', label: 'Quote follow-up and invoice chasing' },
  { href: '/tradie-websites', label: 'Tradie websites' },
  { href: '/tradie-software-audit', label: 'Tradie software audit' },
] as const

export const GUIDE_LINKS = [
  { href: '/guides/chase-unpaid-invoices-tradie', label: 'Chase unpaid invoices' },
  { href: '/guides/quote-follow-up-templates', label: 'Quote follow-up templates' },
  { href: '/guides/auto-reply-missed-calls-iphone-android', label: 'Auto reply to missed calls' },
] as const

export const AREA_LINKS = [
  { href: '/tradies', label: "Who it's for" },
  { href: '/brisbane-seq', label: 'Brisbane and SEQ' },
  { href: ABOUT_HREF, label: 'About' },
] as const

/** Short footer labels. Schema and llms.txt keep the longer SERVICE_LINKS names. */
export const FOOTER_OFFER_LINKS = [
  { href: '/quote-and-invoice-chasing', label: 'Chasing overdue invoices' },
  { href: '/quote-and-invoice-chasing#variations', label: 'Written variations' },
  { href: '/missed-call-text-back', label: 'Missed-call text back' },
  { href: '/tradie-websites', label: 'Tradie websites' },
] as const

export const FOOTER_GUIDE_LINKS = [
  { href: '/guides/chase-unpaid-invoices-tradie', label: 'Unpaid invoices' },
  { href: '/guides/quote-follow-up-templates', label: 'Quote templates' },
  { href: '/guides/auto-reply-missed-calls-iphone-android', label: 'Missed-call replies' },
] as const

export const FOOTER_SITE_LINKS = [
  { href: ABOUT_HREF, label: 'About' },
  { href: '/tradies', label: "Who it's for" },
  { href: '/brisbane-seq', label: 'Areas' },
] as const
