interface ABTestOptions<V extends string> {
  name: string
  variants: V[]
  weights?: number[]
  cookieMaxAge?: number
}

interface ABTestReturn<V extends string> {
  variant: ComputedRef<V>
  isVariant: (v: V) => boolean
  trackConversion: (label?: string) => void
}

export function useABTest<V extends string>(
  options: ABTestOptions<V>
): ABTestReturn<V> {
  const { name, variants, weights, cookieMaxAge = 60 * 60 * 24 * 30 } = options
  const cookieName = `ab_${name}`

  const savedVariant = useCookie<V | null>(cookieName, {
    maxAge: cookieMaxAge,
    path: '/',
    sameSite: 'lax',
  })

  if (!savedVariant.value || !variants.includes(savedVariant.value)) {
    savedVariant.value = pickVariant(variants, weights)
  }

  const variant = computed(() => savedVariant.value as V)

  const isVariant = (v: V): boolean => variant.value === v

  const trackConversion = (label?: string) => {
    const { trackEvent } = useAnalytics()
    trackEvent('ab_conversion', {
      test_name: name,
      variant: variant.value,
      label: label ?? 'default',
    })
  }

  return { variant, isVariant, trackConversion }
}

function pickVariant<V extends string>(variants: V[], weights?: number[]): V {
  if (!weights || weights.length !== variants.length) {
    return variants[Math.floor(Math.random() * variants.length)]
  }

  const totalWeight = weights.reduce((sum, w) => sum + w, 0)
  let random = Math.random() * totalWeight

  for (let i = 0; i < variants.length; i++) {
    random -= weights[i]
    if (random <= 0) return variants[i]
  }

  return variants[variants.length - 1]
}
