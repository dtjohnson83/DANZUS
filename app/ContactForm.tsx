'use client'

import Link from 'next/link'
import { FormEvent, useRef, useState } from 'react'
import { isAuMobile } from '@/lib/call-request/au-mobile'
import {
  CALL_REQUEST_HINT,
  CALL_REQUEST_INVALID,
  CALL_REQUEST_PAGE,
  CALL_REQUEST_SUCCESS,
  FORM_SUBMIT_LABEL,
  TRADES,
  messageForCode,
} from '@/lib/call-request/copy'
import { SMS_DISCLOSURE } from './site'
import styles from './au.module.css'

export function ContactForm({
  section = 'demo',
  page = CALL_REQUEST_PAGE,
}: {
  defaultWorkflow?: string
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
    const phoneField = form.elements.namedItem('phone')
    const phone = phoneField instanceof HTMLInputElement ? phoneField.value : ''
    if (!isAuMobile(phone)) {
      setState({ ok: false, message: CALL_REQUEST_INVALID })
      return
    }
    const pageField = form.elements.namedItem('page')
    if (pageField instanceof HTMLInputElement) pageField.value = window.location.href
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
          Trade
          <select name="trade" required defaultValue="">
            <option value="" disabled>
              Choose one
            </option>
            {TRADES.map((trade) => (
              <option key={trade}>{trade}</option>
            ))}
          </select>
        </label>
      </div>
      <div className={styles.formRow}>
        <label className={styles.field}>
          Suburb
          <input name="suburb" type="text" autoComplete="address-level2" required maxLength={80} />
        </label>
        <label className={styles.field}>
          Mobile
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            required
            maxLength={40}
            placeholder="04xx xxx xxx"
          />
        </label>
      </div>
      <div className={styles.consent}>
        <input id="sms-consent" name="smsConsent" type="checkbox" value="yes" />
        <label htmlFor="sms-consent">
          {SMS_DISCLOSURE} Consent is not a condition of the free check.{' '}
          <Link href="/privacy">Privacy</Link>
          {' · '}
          <Link href="/terms">Terms</Link>
        </label>
      </div>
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
        data-track-label={FORM_SUBMIT_LABEL}
        data-track-section={section}
      >
        {pending ? 'Sending your request...' : state?.ok ? 'Request sent' : FORM_SUBMIT_LABEL}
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
      </div>
    </form>
  )
}
