import type { Metadata } from 'next'
import { ContactPageContent } from '../ShivSite'
import { createPageMetadata } from '@/lib/site-metadata'

type ContactPageProps = {
  searchParams: Promise<
    Record<string, string | string[] | undefined>
  >
}

export const metadata: Metadata = createPageMetadata({
  title: 'Contact Shiv Construction in Deoghar',
  description:
    'Contact Shiv Construction in Deoghar, Jharkhand, to discuss property, rentals, real estate consulting, or construction.',
  path: '/contact',
  image: '/images/hero.webp',
})

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams

  const propertyId = Array.isArray(params.property)
    ? params.property[0]
    : params.property
  const service = Array.isArray(params.service) ? params.service[0] : params.service

  return <ContactPageContent propertyId={propertyId} service={service} />
}
