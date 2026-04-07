export default defineNuxtRouteMiddleware(() => {
  const { captureUtm } = useUtmTracking()
  captureUtm()
})
