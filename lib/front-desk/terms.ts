/**
 * Front Desk terms Daniel approved on December 7, 2026.
 * One source for the public menu, so the pages do not drift.
 */

export const TEXT_BACK_TERMS =
  'Missed-call text-back is $99 a month after a free 14-day pilot. No card needed. No setup fee. Month to month. The 14 days start when customer texts can go out. It does not become a paid plan unless you say yes in writing. That is the founding client price. After 3 to 5 happy founding clients, new shops pay $149 a month. Founding clients who start at $99 keep $99.'

export const FRONT_DESK_PRICE =
  'Front Desk is $99 a month after the pilot. No setup fee. Month to month. Cancel any time. That is the founding client price. If you start at $99, that price stays for as long as you keep the plan without a break. After 3 to 5 happy founding clients, new shops pay $149 a month. Founding clients who start at $99 keep $99.'

export const ALSO_AVAILABLE =
  'A website is $1,500 plus $49 a month for hosting and small edits. Google + AI search is $199 a month. DANZUS Growth is $299 a month and includes Front Desk, Google + AI search, and hosting. With a 6-month commitment, the website is $750. If you cancel before month 6, the website is $1,500 and we bill the other $750.'

/**
 * Quoted by text when a caller asks the price. Kept short so the full menu
 * still fits in one text. The site and the terms page carry the longer version,
 * including when the 14 days start.
 */
export const SMS_TEXT_BACK_DETAIL =
  '$99 a month after a free 14-day pilot. No card. No setup fee. Month to month. Paid only after a written yes. Founders keep $99. Later shops pay $149 a month.'

export const PILOT_STEPS = [
  'You request a call back, or you call or text Dan at (916) 404-6129.',
  'On a short call, we go through your number, hours, service area, and the wording you want.',
  'We register your business for texting and set up forwarding on your line. You test it with us before any real customer is texted.',
  'The 14 days start when texts can actually go out to customers, not on the day you sign up. Carrier registration often takes a few days, and sometimes up to two weeks. If texts are not ready yet, the clock does not run.',
  'During the 14 days, missed callers get your text, and you get the alerts.',
  'Near the end, Dan walks you through what happened. If you want to keep it, you say yes in writing (email is fine) and it becomes $99 a month. If you say no, we turn it off. It does not become a paid plan on its own.',
] as const

/** Honest demo. A hang-up after voicemail starts does not send the text. */
export const DEMO_TRY =
  'Call (916) 404-6129 and hang up before anyone answers. You will get a text back. Voicemail does not send the text.'

export const FRONT_DESK_PATHS = {
  plumber: '/front-desk',
  receptionist: '/ai-receptionist',
  hvac: '/hvac-answering-service',
  plumberAnswering: '/plumber-answering-service',
} as const
