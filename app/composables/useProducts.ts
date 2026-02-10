// composables/useProducts.ts
import { apiFetch } from '~/services/api'

type Product = {
  id: number
  name: string
  checkout_url: string
}

export function useProducts() {
  const products = useState<Product[]>('products', () => [])
  const loading = useState<boolean>('products-loading', () => false)

  async function fetchProducts() {
    loading.value = true

    const result = await apiFetch<Product[]>('products')
    products.value = result

    console.log('[useProducts] fetched', products.value)

    loading.value = false
  }

  return {
    products,
    loading,
    fetchProducts,
  }
}
