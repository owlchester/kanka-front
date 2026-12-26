<template>
  <ArticleTable
    :headers="[$t('comparisonCommon.featureCol', 'Feature'), 'Kanka', competitor]"
    :rows="rows.map(row => ({ heading: row.feature, values: [row.kanka, row.competitor] }))"
    highlight-first-column
  />
</template>

<script setup lang="ts">
export interface ComparisonRow {
  feature: string
  kanka: string
  competitor: string
}

defineProps<{
  competitor: string
  rows: ComparisonRow[]
}>()
</script>
