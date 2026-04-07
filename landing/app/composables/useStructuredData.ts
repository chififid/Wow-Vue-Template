import { siteConfig } from '../../data/site'

interface StructuredDataOptions {
  faqs?: Array<{ question: string; answer: string }>
}

export function useStructuredData(options: StructuredDataOptions = {}) {
  function setStructuredData() {
    const schemas: object[] = []

    schemas.push({
      '@context': 'https://schema.org',
      '@type': siteConfig.business.type,
      name: siteConfig.name,
      description: siteConfig.description,
      url: siteConfig.url,
      logo: `${siteConfig.url}${siteConfig.logo}`,
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: siteConfig.contact.phone,
        contactType: 'customer service',
      },
    })

    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: siteConfig.name,
      url: siteConfig.url,
    })

    if (options.faqs?.length) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: options.faqs.map(faq => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      })
    }

    useHead({
      script: schemas.map(schema => ({
        type: 'application/ld+json',
        innerHTML: JSON.stringify(schema),
      })),
    })
  }

  return { setStructuredData }
}
