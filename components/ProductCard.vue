<script setup lang="ts">
defineProps<{
  product: {
    name: string
    checkout_url: string
  }
}>()
</script>

<template>
  <div class="card">
    <h3>{{ product.name }}</h3>

    <BuyButton :url="product.checkout_url" />
  </div>
</template>
