import { verifyTurnstile } from '../utils/turnstile'

interface ContactBody {
  name: string
  email: string
  phone?: string
  token?: string
  utm?: Record<string, string> | null
  locale?: string
}

export default defineEventHandler(async (event) => {
  const body = await readBody<ContactBody>(event)

  if (!body.name?.trim() || !body.email?.trim()) {
    throw createError({ statusCode: 400, statusMessage: 'Name and email are required' })
  }

  if (body.token) {
    const isValid = await verifyTurnstile(body.token)
    if (!isValid) {
      throw createError({ statusCode: 403, statusMessage: 'Captcha verification failed' })
    }
  }

  // TODO: подключить отправку email, запись в БД, webhook и т.д.
  // Сейчас просто логируем лид на сервере
  console.log('[contact] New lead:', {
    name: body.name,
    email: body.email,
    phone: body.phone,
    locale: body.locale,
    utm_source: body.utm?.utm_source || 'direct',
    timestamp: new Date().toISOString(),
  })

  return { success: true }
})
