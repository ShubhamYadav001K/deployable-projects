import type { MetadataRoute } from 'next'
import { properties } from '@/lib/properties'
import { SITE_URL } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['/', '/about', '/services', '/contact', '/properties']

  return [
    ...paths.map((path) => ({ url: new URL(path, SITE_URL).href })),
    ...properties.map(({ id }) => ({
      url: new URL(`/properties/${encodeURIComponent(id)}`, SITE_URL).href,
    })),
  ]
}
