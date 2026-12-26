<script setup lang="ts">
defineProps<{
  amount: string
  text: string
  icon?: string
  playful?: boolean
}>()
</script>

<template>
  <div
    class="flex flex-col items-center justify-center gap-2 rounded-2xl border bg-white px-5 py-6 text-center shadow-sm"
    :class="playful ? 'border-dashed border-purple/40' : 'border-light/50'"
  >
    <span
      v-if="icon"
      class="mb-1 grid size-10 place-items-center rounded-xl text-lg"
      :class="playful ? 'bg-indigo-100/80 text-purple' : 'bg-indigo-50 text-purple'"
    >
      <i class="fa-solid" :class="icon" aria-hidden="true" />
    </span>
    <span class="text-2xl font-bold tracking-tight text-purple tabular-nums sm:text-3xl">{{ amount }}</span>
    <span class="text-balance text-sm text-dark/80">{{ text }}</span>
  </div>
</template>
