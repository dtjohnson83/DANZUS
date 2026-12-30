'use client'

import Link from 'next/link'
import { useEffect, useId, useRef, useState } from 'react'
import { HERO_COPY, SIGNUP_HREF } from '@/lib/hero-copy'
import { REAL_ESTATE_HEADER_CTA } from '@/lib/real-estate-copy'
import styles from './au.module.css'

export function MobileNav({
  home = '',
  current,
}: {
  home?: string
  current?: 'real-estate'
}) {
  const [open, setOpen] = useState(false)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLElement>(null)
  const panelId = useId()
  const prefix = home || ''
  const howHref = current === 'real-estate' ? '#how-it-works' : `${prefix}#how-it-works`
  const ctaHref = current === 'real-estate' ? '#demo' : SIGNUP_HREF
  const ctaLabel = current === 'real-estate' ? REAL_ESTATE_HEADER_CTA : HERO_COPY.headerCta

  useEffect(() => {
    if (!open) return
    const frame = window.requestAnimationFrame(() => {
      panelRef.current?.querySelector<HTMLElement>('a')?.focus()
    })
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      buttonRef.current?.focus()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  useEffect(() => {
    const covered = document.querySelectorAll('main, footer')
    if (!open) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    covered.forEach((node) => node.setAttribute('inert', ''))
    return () => {
      document.body.style.overflow = previousOverflow
      covered.forEach((node) => node.removeAttribute('inert'))
    }
  }, [open])

  useEffect(() => {
    const wide = window.matchMedia('(min-width: 860px)')
    const close = () => {
      if (wide.matches) setOpen(false)
    }
    wide.addEventListener('change', close)
    return () => wide.removeEventListener('change', close)
  }, [])

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        className={styles.menuButton}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? 'Close menu' : 'Open menu'}
        data-track="menu_open"
        onClick={() => setOpen((value) => !value)}
      >
        <span className={styles.burger} data-open={open ? '' : undefined} aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      </button>
      <nav
        ref={panelRef}
        id={panelId}
        className={open ? `${styles.menuPanel} ${styles.menuPanelOpen}` : styles.menuPanel}
        aria-label="Primary"
        inert={!open}
      >
        <a href={howHref} data-track="nav_click" data-track-label="How it works" data-track-location="mobile" onClick={() => setOpen(false)}>
          How it works
        </a>
        {current === 'real-estate' ? null : (
          <a href={`${prefix}#pricing`} data-track="nav_click" data-track-label="Pricing" data-track-location="mobile" onClick={() => setOpen(false)}>
            Pricing
          </a>
        )}
        <a href={`${prefix}#about`} data-track="nav_click" data-track-label="Who's behind it" data-track-location="mobile" onClick={() => setOpen(false)}>
          Who&apos;s behind it
        </a>
        <Link
          href="/real-estate"
          data-track="nav_click"
          data-track-label="Real estate"
          data-track-location="mobile"
          aria-current={current === 'real-estate' ? 'page' : undefined}
          onClick={() => setOpen(false)}
        >
          Real estate
        </Link>
        <a
          href={ctaHref}
          data-track="nav_click"
          data-track-label={ctaLabel}
          data-track-location="mobile"
          onClick={() => setOpen(false)}
        >
          {ctaLabel}
        </a>
      </nav>
    </>
  )
}
