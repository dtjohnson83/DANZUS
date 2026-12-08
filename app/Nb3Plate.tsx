import type { ImgHTMLAttributes } from 'react'

const WIDTHS = [1280, 1920, 2560] as const

export const NB3_SIZES = '(max-width: 767px) 100vw, 1800px'

export function nb3SrcSet(name: string) {
  return WIDTHS.map((width) => `/nb3/${name}-${width}.webp ${width}w`).join(', ')
}

type PlateProps = {
  name: string
  alt: string
  /** LCP plate. Preload this one and give it high priority. */
  priority?: boolean
  /** Load with the hero, but after the priority plate. */
  eager?: boolean
} & Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'srcSet' | 'alt' | 'sizes' | 'loading' | 'fetchPriority'>

export function Nb3Plate({ name, alt, priority = false, eager = false, ...rest }: PlateProps) {
  const soon = priority || eager
  return (
    <img
      {...rest}
      alt={alt}
      width={2560}
      height={1440}
      src={`/nb3/${name}-1280.webp`}
      srcSet={nb3SrcSet(name)}
      sizes={NB3_SIZES}
      loading={soon ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'low'}
      decoding={priority ? 'auto' : 'async'}
      draggable={false}
    />
  )
}
