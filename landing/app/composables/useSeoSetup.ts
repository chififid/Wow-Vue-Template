import { seoMeta } from '../../data/seo/meta'
import { siteConfig } from '../../data/site'

export function useSeoSetup(page: string = 'home') {
  const { locale } = useLocale()
  const route = useRoute()
  const config = useRuntimeConfig()

  function setSeoMeta() {
    const currentLocale = locale.value
    const localeMeta = seoMeta[currentLocale] ?? seoMeta.en
    const pageMeta = localeMeta[page] ?? localeMeta.home

    const siteUrl = config.public.siteUrl || siteConfig.url
    const currentUrl = `${siteUrl}${route.path}`

    useSeoMeta({
      title: pageMeta.title,
      description: pageMeta.description,
      keywords: pageMeta.keywords,
      robots: pageMeta.robots,

      ogTitle: pageMeta.og.title,
      ogDescription: pageMeta.og.description,
      ogImage: `${siteUrl}${pageMeta.og.image}`,
      ogUrl: currentUrl,
      ogType: pageMeta.og.type as 'website',
      ogSiteName: siteConfig.name,
      ogLocale: currentLocale === 'ru' ? 'ru_RU' : 'en_US',

      twitterCard: pageMeta.twitter.card as 'summary_large_image',
      twitterTitle: pageMeta.twitter.title,
      twitterDescription: pageMeta.twitter.description,
      twitterImage: `${siteUrl}${pageMeta.twitter.image}`,
    })

    useHead({
      htmlAttrs: {
        lang: currentLocale,
        dir: currentLocale === 'ar' ? 'rtl' : 'ltr',
      },
      link: [
        { rel: 'canonical', href: currentUrl },
      ],
    })
  }

  return { setSeoMeta }
}
