'use client'

import Link from 'next/link'
import { FormEvent, useRef, useState } from 'react'
import {
  CALL_REQUEST_HINT,
  CALL_REQUEST_PAGE,
  CALL_REQUEST_SUCCESS,
  WORKFLOWS,
  messageForCode,
  type Workflow,
} from '@/lib/call-request/copy'
import { DEMO_TRY } from '@/lib/front-desk/terms'
import styles from './home.module.css'

export function ContactForm({
  defaultWorkflow = '',
  section = 'about',
  page = CALL_REQUEST_PAGE,
}: {
  defaultWorkflow?: Workflow | ''
  section?: string
  page?: string
}) {
  const [pending, setPending] = useState(false)
  const [state, setState] = useState<{ ok: true } | { ok: false; message: string } | null>(null)
  const pendingRef = useRef(false)

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (pendingRef.current || state?.ok) return
    const form = event.currentTarget
    const page = form.elements.namedItem('page')
    if (page instanceof HTMLInputElement) page.value = window.location.href
    pendingRef.current = true
    setPending(true)
    try {
      const response = await fetch('/api/call-request', {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      })
      const json = (await response.json().catch(() => null)) as { ok?: boolean; code?: string } | null
      if (json?.ok) setState({ ok: true })
      else setState({ ok: false, message: messageForCode(json?.code, false) })
    } catch {
      setState({ ok: false, message: messageForCode(undefined, false) })
    } finally {
      pendingRef.current = false
      setPending(false)
    }
  }

  return (
    <form className={styles.form} method="post" action="/api/call-request" onSubmit={onSubmit}>
      <div className={styles.formRow}>
        <label className={styles.field}>
          Name
          <input name="name" type="text" autoComplete="name" required maxLength={120} />
        </label>
        <label className={styles.field}>
          Business
          <input name="business" type="text" autoComplete="organization" required maxLength={160} />
        </label>
      </div>
      <div className={styles.formRow}>
        <label className={styles.field}>
          Email
          <input name="email" type="email" autoComplete="email" required maxLength={160} />
        </label>
        <div className={styles.phoneField}>
          <label className={styles.field}>
            Phone
            <input name="phone" type="tel" autoComplete="tel" inputMode="tel" required maxLength={40} />
          </label>
          <div className={styles.consent}>
            <input id="sms-consent" name="smsConsent" type="checkbox" value="yes" />
            <label htmlFor="sms-consent">
              I agree to receive at most one confirmation text from DANZUS Holdings LLC about this request. Msg and
              data rates may apply. Reply STOP to opt out. Consent is not a condition of purchase.{' '}
              <Link href="/privacy">Privacy</Link>
              {' · '}
              <Link href="/terms">Terms</Link>
            </label>
          </div>
        </div>
      </div>
      <label className={styles.field}>
        What should we start with?
        <select name="workflow" required defaultValue={defaultWorkflow}>
          <option value="" disabled>
            Choose one
          </option>
          {WORKFLOWS.map((workflow) => (
            <option key={workflow}>{workflow}</option>
          ))}
        </select>
      </label>
      <label className={styles.field}>
        Anything else? <span className={styles.optional}>(optional)</span>
        <textarea
          name="details"
          rows={4}
          maxLength={2000}
          placeholder="How leads come in today, and which one slips most often."
        />
      </label>
      <div className={styles.trap} aria-hidden="true">
        <label>
          Company website
          <input name="companyWebsite" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>
      <input type="hidden" name="page" value={page} />
      <button
        className={styles.primary}
        type="submit"
        disabled={pending || state?.ok === true}
        data-track="cta_click"
        data-track-label="Request a call back"
        data-track-section={section}
      >
        {pending ? 'Sending your request...' : state?.ok ? 'Request sent' : 'Request a call back'}
      </button>
      <div aria-live="polite">
        {state?.ok ? (
          <p className={styles.saved} role="status">
            {CALL_REQUEST_SUCCESS}
          </p>
        ) : state ? (
          <p className={styles.saveError} role="alert">
            {state.message}
          </p>
        ) : (
          <p className={styles.formHint}>{CALL_REQUEST_HINT}</p>
        )}
        <p className={styles.formHint}>{DEMO_TRY}</p>
      </div>
    </form>
  )
}
