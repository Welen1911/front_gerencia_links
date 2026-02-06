export default defineNuxtPlugin(() => {
  const { fetchProducts } = useProducts()

  window.addEventListener('product-updated', async () => {
    await fetchProducts()
  })
})
