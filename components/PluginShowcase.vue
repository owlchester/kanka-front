<template>
  <div class="flex flex-col gap-8 w-full max-w-6xl mx-auto">
    <div class="flex flex-col gap-3 max-w-3xl mx-auto">
      <span class="inline-block self-center rounded-full bg-purple/10 text-purple text-xs font-semibold uppercase tracking-wide px-3 py-1">
        {{ $t('pluginShowcase.badge', '200+ Community Plugins') }}
      </span>
      <h2 class="text-purple">{{ $t('pluginShowcase.title', 'Install community themes & RPG templates in one click') }}</h2>
      <p>{{ $t('pluginShowcase.lead', 'Explore themes, statblock templates, and worldbuilding packs created by Kanka’s community on the Plugin Library—no custom CSS required.') }}</p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
      <a
        v-for="item in items"
        :key="item.key"
        :href="item.href"
        target="_blank"
        rel="noopener noreferrer"
        class="interactive-card rounded-xl border border-light/40 bg-white hover:border-purple/50 hover:shadow-md p-6 flex flex-col gap-3 group"
      >
        <div class="flex items-center justify-between gap-2">
          <span class="inline-block rounded-full bg-purple/10 text-purple text-xs font-semibold px-2.5 py-0.5">
            {{ item.tag }}
          </span>
          <i :class="`${item.icon} text-purple text-xl`" aria-hidden="true" />
        </div>
        <h3 class="text-dark group-hover:text-purple transition-colors leading-snug">
          {{ item.title }}
        </h3>
        <p class="text-dark/80 text-sm grow">
          {{ item.body }}
        </p>
        <span class="text-purple text-sm font-medium">
          {{ $t('pluginShowcase.exploreCard', 'Explore on Plugin Library') }} &rarr;
        </span>
      </a>
    </div>

    <div class="flex flex-wrap items-center justify-center gap-4">
      <a
        href="https://plugins.kanka.io"
        target="_blank"
        rel="noopener noreferrer"
        class="btn-round rounded-full"
      >
        {{ $t('pluginShowcase.browseAll', 'Browse 200+ themes & templates') }}
      </a>
      <NuxtLink v-if="showPremiumLink" :to="localePath('/premium')" class="btn rounded-full">
        {{ $t('pluginShowcase.seePremium', 'See Premium Campaign perks') }}
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  showPremiumLink?: boolean
}>(), {
  showPremiumLink: true,
})

const { t } = useI18n()
const localePath = useLocalePath()

const items = computed(() => [
  {
    key: 'dnd5e',
    tag: t('pluginShowcase.tagTemplate', 'Template'),
    icon: 'fa-solid fa-dice-d20',
    title: t('pluginShowcase.p1Title', 'D&D 5e Character & Statblock Templates'),
    body: t('pluginShowcase.p1Body', 'Ready-to-use character sheets, monster statblocks, and spell trackers powered by Kanka’s custom attributes.'),
    href: 'https://plugins.kanka.io',
  },
  {
    key: 'dark-fantasy',
    tag: t('pluginShowcase.tagTheme', 'Theme'),
    icon: 'fa-solid fa-moon',
    title: t('pluginShowcase.p2Title', 'Dark Fantasy & Gothic Themes'),
    body: t('pluginShowcase.p2Body', 'Restyle your entire campaign into a moody dark-mode worldbook in one click—zero CSS coding needed.'),
    href: 'https://plugins.kanka.io',
  },
  {
    key: 'parchment',
    tag: t('pluginShowcase.tagTheme', 'Theme'),
    icon: 'fa-solid fa-scroll',
    title: t('pluginShowcase.p3Title', 'Parchment & Classic Tome Themes'),
    body: t('pluginShowcase.p3Body', 'Give fantasy campaigns a rich, chronicle-inspired look that immerses players every time they open your world.'),
    href: 'https://plugins.kanka.io',
  },
  {
    key: 'scifi',
    tag: t('pluginShowcase.tagTheme', 'Theme'),
    icon: 'fa-solid fa-rocket',
    title: t('pluginShowcase.p4Title', 'Sci-Fi & Cyberpunk Themes'),
    body: t('pluginShowcase.p4Body', 'Sleek terminal layouts and futuristic styling built for space opera, cyberpunk, and modern TTRPG settings.'),
    href: 'https://plugins.kanka.io',
  },
  {
    key: 'pf2e',
    tag: t('pluginShowcase.tagTemplate', 'Template'),
    icon: 'fa-solid fa-shield-halved',
    title: t('pluginShowcase.p5Title', 'Pathfinder 2e & Settlement Packs'),
    body: t('pluginShowcase.p5Body', 'Standardized settlement stat blocks, faction reputation trackers, and subsystem templates you can reuse across campaigns.'),
    href: 'https://plugins.kanka.io',
  },
  {
    key: 'worldbuilding',
    tag: t('pluginShowcase.tagPack', 'Pack'),
    icon: 'fa-solid fa-book-open',
    title: t('pluginShowcase.p6Title', 'Worldbuilding & Story Bible Kits'),
    body: t('pluginShowcase.p6Body', 'Structured attribute packs for magic systems, pantheons, noble houses, and novel chapter outlines.'),
    href: 'https://plugins.kanka.io',
  },
])
</script>
