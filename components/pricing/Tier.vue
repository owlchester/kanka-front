<template>
  <div class="flex flex-col gap-2">
    <p class="text-purple text-left" v-if="popular">{{ $t('pricingTier.popular') }}</p>
    <p class="text-dark text-left" v-else-if="best">{{ $t('pricingTier.bestValue') }}</p>
    <div v-else class=""><br /></div>
    <div :class="boxCss()">
      <div class="flex gap-6 justify-between">
        <div class="flex flex-col gap-2">
          <h2 class="text-dark text-md">{{ tier }}</h2>
          <div v-if="isFree">
            <p class="text-purple font-medium">{{ $t('pricingTier.free') }}</p>
          </div>
          <div v-else-if="!discounted">
            <p class="text-purple font-medium">
              {{ currencySymbol }}{{ formattedMonthly }}{{ $t('pricingTier.perMonth') }}
            </p>
          </div>
          <div v-else>
            <p class="text-purple font-medium">
              {{ currencySymbol }}{{ formattedYearlyMonthly }}{{ $t('pricingTier.perMonth') }}
            </p>
            <p class="text-light text-sm">{{ $t('pricingTier.billedYearly') }}</p>
          </div>
        </div>
        <NuxtImg :src="thumbnail" class="h-[71px] w-[71px] shrink-0 object-contain" :alt="tier" width="71" height="71" loading="lazy" />
      </div>

      <div class="flex flex-col gap-3 grow">
        <slot />
      </div>

      <a
        :href="registerUrl"
        rel="nofollow"
        class="btn btn-primary text-center"
        @click="onClickRegister"
      >
        {{ cta }}
      </a>
    </div>
  </div>
</template>

<script setup lang="ts">
import { CURRENCY_META, formatMonthlyFromYearly, normalizeCurrency } from '~/composables/currency'

const props = withDefaults(defineProps<{
  tier: string
  plan?: string
  currency?: string
  monthly: string | number
  yearly?: string | number
  thumbnail: string
  cta: string
  best?: boolean
  popular?: boolean
  discounted?: boolean
  source?: string
}>(), {
  currency: 'USD',
  source: 'pricing',
})

const normalizedCurrency = computed(() => normalizeCurrency(props.currency))
const currencySymbol = computed(() => CURRENCY_META[normalizedCurrency.value].symbol)
const isFree = computed(() => props.monthly === 'Free' || Number(props.monthly) === 0)
const formattedMonthly = computed(() => Number(props.monthly).toFixed(2))
const formattedYearlyMonthly = computed(() => {
  if (props.yearly && !Number.isNaN(Number(props.yearly))) {
    return formatMonthlyFromYearly(Number(props.yearly))
  }
  return (Number(props.monthly) * 10 / 12).toFixed(2)
})

const planSlug = computed(() => (props.plan || props.tier || 'kobold').toLowerCase())
const billingSlug = computed(() => (props.discounted ? 'yearly' : 'monthly'))

const registerUrl = useRegisterUrl(
  props.source,
  () => isFree.value
    ? { plan: planSlug.value }
    : { plan: planSlug.value, billing: billingSlug.value, currency: normalizedCurrency.value }
)

function onClickRegister() {
  trackRegisterClick(
    `${props.source}_${planSlug.value}`,
    isFree.value
      ? { plan: planSlug.value }
      : { plan: planSlug.value, billing: billingSlug.value, currency: normalizedCurrency.value }
  )
}

function boxCss() {
  let classes = 'flex flex-col gap-8 p-8 bg-white border rounded-md text-left grow'
  if (props.best) {
    classes += ' border-dark'
  } else if (props.popular) {
    classes += ' border-blue'
  }
  return classes
}
</script>
