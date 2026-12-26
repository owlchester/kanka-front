<script setup lang="ts">
defineProps<{ path: string; label: string }>()
</script>

<template>
  <a
    :href="`https://docs.kanka.io/en/latest/${path}.html`"
    target="_blank"
    rel="noopener noreferrer"
    :aria-label="`${$t('pricingTier.learnMore')} · ${label}`"
    :title="$t('pricingTier.learnMore')"
    class="grid size-8 shrink-0 place-items-center rounded-full text-purple hover:bg-indigo-100"
  >
    <i class="fa-regular fa-book" aria-hidden="true" />
  </a>
</template>
