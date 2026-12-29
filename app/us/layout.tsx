import type { Metadata } from 'next'
import type { ReactNode } from 'react'

export const metadata: Metadata = {
  robots: { index: false, follow: false },
}

export default function UsQuarantineLayout({ children }: { children: ReactNode }) {
  return children
}
