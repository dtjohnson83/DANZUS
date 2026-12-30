/**
 * Homepage facts in one place.
 *
 * CONTACT_EMAIL is the address already used on danzus.co. Change it here to
 * retarget the free-check form and every homepage mailto link.
 *
 * The US business line stays in these constants for Twilio, legal notices,
 * and existing tests. The Australia homepage leads with the free-check form and email.
 */
export const CONTACT_EMAIL = 'dan@danzus.co'

/** Business line. tel: link and schema use the constants below. */
export const CONTACT_PHONE_DISPLAY = '(916) 404-6129'
export const CONTACT_PHONE_TEL = 'tel:+19164046129'
export const CONTACT_PHONE_SMS = 'sms:+19164046129'
export const CONTACT_PHONE_SCHEMA = '+1-916-404-6129'

export const LINKEDIN_URL = 'https://linkedin.com/in/danjohnsondata'

/**
 * Mail-forwarding address for DANZUS Holdings LLC.
 * This is not a shop to visit.
 */
export const MAILING_STREET = '2108 N St #18348'
export const MAILING_LOCALITY = 'Sacramento'
export const MAILING_REGION = 'CA'
export const MAILING_POSTAL_CODE = '95816'
export const MAILING_ADDRESS_LINE = `${MAILING_STREET}, ${MAILING_LOCALITY}, ${MAILING_REGION} ${MAILING_POSTAL_CODE}`

export const PORTRAIT_SRC = '/dan-johnson.jpg'

export const SITE_URL = 'https://danzus.co'

export const BRAND_NAME = 'DANZUS Back Office'
export const BRAND_MARK = '/brand/qld-logo.png'
export const SAMPLE_MOBILE = '0491 570 156'
export const SERVICE_AREA_LABEL = 'Brisbane and South East Queensland'

/** Shared SMS disclosure for the free-check form, privacy, and terms. */
export const SMS_DISCLOSURE =
  'If you tick the SMS consent box, we send at most one confirmation text about your free check. Reply STOP to opt out. Reply HELP for help.'

/** Real estate free admin check form only. Names the sender for Spam Act identification. */
export const REAL_ESTATE_SMS_DISCLOSURE =
  'If you tick this box, DANZUS (Dan Johnson) may send you at most one confirmation text about your free admin check. Reply STOP to opt out. Reply HELP for help. Questions: dan@danzus.co. Consent is not a condition of the free check.'
