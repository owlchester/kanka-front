<script setup lang="ts">
defineProps<{
  date: string
  text: string
  highlight?: boolean
  future?: boolean
  first?: boolean
  last?: boolean
  nextIsFuture?: boolean
}>()
</script>

<template>
  <li class="grid grid-cols-[2rem_1fr] items-center sm:grid-cols-[10.5rem_2.5rem_1fr]">
    <!-- Date on desktop -->
    <div class="hidden pr-4 text-right sm:block">
      <span
        class="text-sm font-semibold"
        :class="highlight || future ? 'text-purple' : 'text-slate-600'"
      >
        {{ date }}
      </span>
    </div>

    <!-- Vertical spine & node -->
    <div class="relative flex h-full items-center justify-center">
      <span
        v-if="!first"
        aria-hidden="true"
        class="absolute bottom-1/2 left-1/2 top-0 -translate-x-1/2"
        :class="future ? 'border-l-2 border-dashed border-purple/40' : 'w-0.5 bg-indigo-200'"
      />
      <span
        v-if="!last"
        aria-hidden="true"
        class="absolute bottom-0 left-1/2 top-1/2 -translate-x-1/2"
        :class="nextIsFuture ? 'border-l-2 border-dashed border-purple/40' : 'w-0.5 bg-indigo-200'"
      />
      <span
        v-if="future"
        aria-hidden="true"
        class="relative z-10 grid size-7 place-items-center rounded-full bg-purple text-xs text-white shadow-sm ring-4 ring-indigo-100"
      >
        <i class="fa-solid fa-rocket" />
      </span>
      <span
        v-else-if="highlight"
        aria-hidden="true"
        class="relative z-10 size-3.5 rounded-full bg-purple ring-4 ring-indigo-100"
      />
      <span
        v-else
        aria-hidden="true"
        class="relative z-10 size-2.5 rounded-full border-2 border-purple/70 bg-white"
      />
    </div>

    <!-- Milestone card -->
    <div class="py-2 pl-2 sm:pl-3">
      <div
        class="rounded-xl border px-5 py-3.5 text-left shadow-sm"
        :class="
          future
            ? 'border-dashed border-purple/45 bg-indigo-50/50'
            : highlight
              ? 'border-purple/25 bg-white'
              : 'border-light/40 bg-white'
        "
      >
        <p class="mb-1 text-xs font-bold uppercase tracking-wide text-purple sm:hidden">
          {{ date }}
        </p>
        <p class="text-sm text-dark sm:text-base" :class="{ 'font-medium': highlight || future }">
          {{ text }}
        </p>
      </div>
    </div>
  </li>
</template>
