<script setup lang="ts">
defineProps<{ url: string }>()
</script>

<template>
  <UButton
    :to="url"
    target="_blank"
    color="primary"
    size="lg"
    block
    icon="i-lucide-shopping-cart"
    class="font-semibold shadow-lg shadow-primary-500/20 hover:shadow-primary-500/40 transition-shadow duration-300"
  >
    Comprar agora
  </UButton>
</template>
