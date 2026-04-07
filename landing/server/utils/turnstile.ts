interface TurnstileResponse {
  success: boolean
  'error-codes': string[]
}

export async function verifyTurnstile(token: string): Promise<boolean> {
  const config = useRuntimeConfig()

  if (!config.turnstileSecretKey) {
    console.warn('[turnstile] No secret key configured, skipping verification')
    return true
  }

  const response = await $fetch<TurnstileResponse>(
    'https://challenges.cloudflare.com/turnstile/v0/siteverify',
    {
      method: 'POST',
      body: {
        secret: config.turnstileSecretKey,
        response: token,
      },
    }
  )

  return response.success
}
