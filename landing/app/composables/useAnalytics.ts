interface EventPayload {
  [key: string]: string | number | boolean | undefined
}

export function useAnalytics() {
  const { gtag } = useGtag()
  const { getUtmData } = useUtmTracking()

  function trackEvent(eventName: string, params: EventPayload = {}): void {
    const utmData = getUtmData()

    const enrichedParams: EventPayload = { ...params }

    if (utmData) {
      enrichedParams.utm_source = utmData.utm_source
      enrichedParams.utm_medium = utmData.utm_medium
      enrichedParams.utm_campaign = utmData.utm_campaign
      enrichedParams.session_id = utmData.session_id
    }

    gtag('event', eventName, enrichedParams)
  }

  function trackCtaClick(ctaName: string, blockName: string): void {
    trackEvent('cta_click', { cta_text: ctaName, block_name: blockName })
  }

  function trackFormSubmit(formName: string, step?: string): void {
    trackEvent('form_submit', { form_name: formName, step: step ?? 'complete' })
  }

  function trackPhoneClick(blockName: string): void {
    trackEvent('click_to_call', { block_name: blockName })
  }

  function trackWhatsAppClick(blockName: string): void {
    trackEvent('click_to_whatsapp', { block_name: blockName })
  }

  function grantConsent(): void {
    gtag('consent', 'update', {
      analytics_storage: 'granted',
    })
  }

  function denyConsent(): void {
    gtag('consent', 'update', {
      analytics_storage: 'denied',
    })
  }

  return {
    trackEvent,
    trackCtaClick,
    trackFormSubmit,
    trackPhoneClick,
    trackWhatsAppClick,
    grantConsent,
    denyConsent,
  }
}
