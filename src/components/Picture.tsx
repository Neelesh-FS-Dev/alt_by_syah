import { srcSet, still } from '../lib/media'

type Props = {
  slug: string
  alt: string
  sizes: string
  ratio?: string // CSS aspect-ratio, e.g. "4 / 5", reserves space to avoid layout shift
  priority?: boolean
  className?: string
}

// AVIF, then WebP, then JPEG. Each format is chosen by the browser.
export function Picture({ slug, alt, sizes, ratio, priority = false, className }: Props) {
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={srcSet(slug, 'avif')} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet(slug, 'webp')} sizes={sizes} />
      <img
        src={still(slug, 800, 'jpg')}
        srcSet={srcSet(slug, 'jpg')}
        sizes={sizes}
        alt={alt}
        decoding="async"
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        style={ratio ? { aspectRatio: ratio } : undefined}
      />
    </picture>
  )
}
