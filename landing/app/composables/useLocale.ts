const SUPPORTED_LOCALES = [
  { code: 'en', name: 'English' },
  { code: 'ru', name: 'Русский' },
] as const

export type LocaleCode = (typeof SUPPORTED_LOCALES)[number]['code']

export function useLocale() {
  const cookie = useCookie<string>('locale', { maxAge: 60 * 60 * 24 * 365 })

  const locale = useState<LocaleCode>('locale', () => {
    if (cookie.value && SUPPORTED_LOCALES.some(l => l.code === cookie.value)) {
      return cookie.value as LocaleCode
    }
    return 'en'
  })

  function setLocale(code: LocaleCode) {
    locale.value = code
    cookie.value = code
  }

  if (import.meta.client && !cookie.value) {
    const browserLang = navigator.language.slice(0, 2)
    const match = SUPPORTED_LOCALES.find(l => l.code === browserLang)
    if (match) {
      setLocale(match.code)
    }
  }

  return {
    locale: locale as Ref<LocaleCode>,
    locales: SUPPORTED_LOCALES,
    setLocale,
  }
}
