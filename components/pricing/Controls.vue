<template>
  <div class="flex flex-wrap gap-3 sm:gap-5 items-center justify-center">
    <div class="flex items-center rounded-full border border-light/50 bg-white p-1 text-sm font-medium text-dark shadow-sm" role="group" :aria-label="$t('pricing.periodToggle.label', 'Billing period')">
      <button
        type="button"
        @click="$emit('update:yearly', false)"
        :aria-pressed="!yearly"
        :class="optionClass(!yearly)"
      >
        <span>{{ $t('pricing.periodToggle.monthly') }}</span>
      </button>
      <button
        type="button"
        @click="$emit('update:yearly', true)"
        :aria-pressed="yearly"
        :class="optionClass(yearly)"
      >
        <span>{{ $t('pricing.periodToggle.yearly') }}</span>
        <span class="rounded-full px-1.5 py-0.5 text-xs leading-tight" :class="yearly ? 'bg-white/20' : 'bg-indigo-50 text-purple'">{{ $t('pricing.periodToggle.savePercent') }}</span>
      </button>
    </div>

    <div class="flex items-center rounded-full border border-light/50 bg-white p-1 text-sm font-medium text-dark shadow-sm" role="group" :aria-label="$t('pricing.currencyToggle.label', 'Currency')">
      <button
        v-for="code in currencies"
        :key="code"
        type="button"
        @click="$emit('update:currency', code)"
        :aria-pressed="normalizedCurrency === code"
        :class="optionClass(normalizedCurrency === code)"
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

function optionClass(active: boolean) {
  return [
    'inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full px-3 sm:px-5 transition-colors',
    active ? 'bg-purple text-white' : 'hover:bg-indigo-50',
  ]
}
</script>
