const UNTRANSLATED_PATHS = new Set(['/privacy-policy', '/terms-and-conditions'])

export function useLocaleSwitchTarget() {
  const route = useRoute()
  const localePath = useLocalePath()
  const switchLocalePath = useSwitchLocalePath()
  const mounted = ref(false)
  onMounted(() => { mounted.value = true })

  return (code: string) => {
    const locale = code as Parameters<typeof switchLocalePath>[0]
    if (UNTRANSLATED_PATHS.has(route.path)) return localePath('/', locale)

    const target = switchLocalePath(locale) || localePath('/', locale)
    // URL fragments aren't sent to the server. Restore them after hydration.
    return mounted.value ? target : target.split('#')[0]
  }
}
