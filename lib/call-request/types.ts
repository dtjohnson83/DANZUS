export type CallRequest = {
  id: string
  name: string
  /** E.164, so Dan can call and so a later text can match this number. */
  phone: string
  business: string
  email: string
  workflow: string
  message: string
  smsConsent: boolean
  pageUrl: string
  createdAt: string
}

export type CallRequestStore = {
  save: (record: CallRequest) => Promise<void>
}
