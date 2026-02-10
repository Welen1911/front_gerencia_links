export async function apiFetch<T>(path: string) {
  const config = useRuntimeConfig()

  return $fetch<T>(`${config.public.apiBase}${path}`, {
    headers: {
      Authorization: `Bearer ${config.public.apiKey}`,
    },
  })
}
