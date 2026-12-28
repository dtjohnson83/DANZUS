'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import styles from './au.module.css'

export function SiteHeader({ children, solid = false }: { children: ReactNode; solid?: boolean }) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const update = () => {
      el.dataset.solid = window.scrollY > 10 || solid ? 'true' : 'false'
      el.style.setProperty('--header-h', `${el.offsetHeight}px`)
    }
    update()
    const observer = new ResizeObserver(update)
    observer.observe(el)
    window.addEventListener('scroll', update, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', update)
    }
  }, [solid])

  return (
    <header ref={ref} className={styles.header} data-solid="false">
      {children}
    </header>
  )
}
