import styles from './au.module.css'

export function PrimaryNav({
  home = '',
}: {
  home?: string
  current?: 'ai-help' | 'ai-search'
}) {
  const prefix = home || ''
  return (
    <nav className={styles.deskLinks} aria-label="Primary">
      <a href={`${prefix}#how-it-works`} data-track="nav_click" data-track-label="How it works" data-track-location="desktop">
        How it works
      </a>
      <a href={`${prefix}#pricing`} data-track="nav_click" data-track-label="Pricing" data-track-location="desktop">
        Pricing
      </a>
      <a href={`${prefix}#about`} data-track="nav_click" data-track-label="Who's behind it" data-track-location="desktop">
        Who&apos;s behind it
      </a>
    </nav>
  )
}
