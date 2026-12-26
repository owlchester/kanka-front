export type SupportedCurrency = 'USD' | 'EUR' | 'BRL'

export interface TierPrice {
  monthly: number
  yearly: number
}

export interface CurrencyConfig {
  code: SupportedCurrency
  symbol: string
  prices: {
    owlbear: TierPrice
    wyvern: TierPrice
    elemental: TierPrice
  }
}

export const CURRENCY_META: Record<SupportedCurrency, CurrencyConfig> = {
  USD: {
    code: 'USD',
    symbol: '$',
    prices: {
      owlbear: { monthly: 4.99, yearly: 49.90 },
      wyvern: { monthly: 9.99, yearly: 99.90 },
      elemental: { monthly: 24.99, yearly: 249.90 },
    },
  },
  EUR: {
    code: 'EUR',
    symbol: '€',
    prices: {
      owlbear: { monthly: 4.99, yearly: 49.90 },
      wyvern: { monthly: 9.99, yearly: 99.90 },
      elemental: { monthly: 24.99, yearly: 249.90 },
    },
  },
  BRL: {
    code: 'BRL',
    symbol: 'R$',
    prices: {
      owlbear: { monthly: 19.99, yearly: 199.90 },
      wyvern: { monthly: 39.99, yearly: 399.90 },
      elemental: { monthly: 99.99, yearly: 999.90 },
    },
  },
}

const EU_CODES = new Set([
  'AT', 'BE', 'BG', 'CY', 'CZ', 'DE', 'DK', 'EE', 'EL', 'ES',
  'FI', 'FR', 'GR', 'HR', 'HU', 'IE', 'IT', 'LT', 'LU', 'LV',
  'MT', 'NL', 'PL', 'PT', 'RO', 'SE', 'SI', 'SK',
])

export function normalizeCurrency(code?: string | null): SupportedCurrency {
  const upper = (code || '').toUpperCase()
  if (upper === 'EUR' || upper === 'BRL' || upper === 'USD') {
    return upper
  }
  return 'USD'
}

export function formatMonthlyFromYearly(yearly: number): string {
  return (yearly / 12).toFixed(2)
}

export function asyncCurrency() {
  const { locale } = useI18n()
  const cookie = useCookie<string | null>('front_currency', { default: () => null })
  // Prerendered prices use the locale default. Apply a saved preference after hydration
  // so the plan links, selected currency and displayed prices update together.
  const mounted = ref(false)
  const geoChecked = useState<boolean>('currency_geo_checked', () => false)
  const isReady = ref(false)
  const isLoading = ref(false)
  const error = ref<unknown>(undefined)

  function localeDefault(): SupportedCurrency {
    if (locale.value === 'pt-BR') return 'BRL'
    if (locale.value === 'fr' || locale.value === 'de') return 'EUR'
    return 'USD'
  }

  const country = computed<SupportedCurrency>({
    get() {
      if (mounted.value && cookie.value) {
        return normalizeCurrency(cookie.value)
      }
      return localeDefault()
    },
    set(val: SupportedCurrency) {
      cookie.value = normalizeCurrency(val)
    },
  })

  const state = country

  function setCurrency(code: SupportedCurrency) {
    country.value = normalizeCurrency(code)
  }

  async function execute() {
    if (cookie.value || geoChecked.value) {
      isReady.value = true
      return
    }

    const runtimeConfig = useRuntimeConfig().public
    if (!runtimeConfig.location) {
      isReady.value = true
      return
    }

    geoChecked.value = true
    error.value = undefined
    isLoading.value = true

    try {
      const response = await $fetch<Record<string, any>>(runtimeConfig.location)
      if (cookie.value) {
        isReady.value = true
        return
      }
      const detected = (response?.country || response?.value?.country || '').toUpperCase()

      if (detected === 'BR') {
        cookie.value = 'BRL'
      } else if (EU_CODES.has(detected)) {
        cookie.value = 'EUR'
      } else if (detected) {
        cookie.value = 'USD'
      }
      isReady.value = true
    } catch (e) {
      error.value = e
      isReady.value = true
    } finally {
      isLoading.value = false
    }
  }

  onMounted(() => {
    mounted.value = true
    execute()
  })

  return {
    state,
    isReady,
    isLoading,
    error,
    country,
    setCurrency,
  }
}
