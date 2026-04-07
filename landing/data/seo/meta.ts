import { siteConfig } from '../site'

export interface PageSeo {
  title: string
  description: string
  keywords: string
  robots: string
  og: { title: string; description: string; image: string; type: string }
  twitter: { card: string; title: string; description: string; image: string }
}

export interface LocaleSeo {
  home: PageSeo
  [pageName: string]: PageSeo
}

export const seoMeta: Record<string, LocaleSeo> = {
  en: {
    home: {
      title: `Welcome | ${siteConfig.name}`,
      description: siteConfig.description,
      keywords: 'landing, template, professional',
      robots: 'index, follow',
      og: {
        title: siteConfig.name,
        description: siteConfig.description,
        image: siteConfig.images.ogImage,
        type: 'website',
      },
      twitter: {
        card: 'summary_large_image',
        title: siteConfig.name,
        description: siteConfig.description,
        image: siteConfig.images.ogImage,
      },
    },
    'privacy-policy': {
      title: `Privacy Policy | ${siteConfig.name}`,
      description: `Privacy Policy for ${siteConfig.name}`,
      keywords: 'privacy policy',
      robots: 'noindex, follow',
      og: { title: `Privacy Policy | ${siteConfig.name}`, description: '', image: siteConfig.images.ogImage, type: 'website' },
      twitter: { card: 'summary', title: `Privacy Policy | ${siteConfig.name}`, description: '', image: siteConfig.images.ogImage },
    },
    terms: {
      title: `Terms of Use | ${siteConfig.name}`,
      description: `Terms of Use for ${siteConfig.name}`,
      keywords: 'terms of use',
      robots: 'noindex, follow',
      og: { title: `Terms of Use | ${siteConfig.name}`, description: '', image: siteConfig.images.ogImage, type: 'website' },
      twitter: { card: 'summary', title: `Terms of Use | ${siteConfig.name}`, description: '', image: siteConfig.images.ogImage },
    },
  },
  ru: {
    home: {
      title: `Добро пожаловать | ${siteConfig.name}`,
      description: siteConfig.description,
      keywords: 'лендинг, шаблон, профессиональный',
      robots: 'index, follow',
      og: {
        title: siteConfig.name,
        description: siteConfig.description,
        image: siteConfig.images.ogImage,
        type: 'website',
      },
      twitter: {
        card: 'summary_large_image',
        title: siteConfig.name,
        description: siteConfig.description,
        image: siteConfig.images.ogImage,
      },
    },
    'privacy-policy': {
      title: `Политика конфиденциальности | ${siteConfig.name}`,
      description: `Политика конфиденциальности ${siteConfig.name}`,
      keywords: 'политика конфиденциальности',
      robots: 'noindex, follow',
      og: { title: `Политика конфиденциальности | ${siteConfig.name}`, description: '', image: siteConfig.images.ogImage, type: 'website' },
      twitter: { card: 'summary', title: `Политика конфиденциальности | ${siteConfig.name}`, description: '', image: siteConfig.images.ogImage },
    },
    terms: {
      title: `Условия использования | ${siteConfig.name}`,
      description: `Условия использования ${siteConfig.name}`,
      keywords: 'условия использования',
      robots: 'noindex, follow',
      og: { title: `Условия использования | ${siteConfig.name}`, description: '', image: siteConfig.images.ogImage, type: 'website' },
      twitter: { card: 'summary', title: `Условия использования | ${siteConfig.name}`, description: '', image: siteConfig.images.ogImage },
    },
  },
}
