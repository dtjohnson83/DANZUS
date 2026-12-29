'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import styles from './home.module.css'

/**
 * A block taller than the screen reveals as soon as any part is visible.
 * A block that fits keeps the requested portion.
 */
export function revealThreshold(portion: number, elementHeight: number, viewportHeight: number): number {
  if (!(elementHeight > 0) || !(viewportHeight > 0)) return 0
  if (elementHeight > viewportHeight) return 0
  return portion
}

export function Reveal({ children, portion = 0.2 }: { children: ReactNode; portion?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [on, setOn] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const frame = window.requestAnimationFrame(() => setOn(true))
      return () => window.cancelAnimationFrame(frame)
    }
    const threshold = revealThreshold(portion, node.getBoundingClientRect().height, window.innerHeight)
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        setOn(true)
        seen.disconnect()
      },
      { threshold },
    )
    seen.observe(node)
    return () => seen.disconnect()
  }, [portion])

  return (
    <div ref={ref} className={on ? `${styles.fade} ${styles.fadeOn}` : styles.fade}>
      {children}
    </div>
  )
}
