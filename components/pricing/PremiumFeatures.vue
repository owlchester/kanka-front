<script setup lang="ts">
import type { ComparisonGroup } from './Comparison.vue'

const { t } = useI18n()
const groups = computed<ComparisonGroup[]>(() => [
  {
    title: t('pricing.comparison.storage'),
    icon: 'fa-images',
    rows: [
      { label: t('pricing.premiumFeaturesTable.galleryStorage'), values: ['150 MiB', '3 GiB', '10 GiB', '25 GiB'], docs: 'features/campaigns/gallery' },
      { label: t('pricing.premiumFeaturesTable.maxFileSize'), values: ['3 MiB', '10 MiB', '50 MiB', '100 MiB'] },
      { label: t('pricing.premiumFeaturesTable.maxFileAssets'), values: [3, 20, Infinity, Infinity], docs: 'features/assets' },
    ],
  },
  {
    title: t('pricing.comparison.campaign'),
    icon: 'fa-book-open',
    rows: [
      { label: t('pricing.premiumFeaturesTable.maxCategories'), values: [0, 5, 10, 20], docs: 'features/campaigns/categories' },
      { label: t('pricing.premiumFeaturesTable.maxMembers'), values: [10, Infinity, Infinity, Infinity] },
      { label: t('pricing.premiumFeaturesTable.maxRoles'), values: [3, Infinity, Infinity, Infinity] },
      { label: t('pricing.premiumFeaturesTable.maxBookmarks'), values: [3, Infinity, Infinity, Infinity], docs: 'advanced/bookmarks' },
      { label: t('pricing.premiumFeaturesTable.aliases'), values: [2, Infinity, Infinity, Infinity], docs: 'features/aliases' },
      { label: t('pricing.premiumFeaturesTable.mapLayers'), values: [1, 20, 20, 20] },
      { label: t('pricing.premiumFeaturesTable.mapGroups'), values: [1, 20, 20, 20] },
      { label: t('pricing.premiumFeaturesTable.cssThemes'), values: [false, 45, 100, 100], docs: 'features/campaigns/theming' },
      { label: t('pricing.premiumFeaturesTable.messageLength'), values: [4000, 10000, 10000, 10000] },
      { label: t('pricing.premiumFeaturesTable.maxEntries'), values: [Infinity, Infinity, Infinity, Infinity] },
    ],
  },
])

// These features are identical across the three premium tiers.
const benefits = [
  {
    key: 'appearance',
    icon: 'fa-palette',
    items: [
      { key: 'plugins', docs: 'marketplace/marketplace' },
      { key: 'customTheme', docs: 'guides/dashboard' },
      { key: 'forceTheme' },
      { key: 'renameSidebar', docs: 'features/campaigns/sidebar' },
      { key: 'renameCategories', docs: 'features/campaigns/categories' },
      { key: 'customThumbnails', docs: 'features/campaigns/default-thumbnails' },
    ],
  },
  {
    key: 'worldbuilding',
    icon: 'fa-map',
    items: [
      { key: 'beautifulMaps' },
      { key: 'familyTrees', docs: 'entries/families/family-trees' },
      { key: 'headerImages' },
      { key: 'customTooltips' },
      { key: 'easyAccessLinks' },
      { key: 'achievements', docs: 'features/campaigns/achievements' },
    ],
  },
  {
    key: 'management',
    icon: 'fa-users',
    items: [
      { key: 'adFreeMembers', docs: 'articles/ads' },
      { key: 'multipleDashboards', docs: 'guides/dashboard' },
      { key: 'fullLogs', docs: 'features/history' },
      { key: 'recoverEntries', docs: 'features/campaigns/recovery' },
      { key: 'webhooks', docs: 'features/campaigns/webhooks' },
    ],
  },
]

function benefitLabel(key: string) {
  return t(`pricing.premiumFeaturesTable.${key}`, { plugins: t('pricing.premiumFeaturesTable.pluginsLabel') })
}
</script>

<template>
  <PricingComparison :title="$t('pricing.premium.title')" :groups="groups" />

  <div class="mx-auto flex w-full max-w-6xl flex-col gap-5">
    <h3 class="text-purple">{{ $t('pricing.comparison.shared') }}</h3>
    <div class="grid items-start gap-4 text-left lg:grid-cols-3">
      <details v-for="group in benefits" :key="group.key" class="group rounded-xl border border-light/50 bg-white">
        <summary class="flex cursor-pointer list-none items-center gap-3 rounded-xl p-4 font-semibold hover:bg-indigo-50">
          <i class="fa-solid w-5 text-center text-purple" :class="group.icon" aria-hidden="true" />
          {{ $t(`pricing.comparison.${group.key}`) }}
          <i class="fa-solid fa-plus ml-auto text-sm text-purple motion-safe:transition-transform group-open:rotate-45" aria-hidden="true" />
        </summary>
        <ul class="divide-y divide-light/30 px-4 pb-2">
          <li v-for="item in group.items" :key="item.key" class="flex min-h-11 items-center gap-2 py-2 text-sm">
            <IconsCheck css="size-5 shrink-0 text-emerald-700" aria-hidden="true" />
            <a v-if="item.key === 'plugins'" href="https://plugins.kanka.io" class="link underline decoration-light underline-offset-4">{{ benefitLabel(item.key) }}</a>
            <span v-else>{{ benefitLabel(item.key) }}</span>
            <PricingMore v-if="item.docs" :path="item.docs" :label="benefitLabel(item.key)" class="ml-auto" />
          </li>
        </ul>
      </details>
    </div>
    <p class="mx-auto max-w-3xl text-pretty text-sm text-slate-600">{{ $t('pricing.premiumFeaturesTable.tierPerks') }}</p>
  </div>
</template>

<style scoped>
summary::-webkit-details-marker {
  display: none;
}
</style>
