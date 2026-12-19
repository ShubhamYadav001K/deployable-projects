export type Property = {
  id: string
  title: string
  area: string
  location: string
  type: string
  beds: string
  price: number
  image: string
  position: string
  description: string
  amenities: string[]
}

export const properties: Property[] = [
  {
    id: 'shiv-residency',
    title: 'Shiv Residency',
    area: '1,280',
    location: 'Barmasiya',
    type: 'Apartment',
    beds: '3 BHK',
    price: 48,
    image: 'apartment',
    position: '50% 32%',
    description:
      'A thoughtfully laid out three-bedroom apartment in Barmasiya. Open living and dining areas connect to a private balcony, making everyday life feel a little more spacious.',
    amenities: ['Private balcony', 'Lift access', 'Dedicated parking'],
  },
  {
    id: 'the-heritage-villa',
    title: 'The Heritage Villa',
    area: '2,450',
    location: 'Jasidih',
    type: 'Villa',
    beds: '4 BHK',
    price: 95,
    image: 'villa',
    position: '50% 43%',
    description:
      'An independent four-bedroom villa in Jasidih, with generous living areas and a landscaped garden. Large windows bring natural light into the home throughout the day.',
    amenities: ['Private garden', 'Covered parking', 'Family lounge'],
  },
  {
    id: 'city-centre-business-hub',
    title: 'City Centre Business Hub',
    area: '1,650',
    location: 'Tower Chowk',
    type: 'Commercial',
    beds: 'Open plan',
    price: 72,
    image: 'office',
    position: '50% 32%',
    description:
      'An open-plan commercial space near Tower Chowk. The flexible floor area can be configured for a professional office, studio or service-based business.',
    amenities: ['Flexible layout', 'Lift access', 'Street frontage'],
  },
]

export function getPropertyById(id: string) {
  return properties.find((property) => property.id === id)
}
