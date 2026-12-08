'use client'

import Link from 'next/link'
import { FormEvent, useRef, useState } from 'react'
import {
  AUDIT_REQUEST_HINT,
  AUDIT_REQUEST_LABELS,
  AUDIT_REQUEST_SUCCESS,
  messageForAuditCode,
  type AuditRequestType,
} from '@/lib/audit-request/copy'
import home from './home.module.css'

export function AuditRequestForm({
  types,
  defaultType,
  section,
  page,
  submitLabel,
}: {
  types: readonly AuditRequestType[]
  defaultType: AuditRequestType | ''
  section: string
  page: string
  submitLabel: string
}) {
  const [pending, setPending] = useState(false)
  const [state, setState] = useState<{ ok: true } | { ok: false; message: string } | null>(null)
  const pendingRef = useRef(false)

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (pendingRef.current || state?.ok) return
    const form = event.currentTarget
    const pageField = form.elements.namedItem('page')
    if (pageField instanceof HTMLInputElement) pageField.value = window.location.href
    pendingRef.current = true
    setPending(true)
    try {
      const response = await fetch('/api/audit-request', {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      })
      const json = (await response.json().catch(() => null)) as { ok?: boolean; code?: string } | null
      if (json?.ok) setState({ ok: true })
      else setState({ ok: false, message: messageForAuditCode(json?.code, false) })
    } catch {
      setState({ ok: false, message: messageForAuditCode(undefined, false) })
    } finally {
      pendingRef.current = false
      setPending(false)
    }
  }

  return (
    <form className={home.form} method="post" action="/api/audit-request" onSubmit={onSubmit}>
      <label className={home.field}>
        Request
        <select name="requestType" required defaultValue={defaultType}>
          {defaultType === '' ? (
            <option value="" disabled>
              Choose one
            </option>
          ) : null}
          {types.map((type) => (
            <option key={type} value={type}>
              {AUDIT_REQUEST_LABELS[type]}
            </option>
          ))}
        </select>
      </label>
      <div className={home.formRow}>
        <label className={home.field}>
          Name
          <input name="name" type="text" autoComplete="name" required maxLength={120} />
        </label>
        <label className={home.field}>
          Business name
          <input name="business" type="text" autoComplete="organization" required maxLength={160} />
        </label>
      </div>
      <div className={home.formRow}>
        <label className={home.field}>
          Website
          <input
            name="website"
            type="text"
            inputMode="url"
            autoComplete="url"
            required
            maxLength={300}
            placeholder="https://example.com"
          />
        </label>
        <label className={home.field}>
          City and state
          <input name="cityState" type="text" autoComplete="off" required maxLength={120} placeholder="Austin, TX" />
        </label>
      </div>
      <div className={home.formRow}>
        <label className={home.field}>
          Trade or category
          <input name="trade" type="text" autoComplete="off" required maxLength={120} placeholder="Plumber" />
        </label>
        <label className={home.field}>
          Email
          <input name="email" type="email" autoComplete="email" required maxLength={160} />
        </label>
      </div>
      <label className={home.field}>
        Phone <span className={home.optional}>(optional)</span>
        <input name="phone" type="tel" autoComplete="tel" inputMode="tel" maxLength={40} />
      </label>
      <label className={home.field}>
        Questions customers ask <span className={home.optional}>(optional)</span>
        <textarea
          name="questions"
          rows={4}
          maxLength={2000}
          placeholder="The questions customers ask before they call."
        />
      </label>
      <div className={home.trap} aria-hidden="true">
        <label>
          Company website
          <input name="companyWebsite" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>
      <input type="hidden" name="page" value={page} />
      <button
        className={home.primary}
        type="submit"
        disabled={pending || state?.ok === true}
        data-track="cta_click"
        data-track-label={submitLabel}
        data-track-section={section}
      >
        {pending ? 'Sending your request...' : state?.ok ? 'Request sent' : submitLabel}
      </button>
      <div aria-live="polite">
        {state?.ok ? (
          <p className={home.saved} role="status">
            {AUDIT_REQUEST_SUCCESS}
          </p>
        ) : state ? (
          <p className={home.saveError} role="alert">
            {state.message}
          </p>
        ) : (
          <p className={home.formHint}>
            {AUDIT_REQUEST_HINT} <Link href="/privacy">Privacy</Link>
          </p>
        )}
      </div>
    </form>
  )
}
