<script setup lang="ts">
defineProps<{ url: string }>()
</script>

<template>
  <a
    :href="url"
    target="_blank"
    class="btn btn-primary"
  >
    Comprar agora
  </a>
</template>
