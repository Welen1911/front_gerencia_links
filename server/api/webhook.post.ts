import { eventBus } from '../utils/eventBus'

export default defineEventHandler(async (event) => {
  const body = await readBody<{ event: string; data?: Record<string, unknown> }>(event)

  if (!body?.event) {
    throw createError({ statusCode: 400, statusMessage: 'Missing event field' })
  }

  console.log('[Webhook] Received:', body.event)

  if (body.event === 'product.updated') {
    eventBus.emit('product-updated', body.data)
  }

  return { received: true }
})
