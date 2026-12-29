import Link from 'next/link'
import styles from './au.module.css'
import { ABOUT_HREF } from '@/lib/entity'

export function PrimaryNav({
  home = '',
}: {
  home?: string
  current?: 'ai-help' | 'ai-search'
}) {
  return (
    <nav className={styles.deskLinks} aria-label="Primary">
      <Link href="/missed-call-text-back" data-track="nav_click" data-track-label="What you get" data-track-location="desktop">
        What you get
      </Link>
      <Link href="/tradies" data-track="nav_click" data-track-label="Who it's for" data-track-location="desktop">
        Who it&apos;s for
      </Link>
      <Link href="/brisbane-seq" data-track="nav_click" data-track-label="Areas" data-track-location="desktop">
        Areas
      </Link>
      <a href={home ? ABOUT_HREF : ABOUT_HREF} data-track="nav_click" data-track-label="About" data-track-location="desktop">
        About
      </a>
    </nav>
  )
}
