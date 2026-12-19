import type { Metadata } from 'next'
import { HomePageContent } from './ShivSite'
import {
  BUSINESS_ADDRESS,
  BUSINESS_OPENING_DAYS,
  BUSINESS_OPENING_TIME,
  BUSINESS_PHONE,
  SITE_NAME,
  SITE_URL,
} from '@/lib/site'
import { createPageMetadata } from '@/lib/site-metadata'

export const metadata: Metadata = createPageMetadata({
  title: `${SITE_NAME} | Real Estate & Construction in Deoghar`,
  description:
    'Find property, real estate consulting, and construction services in Deoghar, Jharkhand with Shiv Construction.',
  path: '/',
  image: '/images/hero.webp',
})

const businessJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'RealEstateAgent',
  name: SITE_NAME,
  url: SITE_URL.href,
  telephone: BUSINESS_PHONE,
  address: {
    '@type': 'PostalAddress',
    ...BUSINESS_ADDRESS,
  },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: BUSINESS_OPENING_DAYS.map((day) => `https://schema.org/${day}`),
    ...BUSINESS_OPENING_TIME,
  },
  areaServed: {
    '@type': 'City',
    name: 'Deoghar',
  },
}

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(businessJsonLd).replace(/</g, '\\u003c'),
        }}
      />
      <HomePageContent />
    </>
  )
}
