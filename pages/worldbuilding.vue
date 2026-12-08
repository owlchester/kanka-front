<template>
  <BaseHero
    :title="$t('worldbuilding.title')"
    :lead="$t('worldbuilding.lead')"
    :big="true"
    :video="true"
  >
    <div>
      <a :href="heroRegisterUrl" class="btn-round rounded-full" @click="trackRegisterClick('worldbuilding_hero')">
        {{ $t('worldbuilding.startFree') }}
      </a>
    </div>
  </BaseHero>

  <MarketingLanding slug="worldbuilding" />
</template>

<script setup lang="ts">
import { SOFTWARE_APP_SCHEMA } from '~/composables/useSeo'

definePageMeta({ layout: 'marketing' })

const heroRegisterUrl = useRegisterUrl('worldbuilding_hero')

useSeo({
  title: 'Kanka — Worldbuilding Tool for D&D & Tabletop RPGs',
  description: 'The worldbuilding tool where every character, location, and faction links together. Build consistent lore with @mentions. Free to start. Trusted by 425,000+ worldbuilders.',
  path: '/worldbuilding',
  schemas: [
    SOFTWARE_APP_SCHEMA,
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://kanka.io" },
        { "@type": "ListItem", "position": 2, "name": "Worldbuilding Tool", "item": "https://kanka.io/worldbuilding" },
      ]
    }
  ],
})
</script>
