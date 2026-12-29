export const ENTITY_STATEMENT =
  'DANZUS Back Office is a done-for-you back office for Brisbane and SEQ tradies. We take overdue invoice chasing, quote follow-ups, and after-hours admin off the tools so tradies can knock off on time.'

export const ABOUT_HREF = '/#about'
export const HOW_HREF = '/#how-it-works'
export const PRICING_HREF = '/#pricing'

export const SERVICE_LINKS = [
  { href: '/quote-and-invoice-chasing', label: 'Quote follow-up and invoice chasing' },
] as const

export const GUIDE_LINKS = [
  { href: '/guides/chase-unpaid-invoices-tradie', label: 'Chase unpaid invoices' },
  { href: '/guides/quote-follow-up-templates', label: 'Quote follow-up templates' },
] as const

export const AREA_LINKS = [
  { href: '/tradies', label: "Who it's for" },
  { href: '/brisbane-seq', label: 'Brisbane and SEQ' },
  { href: ABOUT_HREF, label: "Who's behind it" },
] as const

export const FOOTER_OFFER_LINKS = [
  { href: '/quote-and-invoice-chasing', label: 'Invoice chasing and quote follow-ups' },
] as const

export const FOOTER_GUIDE_LINKS = [
  { href: '/guides/chase-unpaid-invoices-tradie', label: 'Unpaid invoices' },
  { href: '/guides/quote-follow-up-templates', label: 'Quote templates' },
] as const

export const FOOTER_SITE_LINKS = [
  { href: HOW_HREF, label: 'How it works' },
  { href: PRICING_HREF, label: 'Pricing' },
  { href: ABOUT_HREF, label: "Who's behind it" },
] as const
