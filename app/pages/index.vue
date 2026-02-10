<script setup lang="ts">
import { onMounted } from 'vue'
import { useProducts } from '~/composables/useProducts'

const { products, loading, fetchProducts } = useProducts()

onMounted(() => {
  fetchProducts()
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
