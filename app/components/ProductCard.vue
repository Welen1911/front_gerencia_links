<script setup lang="ts">
defineProps<{
  product: {
    name: string
    checkout_url: string
    image_url: string
  }
}>()
</script>

<template>
  <div class="card">
    <img :src="product.image_url" alt="Product Image" class="product-image" />
    <h3>{{ product.name }}</h3>

    <BuyButton :url="product.checkout_url" />
  </div>
</template>
