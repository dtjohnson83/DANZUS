export type CallRequest = {
  id: string
  name: string
  /** E.164 AU mobile, so Dan can text and so a later reply can match this number. */
  phone: string
  trade: string
  suburb: string
  /** Trade and suburb, kept so older notice templates still have a business line. */
  business: string
  email: string
  workflow: string
  message: string
  smsConsent: boolean
  pageUrl: string
  createdAt: string
  source?: 'real-estate'
  agency?: string
  role?: string
}

export type CallRequestStore = {
  save: (record: CallRequest) => Promise<void>
}
