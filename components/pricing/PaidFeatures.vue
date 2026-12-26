<script setup lang="ts">
import { CURRENCY_META, formatMonthlyFromYearly, normalizeCurrency } from '~/composables/currency'
import type { ComparisonGroup } from './Comparison.vue'

const props = withDefaults(defineProps<{
  currency?: string
  period?: boolean
}>(), {
  currency: 'USD',
  period: true,
})

const { t } = useI18n()
const localePath = useLocalePath()
const prices = computed(() => {
  const meta = CURRENCY_META[normalizeCurrency(props.currency)]
  const paid = (['owlbear', 'wyvern', 'elemental'] as const).map(tier => {
    const price = meta.prices[tier]
    return meta.symbol + (props.period ? formatMonthlyFromYearly(price.yearly) : price.monthly.toFixed(2))
  })
  return [t('pricing.paidFeaturesTable.free'), ...paid]
})

const groups = computed<ComparisonGroup[]>(() => [
  {
    title: t('pricing.comparison.account'),
    icon: 'fa-user',
    rows: [
      { label: t('pricing.paidFeaturesTable.campaigns'), values: [Infinity, Infinity, Infinity, Infinity] },
      { label: t('pricing.paidFeaturesTable.premiumCampaigns'), values: [false, 1, 3, 7], link: localePath('/premium') },
      { label: t('pricing.paidFeaturesTable.fileUploadSizes'), values: ['3 MiB', '10 MiB', '50 MiB', '100 MiB'] },
      { label: t('pricing.paidFeaturesTable.mapUploadSizes'), values: ['5 MiB', '10 MiB', '50 MiB', '100 MiB'] },
      { label: t('pricing.paidFeaturesTable.adFree'), values: [false, true, true, true], docs: 'articles/ads' },
      { label: t('pricing.paidFeaturesTable.moreElements'), values: [false, true, true, true] },
    ],
  },
  {
    title: t('pricing.comparison.tools'),
    icon: 'fa-toolbox',
    rows: [
      { label: t('pricing.paidFeaturesTable.csvMarkdownImporter'), values: [true, true, true, true] },
      { label: t('pricing.paidFeaturesTable.apiRequests'), values: [false, true, true, true] },
      { label: t('pricing.paidFeaturesTable.campaignImporter'), values: [false, false, true, true], docs: 'features/campaigns/import' },
      { label: t('pricing.paidFeaturesTable.mcp'), values: [false, false, true, true], link: localePath('/mcp') },
      { label: t('pricing.paidFeaturesTable.customDomain'), values: [false, false, false, 1] },
    ],
  },
  {
    title: t('pricing.comparison.community'),
    icon: 'fa-users',
    rows: [
      { label: t('pricing.paidFeaturesTable.discordChannel', { discord: 'Discord' }), values: [false, true, true, true], link: 'https://discord.gg/rhsyZJ4' },
      { label: t('pricing.paidFeaturesTable.hallOfFame', { hallOfFame: t('footer.community.hallOfFame') }), values: [false, true, true, true], link: localePath('/hall-of-fame') },
      { label: t('pricing.paidFeaturesTable.roadmapVote'), values: [false, true, true, true] },
      { label: t('pricing.paidFeaturesTable.roadmapChampion'), values: [false, false, false, 1] },
    ],
  },
])
</script>

<template>
  <PricingComparison :title="$t('pricing.paidFeatures.title')" :prices="prices" :groups="groups" />
</template>
