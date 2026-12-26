<script setup lang="ts">
import { CURRENCY_META, formatMonthlyFromYearly, type SupportedCurrency, type TierPrice } from '~/composables/currency'

const props = defineProps<{
  tier: string
  plan: string
  price?: TierPrice
  currency: SupportedCurrency
  discounted: boolean
  source: string
}>()

const localePath = useLocalePath()
const symbol = computed(() => CURRENCY_META[props.currency].symbol)
const monthly = computed(() => {
  if (!props.price) return
  return props.discounted ? formatMonthlyFromYearly(props.price.yearly) : props.price.monthly.toFixed(2)
})
const registerParams = computed(() => ({
  plan: props.plan,
  ...(props.price && { billing: props.discounted ? 'yearly' : 'monthly', currency: props.currency }),
}))
const registerUrl = useRegisterUrl(props.source, registerParams)
</script>

<template>
  <article
    class="relative flex min-w-0 flex-col rounded-2xl border bg-white px-5 py-6 text-left text-dark sm:px-6"
    :class="plan === 'owlbear' ? 'border-purple shadow-lg shadow-indigo-100/70 ring-1 ring-purple' : 'border-light/50 shadow-sm'"
  >
    <span
      v-if="plan === 'owlbear' || plan === 'wyvern'"
      class="absolute left-1/2 top-0 flex w-max max-w-[95%] -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 rounded-full px-3 py-1 text-center text-xs font-semibold"
      :class="plan === 'owlbear' ? 'bg-purple text-white' : 'bg-indigo-100 text-purple'"
    >
      <i class="fa-solid" :class="plan === 'owlbear' ? 'fa-star' : 'fa-gem'" aria-hidden="true" />
      {{ plan === 'owlbear' ? $t('pricingTier.popular') : $t('pricingTier.bestValue') }}
    </span>

    <div class="flex items-center gap-3">
      <NuxtImg :src="`images/tiers/${plan}.png`" alt="" width="104" height="104" format="webp" class="size-[52px] object-contain" loading="lazy" />
      <h3>{{ tier }}</h3>
    </div>

    <div class="my-5">
      <div class="flex flex-wrap items-baseline gap-x-1">
        <span class="text-4xl font-bold tracking-tight">{{ price ? symbol + monthly : $t('pricingTier.free') }}</span>
        <span v-if="price" class="text-sm text-slate-600">{{ $t('pricingTier.perMonth') }}</span>
      </div>
      <p class="mt-1 text-sm text-slate-600">
        <template v-if="!price">{{ $t('pricingTier.noSubscription') }}</template>
        <template v-else-if="discounted">{{ $t('pricingTier.billedYearly', { amount: symbol + price.yearly.toFixed(2) }) }}</template>
        <template v-else>{{ $t('pricingTier.billedMonthly') }}</template>
      </p>
    </div>

    <a
      :href="registerUrl"
      rel="nofollow"
      class="flex min-h-12 items-center justify-center rounded-full border border-purple px-3 py-2 text-center text-sm font-semibold transition-colors"
      :class="plan === 'owlbear' ? 'bg-purple text-white hover:bg-dark' : 'text-purple hover:bg-indigo-50'"
      @click="trackRegisterClick(`${source}_${plan}`, registerParams)"
    >
      {{ price ? $t('pricingTier.startWithPlan', { tier }) : $t('pricingTier.startFree') }}
    </a>

    <ul class="my-6 flex grow flex-col gap-3 text-sm">
      <slot />
    </ul>

    <NuxtLink :to="localePath('/features')" class="self-start text-sm font-medium text-purple hover:underline hover:underline-offset-4">
      {{ $t('pricingTier.learnMore') }} <span aria-hidden="true">→</span>
    </NuxtLink>
  </article>
</template>
