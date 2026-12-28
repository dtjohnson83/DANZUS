import styles from './au.module.css'

export function PrimaryNav({
  home = '',
}: {
  home?: string
  current?: 'ai-help' | 'ai-search'
}) {
  return (
    <nav className={styles.deskLinks} aria-label="Primary">
      <a href={`${home}#workflows`} data-track="nav_click" data-track-label="Workflows" data-track-location="desktop">
        Workflows
      </a>
      <a href={`${home}#guarantee`} data-track="nav_click" data-track-label="Sending" data-track-location="desktop">
        Sending
      </a>
      <a href={`${home}#setup`} data-track="nav_click" data-track-label="Setup" data-track-location="desktop">
        Setup
      </a>
      <a href={`${home}#about`} data-track="nav_click" data-track-label="About" data-track-location="desktop">
        About
      </a>
      <a href={`${home}#demo`} data-track="nav_click" data-track-label="Book a demo" data-track-location="desktop">
        Book a demo
      </a>
    </nav>
  )
}
