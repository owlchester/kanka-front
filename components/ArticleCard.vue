<script setup lang="ts">
defineProps<{ to: string, title: string, description?: string, label: string, related?: boolean }>()
</script>

<template>
  <NuxtLink
    :to="to"
    class="group flex min-w-0 flex-col gap-3 rounded-xl border border-light/40 bg-white p-6 text-left shadow-sm transition hover:border-purple/60 hover:shadow-md focus-visible:outline-blue"
  >
    <component :is="related ? 'h3' : 'h2'" class="text-xl font-bold leading-snug text-dark group-hover:text-purple">
      {{ title }}
    </component>
    <p class="grow text-pretty text-slate-700">{{ description }}</p>
    <span class="mt-2 text-sm font-medium text-purple group-hover:underline">
      {{ label }} <span aria-hidden="true">&rarr;</span>
    </span>
  </NuxtLink>
</template>
