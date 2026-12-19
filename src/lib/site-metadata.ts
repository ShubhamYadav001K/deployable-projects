import type { Metadata } from 'next'
import { SITE_NAME, SITE_URL } from './site'

type PageMetadata = {
  title: string
  description: string
  path: string
  image?: string
}

export function createPageMetadata({
  title,
  description,
  path,
  image = '/images/hero.webp',
}: PageMetadata): Metadata {
  const url = new URL(path, SITE_URL)
  const imageUrl = new URL(image, SITE_URL)

  return {
    title,
    description,
    alternates: { canonical: url.href },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      title,
      description,
      url: url.href,
      images: [{ url: imageUrl.href, alt: title }],
    },
  }
}
