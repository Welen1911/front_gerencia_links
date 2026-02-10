// plugins/webhook.client.ts
import { useProducts } from '~/composables/useProducts'

// plugins/webhook.client.ts
export default defineNuxtPlugin(() => {
  const { fetchProducts } = useProducts()

  const handler = async () => {
    console.log('[Webhook] Event received')
    await fetchProducts()
  }

  window.addEventListener('product-updated', handler)
})

