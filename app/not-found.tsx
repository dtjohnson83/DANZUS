import Link from 'next/link'

export default function NotFound() {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#E4E2DC',
        color: '#141614',
        fontFamily: 'var(--font-plex-sans), system-ui, sans-serif',
      }}
    >
      <h1
        style={{
          fontFamily: 'var(--font-archivo), sans-serif',
          fontSize: '96px',
          fontWeight: 900,
          textTransform: 'uppercase',
          letterSpacing: '-0.02em',
          lineHeight: 1,
          marginBottom: '16px',
        }}
      >
        404
      </h1>
      <p style={{ color: '#555B56', fontSize: '16px' }}>Page not found.</p>
      <Link
        href="/"
        style={{
          marginTop: '32px',
          color: '#165B38',
          fontSize: '14px',
          fontWeight: 700,
        }}
      >
        Return home
      </Link>
    </div>
  )
}
