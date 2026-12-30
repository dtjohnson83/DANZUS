/** The note Dan receives. Same shape the form used to put in the email draft. */
export function contactLeadBody(input: {
  name: string
  business: string
  email: string
  phone: string
  workflow: string
  details: string
  smsConsent: boolean
  trade?: string
  suburb?: string
  source?: string
  agency?: string
  role?: string
}) {
  if (input.source === 'real-estate') {
    return [
      `Name: ${input.name}`,
      `Agency: ${input.agency || input.business}`,
      `Role: ${input.role || input.trade || 'not provided'}`,
      `Suburb: ${input.suburb || 'not provided'}`,
      `Mobile: ${input.phone || 'not provided'}`,
      `SMS consent: ${input.smsConsent ? 'yes' : 'no'}`,
      `Request: ${input.workflow}`,
      'Source: real-estate',
      '',
      input.details || 'No extra details.',
    ].join('\n')
  }
  return [
    `Name: ${input.name}`,
    `Trade: ${input.trade || input.business}`,
    `Suburb: ${input.suburb || 'not provided'}`,
    `Mobile: ${input.phone || 'not provided'}`,
    `SMS consent: ${input.smsConsent ? 'yes' : 'no'}`,
    `Request: ${input.workflow}`,
    '',
    input.details || 'No extra details.',
  ].join('\n')
}
