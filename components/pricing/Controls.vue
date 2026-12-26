<template>
  <div class="flex flex-wrap gap-4 sm:gap-8 items-center justify-center">
    <div class="rounded-full text-black btn flex items-center bg-switcher p-1" role="group" :aria-label="$t('pricing.periodToggle.label', 'Billing period')">
      <button
        type="button"
        @click="$emit('update:yearly', false)"
        :aria-pressed="!yearly"
        :class="toggleButtonClass(!yearly)"
      >
        <span>{{ $t('pricing.periodToggle.monthly') }}</span>
      </button>
      <button
        type="button"
        @click="$emit('update:yearly', true)"
        :aria-pressed="yearly"
        :class="toggleButtonClass(yearly, true)"
      >
        <span>{{ $t('pricing.periodToggle.yearly') }}</span>
        <span class="text-xs leading-tight opacity-90">{{ $t('pricing.periodToggle.savePercent') }}</span>
      </button>
    </div>

    <div class="rounded-full text-black btn flex items-center bg-switcher p-1" role="group" :aria-label="$t('pricing.currencyToggle.label', 'Currency')">
      <button
        v-for="code in currencies"
        :key="code"
        type="button"
        @click="$emit('update:currency', code)"
        :aria-pressed="normalizedCurrency === code"
        :class="currencyButtonClass(normalizedCurrency === code)"
      >
        <span>{{ $t(`pricing.currencyToggle.${code.toLowerCase()}`, code) }}</span>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { normalizeCurrency, type SupportedCurrency } from '~/composables/currency'

const props = defineProps<{
  yearly: boolean
  currency: string
}>()

defineEmits<{
  'update:yearly': [value: boolean]
  'update:currency': [value: SupportedCurrency]
}>()

const currencies: SupportedCurrency[] = ['USD', 'EUR', 'BRL']
const normalizedCurrency = computed(() => normalizeCurrency(props.currency))

function toggleButtonClass(active: boolean, stacked = false) {
  const base = `rounded-full h-14 px-5 sm:w-32 flex justify-center items-center cursor-pointer transition-colors duration-200 ${stacked ? 'flex-col' : ''}`
  return active ? `${base} bg-purple text-white` : base
}

function currencyButtonClass(active: boolean) {
  const base = 'rounded-full h-14 px-4 sm:px-6 flex justify-center items-center cursor-pointer transition-colors duration-200'
  return active ? `${base} bg-purple text-white` : base
}
</script>
