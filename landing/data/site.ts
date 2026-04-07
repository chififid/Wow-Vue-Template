export const siteConfig = {
  name: 'Your Brand',
  tagline: 'Your tagline here',
  description: 'Your site description',
  url: 'https://example.com',
  logo: '/logo.svg',

  contact: {
    phone: '+1-555-000-0000',
    whatsapp: '15550000000',
    email: 'hello@example.com',
    address: '123 Main Street, City, Country',
  },

  social: {
    instagram: '',
    facebook: '',
    linkedin: '',
    twitter: '',
  },

  business: {
    type: 'Organization',
    serviceType: 'Professional Services',
    priceRange: '$$',
    hours: 'Mo-Fr 09:00-18:00',
    languages: ['English', 'Русский'],
  },

  images: {
    ogImage: '/og-image.webp',
    ogImageWidth: 1200,
    ogImageHeight: 630,
  },
} as const

export type SiteConfig = typeof siteConfig
