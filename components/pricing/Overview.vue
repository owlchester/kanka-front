<script setup lang="ts">
import { CURRENCY_META, normalizeCurrency } from '~/composables/currency'

const props = withDefaults(defineProps<{
  currency?: string
  period?: boolean
  source?: string
}>(), {
  currency: 'USD',
  period: true,
  source: 'pricing',
})

const { t } = useI18n()
const localePath = useLocalePath()
const normalizedCurrency = computed(() => normalizeCurrency(props.currency))
const prices = computed(() => CURRENCY_META[normalizedCurrency.value].prices)
const plans = [
  { key: 'kobold', name: 'Kobold' },
  { key: 'owlbear', name: 'Owlbear' },
  { key: 'wyvern', name: 'Wyvern' },
  { key: 'elemental', name: 'Elemental' },
] as const

const features = computed(() => ({
  kobold: [
    { title: t('pricing.overview.campaigns') },
    { title: t('pricing.overview.entries') },
    { title: t('pricing.overview.members') },
    { title: t('pricing.overview.freeUploads') },
    { title: t('pricing.overview.updates') },
  ],
  owlbear: [
    { title: t('pricing.overview.owlbear'), to: localePath('/premium') },
    { title: t('pricing.overview.uploads', { size: 10 }) },
    { title: t('pricing.overview.adFree') },
    { title: t('pricing.overview.discord') },
    { title: t('pricing.overview.roadmap') },
  ],
  wyvern: [
    { title: t('pricing.overview.wyvern'), to: localePath('/premium') },
    { title: t('pricing.overview.uploads', { size: 50 }) },
    { title: t('pricing.overview.inherits', { plan: 'Owlbear' }) },
    { title: t('pricing.paidFeaturesTable.campaignImporter') },
    { title: t('pricing.paidFeaturesTable.mcp'), to: localePath('/mcp') },
  ],
  elemental: [
    { title: t('pricing.overview.elemental'), to: localePath('/premium') },
    { title: t('pricing.overview.uploads', { size: 100 }) },
    { title: t('pricing.overview.inherits', { plan: 'Wyvern' }) },
    { title: t('pricing.overview.domain') },
    { title: t('pricing.overview.champion') },
  ],
}))
</script>

<template>
  <div class="pricing-cards mx-auto grid w-full max-w-7xl gap-x-5 gap-y-9 pt-2 sm:grid-cols-2 xl:grid-cols-4">
    <PricingTier
      v-for="plan in plans"
      :key="plan.key"
      :tier="plan.name"
      :plan="plan.key"
      :currency="normalizedCurrency"
      :price="plan.key === 'kobold' ? undefined : prices[plan.key]"
      :discounted="period"
      :source="source"
    >
      <PricingLink v-for="feature in features[plan.key]" :key="feature.title" v-bind="feature" />
    </PricingTier>
  </div>
</template>
