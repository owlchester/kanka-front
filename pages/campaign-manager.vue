<template>
  <BaseHero
    :title="$t('campaignManager.title')"
    :lead="$t('campaignManager.lead')"
    :big="true"
    :video="true"
  >
    <div>
      <a :href="heroRegisterUrl" class="btn-round rounded-full" @click="trackRegisterClick('campaign_manager_hero')">
        {{ $t('campaignManager.startFree') }}
      </a>
    </div>
  </BaseHero>

  <MarketingLanding slug="campaign_manager" />
</template>

<script setup lang="ts">
import { SOFTWARE_APP_SCHEMA } from '~/composables/useSeo'

definePageMeta({ layout: 'marketing' })

const heroRegisterUrl = useRegisterUrl('campaign_manager_hero')

useSeo({
  title: 'Kanka — D&D Campaign Manager for Game Masters',
  description: 'The D&D and TTRPG campaign manager that keeps every NPC, quest, and plot thread linked and findable mid-session. Free to start. Trusted by 425,000+ GMs.',
  path: '/campaign-manager',
  schemas: [
    SOFTWARE_APP_SCHEMA,
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://kanka.io" },
        { "@type": "ListItem", "position": 2, "name": "D&D Campaign Manager", "item": "https://kanka.io/campaign-manager" },
      ]
    }
  ],
})
</script>
