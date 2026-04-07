import { siteConfig } from '../../data/site'

export function useSiteConfig() {
  const config = readonly(siteConfig)

  const fullPhoneLink = computed(() => `tel:${config.contact.phone.replace(/[\s-]/g, '')}`)
  const whatsAppLink = computed(() => `https://wa.me/${config.contact.whatsapp}`)
  const currentYear = computed(() => new Date().getFullYear())

  return {
    config,
    fullPhoneLink,
    whatsAppLink,
    currentYear,
  }
}
