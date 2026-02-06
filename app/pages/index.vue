<script setup lang="ts">
const { products, fetchProducts } = useProducts()

await fetchProducts()
</script>

<template>
  <section class="container">
    <ProductList :products="products" />
  </section>
</template>
