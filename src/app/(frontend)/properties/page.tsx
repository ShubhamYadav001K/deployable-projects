import type { Metadata } from 'next'
import { PropertiesPageContent } from '../ShivSite'
import { createPageMetadata } from '@/lib/site-metadata'

export const metadata: Metadata = createPageMetadata({
  title: 'Properties for Sale in Deoghar | Shiv Construction',
  description:
    'Browse sample residential and commercial property listings in Deoghar from Shiv Construction.',
  path: '/properties',
  image: '/images/apartment.webp',
})

export default function PropertiesPage() {
  return <PropertiesPageContent />
}
