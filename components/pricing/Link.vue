<script setup lang="ts">
defineProps<{ title: string; to?: string }>()
</script>

<template>
  <li class="flex items-start gap-2">
    <IconsCheck css="mt-0.5 size-5 shrink-0 rounded-full bg-emerald-50 text-emerald-700" aria-hidden="true" />
    <NuxtLink v-if="to" :to="to" class="font-medium text-purple underline decoration-light underline-offset-4 hover:decoration-purple">
      {{ title }}
    </NuxtLink>
    <span v-else>{{ title }}</span>
  </li>
</template>
