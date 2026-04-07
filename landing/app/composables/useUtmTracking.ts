interface UtmData {
  utm_source?: string
  utm_medium?: string
  utm_campaign?: string
  utm_term?: string
  utm_content?: string
  timestamp: number
  referrer: string
  landing_url: string
  session_id: string
}

const UTM_COOKIE_NAME = 'utm_data'
const UTM_MAX_AGE = 60 * 60 * 24 * 30
const UTM_PARAMS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'] as const

export function useUtmTracking() {
  const route = useRoute()
  const utmCookie = useCookie<UtmData | null>(UTM_COOKIE_NAME, {
    maxAge: UTM_MAX_AGE,
    path: '/',
    sameSite: 'lax',
  })

  function captureUtm(): void {
    const query = route.query
    const utmParams: Partial<Record<string, string>> = {}
    let hasUtm = false

    for (const param of UTM_PARAMS) {
      const val = query[param]
      if (typeof val === 'string' && val.trim()) {
        utmParams[param] = val.trim()
        hasUtm = true
      }
    }

    if (!hasUtm) return
    if (utmCookie.value?.utm_source) return

    utmCookie.value = {
      ...utmParams,
      timestamp: Date.now(),
      referrer: import.meta.server ? '' : document.referrer,
      landing_url: route.fullPath,
      session_id: generateSessionId(),
    } as UtmData
  }

  function getUtmData(): UtmData | null {
    return utmCookie.value ?? null
  }

  function getUtmQuery(): Record<string, string> {
    const data = utmCookie.value
    if (!data) return {}

    const query: Record<string, string> = {}
    for (const param of UTM_PARAMS) {
      if (data[param]) query[param] = data[param]!
    }
    return query
  }

  function clearUtm(): void {
    utmCookie.value = null
  }

  return { captureUtm, getUtmData, getUtmQuery, clearUtm }
}

function generateSessionId(): string {
  if (import.meta.server) return ''
  return crypto.randomUUID()
}
