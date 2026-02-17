<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import { useProducts } from '~/composables/useProducts'

const { products, loading, fetchProducts } = useProducts()

function onProductsRefresh() {
  console.log('[Page] products:refresh event received, refetching...')
  fetchProducts()
}

onMounted(() => {
  fetchProducts()
  window.addEventListener('products:refresh', onProductsRefresh)
})

onUnmounted(() => {
  window.removeEventListener('products:refresh', onProductsRefresh)
})
</script>

<template>
  <div>
    <p v-if="loading">Carregando...</p>

    <div v-else>
      <ProductCard v-for="product in products" :key="product.id" :product="product" />
    </div>
  </div>
</template>
