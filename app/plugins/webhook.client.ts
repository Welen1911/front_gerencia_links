import { useProductSSE } from '~/composables/useProductSSE'

export default defineNuxtPlugin(() => {
  const { connect } = useProductSSE()
  connect()
})
