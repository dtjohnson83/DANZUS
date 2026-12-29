'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { ABOUT_HREF } from '@/lib/entity'
import { HERO_COPY, SIGNUP_HREF } from '@/lib/hero-copy'
import styles from './au.module.css'

export function MobileNav({ home = '' }: { home?: string }) {
  const [open, setOpen] = useState(false)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLElement>(null)
  const panelId = useId()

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
        <a href="/missed-call-text-back" data-track="nav_click" data-track-label="What you get" data-track-location="mobile" onClick={() => setOpen(false)}>
          What you get
        </a>
        <a href="/tradies" data-track="nav_click" data-track-label="Who it's for" data-track-location="mobile" onClick={() => setOpen(false)}>
          Who it&apos;s for
        </a>
        <a href="/brisbane-seq" data-track="nav_click" data-track-label="Areas" data-track-location="mobile" onClick={() => setOpen(false)}>
          Areas
        </a>
        <a href={ABOUT_HREF} data-track="nav_click" data-track-label="About" data-track-location="mobile" onClick={() => setOpen(false)}>
          About
        </a>
        <a
          href={home ? SIGNUP_HREF : SIGNUP_HREF}
          data-track="nav_click"
          data-track-label={HERO_COPY.primaryCta}
          data-track-location="mobile"
          onClick={() => setOpen(false)}
        >
          {HERO_COPY.primaryCta}
        </a>
      </nav>
    </>
  )
}
