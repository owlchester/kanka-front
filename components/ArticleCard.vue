<script setup lang="ts">
const props = defineProps<{ to: string, title: string, description?: string, label: string, related?: boolean }>()

const icons: Record<string, string> = {
  'dnd-5e-campaign-manager-guide': 'dice-d20',
  'pathfinder-2e-campaign-manager-guide': 'compass',
  'fantasy-calendar-worldbuilding-guide': 'calendar-days',
  'how-much-worldbuilding-do-you-really-need': 'scale-balanced',
  'start-creating-your-world': 'mountain-sun',
  'npc-character-sheet-template': 'address-card',
  'session-0-checklist-and-template': 'list-check',
  'worldbuilding-bible-template': 'book-atlas',
  worldbuilding: 'earth-americas',
  hierarchies: 'sitemap',
  characters: 'user',
  factions: 'flag',
  prep: 'scroll',
  players: 'users',
  'living-web': 'diagram-project',
  'game-masters': 'dragon',
  worldbuilders: 'map',
  writers: 'feather-pointed',
  'content-creators': 'palette',
}

const icon = computed(() => icons[props.to.substring(props.to.lastIndexOf('/') + 1)] ?? 'book-open')
</script>

<template>
  <NuxtLink
    :to="to"
    class="interactive-card group flex min-w-0 flex-col gap-3 rounded-xl border border-light/40 bg-white p-6 text-left shadow-sm hover:border-purple/60 hover:shadow-md focus-visible:outline-blue"
  >
    <span class="grid size-11 place-items-center rounded-xl bg-indigo-50 text-xl text-purple">
      <i class="fa-solid" :class="`fa-${icon}`" aria-hidden="true" />
    </span>
    <component :is="related ? 'h3' : 'h2'" class="text-xl font-bold leading-snug text-dark group-hover:text-purple">
      {{ title }}
    </component>
    <p class="grow text-pretty text-slate-700">{{ description }}</p>
    <span class="mt-2 text-sm font-medium text-purple group-hover:underline">
      {{ label }} <span class="action-arrow" aria-hidden="true">&rarr;</span>
    </span>
  </NuxtLink>
</template>
