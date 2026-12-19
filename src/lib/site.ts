export const SITE_NAME = 'Shiv Construction'
export const SITE_URL = new URL('https://deployable-projects.vercel.app')

export const BUSINESS_PHONE = '+919304979927'
export const BUSINESS_PHONE_DISPLAY = '+91 93049 79927'
export const BUSINESS_PHONE_LINK = `tel:${BUSINESS_PHONE}`
export const BUSINESS_ADDRESS = {
  streetAddress: 'Parmeshwar Dayal Road, Barmasiya',
  addressLocality: 'Deoghar',
  addressRegion: 'Jharkhand',
  postalCode: '814112',
  addressCountry: 'IN',
} as const
export const BUSINESS_ADDRESS_DISPLAY =
  'Parmeshwar Dayal Road, Barmasiya, Deoghar, Jharkhand – 814112'
export const BUSINESS_OPENING_DAYS = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
]
export const BUSINESS_OPENING_TIME = { opens: '08:00', closes: '22:00' }
