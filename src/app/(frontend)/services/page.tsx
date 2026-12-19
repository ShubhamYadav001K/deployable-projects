import type { Metadata } from 'next'
import { ServicesPageContent } from '../ShivSite'
import { createPageMetadata } from '@/lib/site-metadata'

export const metadata: Metadata = createPageMetadata({
  title: 'Real Estate and Construction Services in Deoghar',
  description:
    'Explore property consulting, buying and selling, rentals, land, and construction services from Shiv Construction in Deoghar.',
  path: '/services',
  image: '/images/about.webp',
})

export default function ServicesPage() {
  return <ServicesPageContent />
}
