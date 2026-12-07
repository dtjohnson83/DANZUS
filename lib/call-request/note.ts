/** The note Dan receives. Same shape the form used to put in the email draft. */
export function contactLeadBody(input: {
  name: string
  business: string
  email: string
  phone: string
  workflow: string
  details: string
  smsConsent: boolean
}) {
  return [
    `Name: ${input.name}`,
    `Business: ${input.business}`,
    `Email: ${input.email}`,
    `Phone: ${input.phone || 'not provided'}`,
    `SMS consent: ${input.smsConsent ? 'yes' : 'no'}`,
    `First workflow: ${input.workflow}`,
    '',
    input.details || 'No extra details.',
  ].join('\n')
}
