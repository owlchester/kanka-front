<script setup lang="ts">
defineProps<{ title: string }>()
const expanded = ref(false)
</script>

<template>
  <div class="min-w-0 border-b border-white/15 md:border-0">
    <h2 class="text-sm font-bold tracking-wide text-white">
      <span class="hidden md:block">{{ title }}</span>
      <button
        type="button"
        class="flex w-full items-center justify-between gap-3 py-4 text-left md:hidden"
        :aria-expanded="expanded"
        @click="expanded = !expanded"
      >
        {{ title }}
        <i class="fa-solid text-xs" :class="expanded ? 'fa-minus' : 'fa-plus'" aria-hidden="true" />
      </button>
    </h2>
    <div
      class="flex-col items-start gap-3 pb-5 text-sm leading-relaxed [overflow-wrap:anywhere] md:mt-4 md:flex md:gap-2 md:pb-0"
      :class="expanded ? 'flex' : 'hidden'"
    >
      <slot />
    </div>
  </div>
</template>
