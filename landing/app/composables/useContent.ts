const contentModules = import.meta.glob<Record<string, unknown>>(
  '../../data/content/**/*.json',
  { eager: true }
)

export function useContent<T = Record<string, unknown>>(
  section: string,
  overrideLocale?: string
): ComputedRef<T> {
  const { locale } = useLocale()

  return computed(() => {
    const currentLocale = overrideLocale || locale.value
    const key = `../../data/content/${currentLocale}/${section}.json`
    const fallbackKey = `../../data/content/en/${section}.json`

    const data = contentModules[key] ?? contentModules[fallbackKey]
    if (!data) {
      console.warn(`[useContent] Missing content: ${section} for locale ${currentLocale}`)
      return {} as T
    }

    return (data.default ?? data) as T
  })
}
