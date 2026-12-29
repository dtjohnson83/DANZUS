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
      <a href={`${home}#guarantee`} data-track="nav_click" data-track-label="How it works" data-track-location="desktop">
        How it works
      </a>
      <a href={`${home}#setup`} data-track="nav_click" data-track-label="Setup" data-track-location="desktop">
        Setup
      </a>
    </nav>
  )
}
