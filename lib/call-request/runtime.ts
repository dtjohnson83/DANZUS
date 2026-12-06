import { deliverCallRequest, sendCallRequestEmail, type DeliverDeps } from '@/lib/call-request/notify'
import type { CallRequest } from '@/lib/call-request/types'
import { blobLeadStore } from '@/lib/lead-flow/blob-store'
import { clientById } from '@/lib/lead-flow/registry'
import { sendTwilioSms } from '@/lib/lead-flow/twilio'

/**
 * Texts use the same DANZUS number as /api/twilio/voice and /api/twilio/sms.
 * CALL_REQUEST_SMS must be "1" and the Twilio credentials must be set.
 * A pending A2P campaign, or any send error, must not change the saved request.
 */
export function deliveryDeps(): DeliverDeps {
  const client = clientById('danzus')
  const accountSid = process.env.TWILIO_ACCOUNT_SID ?? ''
  const authToken = process.env.TWILIO_AUTH_TOKEN ?? ''
  const smsEnabled = process.env.CALL_REQUEST_SMS === '1' && Boolean(accountSid) && Boolean(authToken) && Boolean(client)
  return {
    sendEmail: sendCallRequestEmail,
    sendSms: (message) =>
      sendTwilioSms({
        accountSid,
        authToken,
        to: message.to,
        from: message.from,
        body: message.body,
      }),
    smsEnabled,
    ownerPhone: client?.ownerPhone ?? '',
    fromNumber: client?.twilioNumber ?? '',
    optedOut: async (phone) => {
      if (!client) return true
      try {
        const lead = await blobLeadStore.get(client.id, phone)
        return Boolean(lead?.optedOut)
      } catch (error) {
        console.error('Could not check text opt-out before a call request text')
        console.error(error)
        return true
      }
    },
  }
}

export async function deliverSavedCallRequest(record: CallRequest): Promise<void> {
  await deliverCallRequest(record, deliveryDeps())
}
