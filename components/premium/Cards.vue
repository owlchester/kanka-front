<script setup lang="ts">
const previews = [
  { key: 'entries', image: 'ratyn-overview', width: 1080, height: 1006 },
  { key: 'maps', image: 'maps', width: 1341, height: 840 },
  { key: 'relations', image: 'ratyn-web', width: 3360, height: 1876 },
]

const groups = [
  [
    { key: 'members', icon: 'fa-users' },
    { key: 'gallery', icon: 'fa-images' },
    { key: 'history', icon: 'fa-clock-rotate-left' },
  ],
  [
    { key: 'themes', icon: 'fa-palette' },
    { key: 'defaults', icon: 'fa-image' },
    { key: 'achievements', icon: 'fa-trophy' },
  ],
]
</script>

<template>
  <div class="mx-auto flex w-full max-w-6xl flex-col gap-8">
    <div class="mx-auto flex max-w-3xl flex-col gap-3 text-balance">
      <h2 class="text-purple">{{ $t('premiumPage.perks.title') }}</h2>
      <p>{{ $t('premiumPage.perks.lead') }}</p>
    </div>

    <div class="grid gap-6 text-left md:grid-cols-3">
      <article
        v-for="perk in previews"
        :key="perk.key"
        class="overflow-hidden rounded-xl border border-light/40 bg-white"
      >
        <Preview
          asset
          :url="`images/screenshots/${perk.image}.png`"
          :width="perk.width"
          :height="perk.height"
          :alt="$t(`premiumPage.perks.${perk.key}.alt`)"
          thumbnail
          :class="perk.key"
        />
        <div class="flex flex-col gap-2 p-5 lg:p-6">
          <h3>{{ $t(`premiumPage.perks.${perk.key}.title`) }}</h3>
          <i18n-t v-if="perk.key === 'maps'" keypath="premiumPage.perks.maps.body" scope="global" tag="p" class="text-sm text-dark/80">
            <template #fontAwesome>
              <a href="https://fontawesome.com/search" target="_blank" rel="noopener noreferrer" class="link whitespace-nowrap underline underline-offset-2">Font Awesome</a>
            </template>
            <template #rpgAwesome>
              <a href="https://nagoshiashumari.github.io/Rpg-Awesome/" target="_blank" rel="noopener noreferrer" class="link whitespace-nowrap underline underline-offset-2">RPG Awesome</a>
            </template>
          </i18n-t>
          <p v-else class="text-sm text-dark/80">{{ $t(`premiumPage.perks.${perk.key}.body`) }}</p>
        </div>
      </article>
    </div>

    <div class="grid text-left lg:grid-cols-2 lg:gap-10">
      <div v-for="group in groups" :key="group[0].key">
        <details v-for="perk in group" :key="perk.key" class="group border-b border-light/40">
          <summary class="flex cursor-pointer list-none items-center gap-3 py-4 font-semibold hover:text-purple">
            <i class="fa-solid w-5 shrink-0 text-center text-purple" :class="perk.icon" aria-hidden="true" />
            {{ $t(`premiumPage.perks.${perk.key}.title`) }}
            <i class="fa-solid fa-plus ml-auto text-sm text-purple motion-safe:transition-transform group-open:rotate-45" aria-hidden="true" />
          </summary>
          <i18n-t v-if="perk.key === 'themes'" keypath="premiumPage.perks.themes.body" scope="global" tag="p" class="pb-4 pl-8 pr-5 text-dark/80">
            <template #library>
              <a href="https://plugins.kanka.io" class="link underline underline-offset-2">{{ $t('pricing.premiumFeaturesTable.pluginsLabel') }}</a>
            </template>
          </i18n-t>
          <p v-else class="pb-4 pl-8 pr-5 text-dark/80">{{ $t(`premiumPage.perks.${perk.key}.body`) }}</p>
        </details>
      </div>
    </div>

    <a href="#comparison" class="link inline-flex items-center gap-2 self-center">
      {{ $t('premiumPage.perks.compare') }}
      <i class="fa-solid fa-arrow-down text-sm" aria-hidden="true" />
    </a>
  </div>
</template>

<style scoped>
summary::-webkit-details-marker {
  display: none;
}

.entries :deep(picture img) {
  object-position: 50% 10%;
}
.relations :deep(picture img) {
  object-position: bottom;
  transform: scale(1.55);
  transform-origin: 76% bottom;
}
</style>
