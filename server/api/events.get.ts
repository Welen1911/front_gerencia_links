import { eventBus } from '../utils/eventBus'

export default defineEventHandler(async (event) => {
  const stream = createEventStream(event)

  const onProductUpdated = (data?: Record<string, unknown>) => {
    stream.push({
      event: 'product-updated',
      data: JSON.stringify(data ?? {}),
    })
  }

  eventBus.on('product-updated', onProductUpdated)

  stream.onClosed(() => {
    eventBus.off('product-updated', onProductUpdated)
    stream.close()
  })

  return stream.send()
})
