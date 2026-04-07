type ConsentState = 'pending' | 'accepted' | 'rejected'

const COOKIE_NAME = 'cookie_consent'
const COOKIE_MAX_AGE = 60 * 60 * 24 * 365

export function useCookieConsent() {
  const consentCookie = useCookie<ConsentState>(COOKIE_NAME, {
    maxAge: COOKIE_MAX_AGE,
    path: '/',
    sameSite: 'lax',
  })

  const state = useState<ConsentState>('cookieConsent', () => consentCookie.value ?? 'pending')
  const isVisible = computed(() => state.value === 'pending')

  function accept() {
    state.value = 'accepted'
    consentCookie.value = 'accepted'
    const { grantConsent } = useAnalytics()
    grantConsent()
  }

  function reject() {
    state.value = 'rejected'
    consentCookie.value = 'rejected'
    const { denyConsent } = useAnalytics()
    denyConsent()
  }

  function initFromCookie() {
    if (consentCookie.value === 'accepted') {
      const { grantConsent } = useAnalytics()
      grantConsent()
    }
  }

  return { state, isVisible, accept, reject, initFromCookie }
}
