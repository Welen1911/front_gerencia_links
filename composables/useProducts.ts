type Product = {
  id: number
  name: string
  checkout_url: string
}

export function useProducts() {
  const products = useState<Product[]>('products', () => [])
  const loading = useState('products-loading', () => false)

  async function fetchProducts() {
    loading.value = true
    products.value = await apiFetch<Product[]>('/products')
    loading.value = false
  }

  return {
    products,
    loading,
    fetchProducts,
  }
}
