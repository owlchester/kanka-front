<template>
  <TrustPills />

  <Section id="pitch">
    <div class="mx-auto lg:max-w-4xl flex flex-col gap-4">
      <h2 class="text-purple">
        {{ tailored.pitchTitle }}
      </h2>
      <p>
        {{ tailored.pitchBody }}
      </p>
    </div>

    <Preview
      :url="tailored.previewUrl"
      :alt="tailored.previewAlt"
      :width="tailored.previewWidth"
      :height="tailored.previewHeight"
      asset
      preload
    />
  </Section>

  <Section id="features" tinted>
    <div class="grid gap-8 md:grid-cols-2 lg:grid-cols-4 text-dark mb-4">
      <Feature
        v-for="(item, idx) in tailored.features"
        :key="idx"
        :icon="item.icon"
        :title="item.title"
        :lead="item.lead"
      />
    </div>
    <div class="text-center flex flex-wrap justify-center gap-4">
      <a
        :href="midRegisterUrl"
        rel="nofollow"
        class="btn-round rounded-full"
        @click="trackRegisterClick(`${slug}_mid`)"
      >
        {{ $t('index.register.cta') }}
      </a>
      <NuxtLink :to="localePath('/features')" class="block-btn btn">{{ $t('index.features.learnMore') }}</NuxtLink>
    </div>
  </Section>

  <Section id="social-proof">
    <h2 class="text-purple">{{ $t('index.socialProof.title') }}</h2>
    <p>{{ $t('index.socialProof.lead') }}</p>
    <div class="overflow-auto">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-12">
        <Testimonial
          user="Phil"
          :title="$t('index.testimonials.t1.role', 'Owlbear subscriber')">
          {{ $t('index.testimonials.t1.quote') }}
        </Testimonial>
        <Testimonial
          user="Tak"
          :title="$t('index.testimonials.t2.role', 'Worldbuilder & GM')">
          {{ $t('index.testimonials.t2.quote') }}
        </Testimonial>
        <Testimonial
          user="Gaelyn"
          :title="$t('index.testimonials.t3.role', '30+ year GM & subscriber')">
          {{ $t('index.testimonials.t3.quote') }}
        </Testimonial>
        <Testimonial
          user="Golden Spider"
          :title="$t('index.testimonials.t4.role', 'Worldbuilder & subscriber')">
          {{ $t('index.testimonials.t4.quote') }}
        </Testimonial>
      </div>
    </div>
  </Section>

  <Section id="trust" tinted>
    <h2 class="text-purple">{{ $t('index.trust.title') }}</h2>
    <div class="grid gap-8 md:grid-cols-2 lg:grid-cols-4 text-dark mb-4">
      <Feature
        icon="fa-regular fa-download"
        :title="$t('index.trust.f1Title')"
        :lead="$t('index.trust.f1Lead')"
      />
      <Feature
        icon="fa-regular fa-shield"
        :title="$t('index.trust.f2Title')"
        :lead="$t('index.trust.f2Lead')"
      />
      <Feature
        icon="fa-regular fa-magnifying-glass"
        :title="$t('index.trust.f3Title')"
        :lead="$t('index.trust.f3Lead')"
      />
      <Feature
        icon="fa-regular fa-balance-scale"
        :title="$t('index.trust.f4Title')"
        :lead="$t('index.trust.f4Lead')"
      />
    </div>
  </Section>

  <Section id="pricing">
    <h2 class="text-purple">{{ $t('index.pricing.title') }}</h2>
    <PricingControls
      v-model:yearly="yearly"
      :currency="country"
      @update:currency="setCurrency"
    />
    <PricingOverview :currency="country" :period="yearly" :source="`${slug}_pricing`" />
  </Section>

  <Section id="team" tinted>
    <h2 class="text-purple">{{ $t('index.team.title') }}</h2>
    <div class="flex items-center gap-12 justify-center">
      <LazyNuxtImg src="/images/members/jay.png" width="160" height="160" sizes="160px" densities="1 2" format="webp" class="rounded-full w-40 h-40 object-cover" alt="Jay" />
      <LazyNuxtImg src="/images/members/jon.png" width="160" height="160" sizes="160px" densities="1 2" format="webp" class="rounded-full w-40 h-40 object-cover" alt="Jon" />
    </div>
    <p class="max-w-3xl mx-auto">{{ $t('index.team.body') }}</p>
    <div class="text-center">
      <NuxtLink :to="localePath('/about')" class="block-btn btn">{{ $t('index.team.cta') }}</NuxtLink>
    </div>
  </Section>

  <Section id="featured">
    <div class="flex flex-col gap-4">
      <h2 class="text-purple">{{ $t('index.featured.title') }}</h2>
      <p class="lg:max-w-xl lg:mx-auto">{{ $t('index.featured.lead') }}</p>
    </div>
    <div class="overflow-x-auto">
      <div class="flex gap-3 min-w-fit mb-5 justify-center">
        <Campaign
          :featured="true"
          img="https://th.kanka.io/8V_LwSCh8fjeqCawHQqRWVRp7zA=/320x240/smart/src/w/70580/KpeGHOktCLM6Qfynz4XYHRoWRDMr3HcZUFngS0Ur.png"
          link="https://app.kanka.io/w/legends-of-iozaria"
          title="The Legends of Iozaria"
        />
        <Campaign
          :featured="true"
          img="https://th.kanka.io/sFlozVs6vpwta_uPzoKhJeUPIlw=/320x240/smart/src/w/163775/f2bAO5NJAKbX39sTwmZ8.webp"
          link="https://app.kanka.io/w/163775"
          title="Wrath of the Divine"
        />
        <Campaign
          :featured="true"
          img="https://th.kanka.io/Ked_BDQMH_z_tsIWBnA7WNONPcM=/320x240/smart/src/w/1/AmBUcBaAcPmJb7HTFnNvWQENwTCsHDJS8j4HTEda.jpg"
          link="https://app.kanka.io/w/thaelia"
          title="Thaelia"
        />
        <Campaign
          :featured="true"
          img="https://th.kanka.io/yK76V1wowmR5ayBs32IwDMjaWPk=/320x240/smart/src/w/32644/ljcjxCseu2IaI0nsxqYn.png"
          link="https://app.kanka.io/w/32644"
          title="Eredonia"
        />
      </div>
    </div>
    <div class="flex flex-wrap items-center justify-center gap-4">
      <NuxtLink :to="localePath('/campaigns')" class="block-btn btn">{{ $t('index.featured.cta') }}</NuxtLink>
      <a :href="bottomRegisterUrl" rel="nofollow" class="btn-round rounded-full" @click="trackRegisterClick(`${slug}_bottom`)">
        {{ $t('index.register.cta') }}
      </a>
    </div>
  </Section>

  <Section id="faq" tinted>
    <h2 class="text-purple">{{ $t('index.faq.title') }}</h2>
    <PricingFaq :faqs="faq?.items ?? []" />
  </Section>

  <RegistrationBanner id="register">
    <h2>{{ $t('index.register.title') }}</h2>
    <a :href="faqRegisterUrl" rel="nofollow" class="btn-round rounded-full" @click="trackRegisterClick(`${slug}_faq`)">
      {{ $t('index.register.cta') }}
    </a>
  </RegistrationBanner>
