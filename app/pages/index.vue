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
  <div class="min-h-screen bg-gray-950">
    <!-- Hero Section -->
    <section class="relative overflow-hidden bg-gradient-to-br from-gray-950 via-gray-900 to-primary-950 py-20 px-4">
      <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary-500/10 via-transparent to-transparent"></div>
      <div class="relative max-w-4xl mx-auto text-center">
        <UBadge color="primary" variant="subtle" size="lg" class="mb-6">
          Ofertas Exclusivas
        </UBadge>
        <h1 class="text-4xl md:text-6xl font-extrabold text-white mb-4 tracking-tight">
          Produtos que <span class="text-primary-400">transformam</span> resultados
        </h1>
        <p class="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto">
          Descubra nossa selecao curada de produtos digitais. Qualidade garantida e acesso imediato.
        </p>
      </div>
    </section>

    <!-- Products Section -->
    <section class="max-w-7xl mx-auto px-4 py-16">
      <!-- Loading State -->
      <div v-if="loading" class="flex flex-col items-center justify-center py-20 gap-4">
        <UIcon name="i-lucide-loader-circle" class="text-primary-400 text-4xl animate-spin" />
        <p class="text-gray-400 text-lg">Carregando produtos...</p>
      </div>

      <!-- Empty State -->
      <div v-else-if="!products.length" class="text-center py-20">
        <UIcon name="i-lucide-package-x" class="text-gray-600 text-6xl mb-4" />
        <p class="text-gray-400 text-lg">Nenhum produto disponivel no momento.</p>
      </div>

      <!-- Product Grid -->
      <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        <ProductCard
          v-for="product in products"
          :key="product.id"
          :product="product"
        />
      </div>
    </section>

    <!-- Footer -->
    <footer class="border-t border-gray-800 py-8 text-center">
      <p class="text-gray-500 text-sm">Compra segura e acesso imediato a todos os produtos.</p>
    </footer>
  </div>
</template>
