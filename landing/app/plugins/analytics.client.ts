export default defineNuxtPlugin(() => {
  const { captureUtm } = useUtmTracking()
  captureUtm()

  const router = useRouter()
  router.afterEach((to) => {
    const { trackEvent } = useAnalytics()
    trackEvent('page_view', { page_path: to.fullPath })
  })
})