</template>

<script setup lang="ts">
const props = defineProps<{ slug: string }>()

const { homeFaqCollection } = useLocaleData()
const { locale, t } = useI18n()
const localePath = useLocalePath()
const { data: faq } = await useAsyncData(`${props.slug}-faq-${locale.value}`, () =>
  queryCollection(homeFaqCollection()).first()
)

const midRegisterUrl = useRegisterUrl(`${props.slug}_mid`)
const bottomRegisterUrl = useRegisterUrl(`${props.slug}_bottom`)
const faqRegisterUrl = useRegisterUrl(`${props.slug}_faq`)
const { country, setCurrency } = asyncCurrency()
const yearly = ref(true)

const tailored = computed(() => {
  if (props.slug === 'campaign_manager') {
    return {
      pitchTitle: t('marketing.campaignManager.pitchTitle', 'Prep faster and run live sessions without hunting through docs'),
      pitchBody: t('marketing.campaignManager.pitchBody', 'Keep NPCs, quests, session journals, and private GM secrets connected in one clean dashboard. Reveal lore to players as they discover it—and find any plot thread in seconds mid-session.'),
      previewUrl: 'images/screenshots/thaelia-dashboard.png',
      previewAlt: t('marketing.campaignManager.previewAlt', 'Kanka campaign manager dashboard organizing NPCs, quests, and session prep'),
      previewWidth: 2820,
      previewHeight: 1674,
      features: [
        {
          icon: 'fa-regular fa-eye-slash',
          title: t('marketing.campaignManager.f1Title', 'Spoiler-free GM secrets'),
          lead: t('marketing.campaignManager.f1Lead', 'Private by default on the free plan. Hide individual notes, relations, or map pins and preview as any player.'),
        },
        {
          icon: 'fa-regular fa-scroll',
          title: t('marketing.campaignManager.f2Title', 'Quests & session recaps'),
          lead: t('marketing.campaignManager.f2Lead', "Track active quests, party loot, and session journals—with {'@'}mentions linking every NPC and location automatically."),
        },
        {
          icon: 'fa-regular fa-users',
          title: t('marketing.campaignManager.f3Title', 'Unlimited free players'),
          lead: t('marketing.campaignManager.f3Lead', 'Invite your whole table for free with role-based permissions so players can read lore between sessions.'),
        },
        {
          icon: 'fa-regular fa-plug',
          title: t('marketing.campaignManager.f4Title', 'Pairs with Foundry & Roll20'),
          lead: t('marketing.campaignManager.f4Lead', 'Sync entries into Foundry VTT via Kanka-Foundry or run Kanka alongside Roll20 as your 24/7 campaign portal.'),
        },
      ],
    }
  }

  if (props.slug === 'ttrpg_tools') {
    return {
      pitchTitle: t('marketing.ttrpgTools.pitchTitle', 'One purpose-built TTRPG toolkit—ready out of the box'),
      pitchBody: t('marketing.ttrpgTools.pitchBody', 'Stop duct-taping note apps and fragile plugins together. Kanka gives you interactive maps, custom fantasy calendars, era timelines, inventories, abilities, and free CSV/Markdown import in one unified workspace.'),
      previewUrl: 'images/screenshots/maps.png',
      previewAlt: t('marketing.ttrpgTools.previewAlt', 'Kanka interactive TTRPG map with custom pins and layers'),
      previewWidth: 1341,
      previewHeight: 840,
      features: [
        {
          icon: 'fa-regular fa-map',
          title: t('marketing.ttrpgTools.f1Title', 'Interactive multi-layer maps'),
          lead: t('marketing.ttrpgTools.f1Lead', 'Upload world or dungeon maps, draw territories, and drop permission-controlled pins linked straight to your lore.'),
        },
        {
          icon: 'fa-regular fa-calendar',
          title: t('marketing.ttrpgTools.f2Title', 'Custom fantasy calendars'),
          lead: t('marketing.ttrpgTools.f2Lead', 'Design custom months, moons, seasons, and weather—and advance your campaign day with one click.'),
        },
        {
          icon: 'fa-regular fa-file-import',
          title: t('marketing.ttrpgTools.f3Title', 'Free CSV & Markdown import'),
          lead: t('marketing.ttrpgTools.f3Lead', 'Bring existing notes from Obsidian, Notion, or spreadsheets straight into Kanka for free—and export anytime.'),
        },
        {
          icon: 'fa-regular fa-code',
          title: t('marketing.ttrpgTools.f4Title', 'System-agnostic + API & MCP'),
          lead: t('marketing.ttrpgTools.f4Lead', 'Works for D&D 5e, Pathfinder 2e, Daggerheart, and homebrew—with custom properties, REST API, and MCP server.'),
        },
      ],
    }
  }

  return {
    pitchTitle: t('marketing.worldbuilding.pitchTitle', 'Connect every character, kingdom, and era into one living web'),
    pitchBody: t('marketing.worldbuilding.pitchBody', "Build fictional worlds that stay consistent from chapter one to year five. Link characters, families, factions, maps, and timelines with {'@'}mentions—private by default and free forever."),
    previewUrl: 'images/screenshots/devices-preview-hd.png',
    previewAlt: t('index.hero.dashboardAlt', 'Kanka tabletop rpg campaign management and worldbuilding dashboard'),
    previewWidth: 1600,
    previewHeight: 1000,
    features: [
      {
        icon: 'fa-regular fa-diagram-project',
        title: t('marketing.worldbuilding.f1Title', '20+ structured categories'),
        lead: t('marketing.worldbuilding.f1Lead', "Characters, locations, organizations, families, timelines, calendars, maps, and custom categories linked with {'@'}mentions."),
      },
      {
        icon: 'fa-regular fa-clock',
        title: t('marketing.worldbuilding.f2Title', 'Timelines & fantasy calendars'),
        lead: t('marketing.worldbuilding.f2Lead', 'Map out historical eras, lunar cycles, and seasonal events linked straight to the people who lived them.'),
      },
      {
        icon: 'fa-regular fa-sack',
        title: t('marketing.worldbuilding.f3Title', 'Unlimited & private for free'),
        lead: t('marketing.worldbuilding.f3Lead', 'Unlimited worlds, unlimited entries, and private worlds by default—no paywalls on core worldbuilding tools.'),
      },
      {
        icon: 'fa-regular fa-download',
        title: t('marketing.worldbuilding.f4Title', 'Zero lock-in, export anytime'),
        lead: t('marketing.worldbuilding.f4Lead', 'Import Markdown/CSV free and export your entire world anytime. Source-available and subscriber-funded since 2017.'),
      },
    ],
  }
})
</script>
