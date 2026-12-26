<script lang="ts">
type Value = number | string | boolean

export interface ComparisonGroup {
  title: string
  icon: string
  rows: {
    label: string
    values: [Value, Value, Value, Value]
    docs?: string
    link?: string
  }[]
}
</script>

<script setup lang="ts">
const props = defineProps<{
  title: string
  groups: ComparisonGroup[]
  prices?: string[]
}>()

const { t } = useI18n()
const tiers = ['kobold', 'owlbear', 'wyvern', 'elemental']
const names = computed(() => [
  props.prices ? 'Kobold' : t('pricing.premiumFeaturesTable.standardCampaign'),
  'Owlbear', 'Wyvern', 'Elemental',
])
const collapsed = ref<Record<string, boolean>>({})
</script>

<template>
  <div class="plan-comparison mx-auto w-full max-w-6xl rounded-2xl border border-light/50 bg-white shadow-sm">
    <table class="w-full table-fixed border-separate border-spacing-0" role="table" :aria-label="title">
      <thead class="sticky top-16 z-10 bg-white rounded-t-2xl" role="rowgroup">
        <tr role="row">
          <th scope="col" role="columnheader" class="feature-column text-left text-purple">
            {{ $t('pricing.comparison.feature') }}
          </th>
          <th v-for="(tier, index) in tiers" :key="tier" scope="col" role="columnheader">
            <div class="flex flex-col items-center gap-1">
              <NuxtImg :src="`images/tiers/${tier}.png`" width="80" height="80" format="webp" loading="lazy" alt="" class="size-8 object-contain md:size-10" />
              <span>{{ names[index] }}</span>
              <span v-if="prices" class="text-xs font-medium text-purple lg:text-sm">
                {{ prices[index] }}<span v-if="index" class="max-md:sr-only">{{ $t('pricingTier.perMonth') }}</span>
              </span>
            </div>
          </th>
        </tr>
      </thead>
      <tbody v-for="group in groups" :key="group.icon" role="rowgroup">
        <tr role="row">
          <th scope="rowgroup" colspan="5" class="group-heading">
            <button
              type="button"
              class="flex w-full items-center gap-3 px-4 py-3 text-left font-semibold text-purple hover:bg-indigo-100/60 md:px-6"
              :aria-expanded="!collapsed[group.icon]"
              @click="collapsed[group.icon] = !collapsed[group.icon]"
            >
              <i class="fa-solid w-4 text-center" :class="group.icon" aria-hidden="true" />
              {{ group.title }}
              <i class="fa-solid fa-chevron-down ml-auto text-xs motion-safe:transition-transform" :class="{ '-rotate-90': collapsed[group.icon] }" aria-hidden="true" />
            </button>
          </th>
        </tr>
        <tr v-for="row in group.rows" v-show="!collapsed[group.icon]" :key="row.label" role="row" class="feature-row">
          <th scope="row" role="rowheader">
            <div class="flex items-center justify-between gap-2">
              <NuxtLink v-if="row.link" :to="row.link" class="link underline decoration-light underline-offset-4">
                {{ row.label }}
              </NuxtLink>
              <span v-else>{{ row.label }}</span>
              <PricingMore v-if="row.docs" :path="row.docs" :label="row.label" />
            </div>
          </th>
          <td v-for="(value, index) in row.values" :key="index" role="cell">
            <template v-if="value === true">
              <IconsCheck css="size-6 rounded-full bg-emerald-50 text-emerald-700" aria-hidden="true" />
              <span class="sr-only">{{ $t('pricing.comparison.included') }}</span>
            </template>
            <template v-else-if="value === false">
              <span aria-hidden="true" class="text-slate-400">—</span>
              <span class="sr-only">{{ $t('pricing.comparison.excluded') }}</span>
            </template>
            <template v-else-if="value === Infinity">
              <IconsInfinity css="size-5 text-purple" aria-hidden="true" />
              <span class="sr-only">{{ $t('pricing.comparison.unlimited') }}</span>
            </template>
            <template v-else>{{ typeof value === 'number' ? $n(value) : value }}</template>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.plan-comparison {
  @apply text-sm text-dark lg:text-[15px];
}
.plan-comparison thead th {
  @apply static h-auto bg-white py-3 text-center text-base leading-tight tracking-tight;
  box-shadow: inset 0 -1px #95b5d866;
}
.plan-comparison .feature-column {
  @apply w-[36%] rounded-tl-2xl pl-6 text-left;
}
thead th:last-child {
  @apply rounded-tr-2xl;
}
.group-heading {
  @apply bg-indigo-50/80 p-0;
}
.feature-row th {
  @apply py-2 pl-6 pr-3 text-left font-medium;
}
.plan-comparison .feature-row td {
  @apply border-0 py-3 text-center font-semibold tabular-nums;
}
.plan-comparison .feature-row + .feature-row > * {
  @apply border-t border-light/30;
}
.feature-row:hover {
  @apply bg-indigo-50/40;
}
.plan-comparison :is(a, button) {
  scroll-margin-top: 8rem;
}
@media (max-width: 767px) {
  /* A full-width row label keeps all four values aligned with their headers. */
  .plan-comparison :is(table, thead, tbody) {
    display: block;
  }
  .plan-comparison tr {
    @apply grid grid-cols-4;
  }
  .plan-comparison .feature-column {
    @apply sr-only;
  }
  .plan-comparison thead th {
    @apply py-2;
    font-size: clamp(.75rem, 3.5vw, .875rem);
  }
  thead th:nth-child(2) {
    @apply rounded-tl-2xl;
  }
  tbody th {
    @apply col-span-full;
  }
  .feature-row th {
    @apply px-3 pb-0 pt-2;
  }
  .plan-comparison .feature-row + .feature-row td {
    @apply border-0;
  }
  .plan-comparison .feature-row td {
    @apply flex items-center justify-center pb-3 pt-1;
    font-size: clamp(.8125rem, 3.7vw, .875rem);
  }
}
</style>
