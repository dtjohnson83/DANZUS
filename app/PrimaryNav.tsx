import Link from 'next/link'
import styles from './au.module.css'

export function PrimaryNav({
  home = '',
  current,
}: {
  home?: string
  current?: 'ai-help' | 'ai-search' | 'real-estate'
}) {
  const prefix = home || ''
  const howHref = current === 'real-estate' ? '#how-it-works' : `${prefix}#how-it-works`
  return (
    <nav className={styles.deskLinks} aria-label="Primary">
      <a href={howHref} data-track="nav_click" data-track-label="How it works" data-track-location="desktop">
        How it works
      </a>
      {current === 'real-estate' ? null : (
        <a href={`${prefix}#pricing`} data-track="nav_click" data-track-label="Pricing" data-track-location="desktop">
          Pricing
        </a>
      )}
      <a href={`${prefix}#about`} data-track="nav_click" data-track-label="Who's behind it" data-track-location="desktop">
        Who&apos;s behind it
      </a>
      <Link
        href="/real-estate"
        data-track="nav_click"
        data-track-label="Real estate"
        data-track-location="desktop"
        aria-current={current === 'real-estate' ? 'page' : undefined}
      >
        Real estate
      </Link>
    </nav>
  )
}
