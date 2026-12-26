<script setup lang="ts">
defineProps<{
  headers: string[]
  rows: { heading: string, values: string[], highlight?: boolean }[]
  highlightFirstColumn?: boolean
}>()
</script>

<template>
  <div class="comparison-table">
    <table class="w-full text-left">
      <thead class="max-sm:sr-only">
        <tr>
          <th v-for="header in headers" :key="header" scope="col">{{ header }}</th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="row in rows"
          :key="row.heading"
          class="grid border-t border-light/40 sm:table-row"
          :class="{ 'bg-purple/5': row.highlight }"
        >
          <th scope="row" class="bg-indigo-50 text-purple sm:w-1/4 sm:bg-transparent">{{ row.heading }}</th>
          <td
            v-for="(value, index) in row.values"
            :key="index"
            :class="{ 'bg-purple/5': highlightFirstColumn && index === 0 }"
          >
            <strong class="block text-dark sm:hidden" aria-hidden="true">{{ headers[index + 1] }}</strong>
            {{ value }}
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
