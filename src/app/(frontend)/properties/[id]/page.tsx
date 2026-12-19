import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PropertyDetailPageContent } from '../../ShivSite'
import { getPropertyById, properties } from '@/lib/properties'
import { createPageMetadata } from '@/lib/site-metadata'

type PropertyPageProps = {
  params: Promise<{ id: string }>
}

export function generateStaticParams() {
  return properties.map(({ id }) => ({ id }))
}

export async function generateMetadata({
  params,
}: PropertyPageProps): Promise<Metadata> {
  const { id } = await params
  const property = getPropertyById(id)

  if (!property) {
    return createPageMetadata({
      title: 'Property Not Found in Deoghar',
      description: 'This property listing could not be found.',
      path: `/properties/${encodeURIComponent(id)}`,
    })
  }

  return createPageMetadata({
    title: `${property.title} in ${property.location}, Deoghar`,
    description: `${property.type} listing in ${property.location}, Deoghar. ${property.description}`,
    path: `/properties/${encodeURIComponent(property.id)}`,
    image: `/images/${property.image}.webp`,
  })
}

export default async function PropertyPage({ params }: PropertyPageProps) {
  const { id } = await params
  const property = getPropertyById(id)

  if (!property) {
    notFound()
  }

  return <PropertyDetailPageContent item={property} />
}
