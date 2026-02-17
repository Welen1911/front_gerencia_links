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
  <UCard
    class="group overflow-hidden hover:ring-2 hover:ring-primary-500/50 transition-all duration-300 hover:-translate-y-1"
    :ui="{ body: 'p-0' }"
  >
    <!-- Product Image -->
    <div class="relative overflow-hidden aspect-video bg-gray-900">
      <img
        :src="product.image_url"
        :alt="product.name"
        class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div class="absolute inset-0 bg-gradient-to-t from-gray-950/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
    </div>

    <!-- Product Info -->
    <div class="p-5 space-y-4">
      <h3 class="text-lg font-bold text-white truncate">
        {{ product.name }}
      </h3>

      <USeparator />

      <BuyButton :url="product.checkout_url" />
    </div>
  </UCard>
</template>
