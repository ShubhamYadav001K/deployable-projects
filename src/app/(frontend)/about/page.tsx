import type { Metadata } from 'next'
import { AboutPageContent } from '../ShivSite'
import { createPageMetadata } from '@/lib/site-metadata'

export const metadata: Metadata = createPageMetadata({
  title: 'About Shiv Construction in Deoghar',
  description:
    'Meet Shiv Construction, your local real estate and construction partner serving Deoghar, Jharkhand.',
  path: '/about',
  image: '/images/about.webp',
})

export default function AboutPage() {
  return <AboutPageContent />
}
