export function useProductSSE() {
  let eventSource: EventSource | null = null

  function connect() {
    if (eventSource) return

    eventSource = new EventSource('/api/events')

    eventSource.addEventListener('product-updated', () => {
      console.log('[SSE] product-updated received')
      window.dispatchEvent(new Event('products:refresh'))
    })

    eventSource.addEventListener('open', () => {
      console.log('[SSE] Connected')
    })

    eventSource.addEventListener('error', () => {
      console.warn('[SSE] Connection error, will auto-reconnect')
    })
  }

  function disconnect() {
    if (eventSource) {
      eventSource.close()
      eventSource = null
    }
  }

  return { connect, disconnect }
}
