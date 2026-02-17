// composables/useProducts.ts
import { apiFetch } from '~/services/api'

type Product = {
  id: number
  name: string
  checkout_url: string
  image_url: string
}

export function useProducts() {
  const products = useState<Product[]>('products', () => [])
  const loading = useState<boolean>('products-loading', () => false)

  async function fetchProducts() {
    loading.value = true

    try {
      const result = await apiFetch<Product[]>('products')
      products.value = result
      console.log('[useProducts] fetched', result.length, 'products')
    } catch (err) {
      console.error('[useProducts] fetch failed:', err)
      throw err
    } finally {
      loading.value = false
    }
  }

  return {
    products,
    loading,
    fetchProducts,
  }
}
