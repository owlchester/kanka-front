<template>
  <BaseHero
    :title="$t('index.hero.title')"
    :lead="$t('index.hero.lead')"
    :trailing="$t('index.hero.trailing')"
    :big="true"
    :video="true"
  >
    <div class="flex flex-wrap items-center justify-center gap-4">
        <a :href="heroRegisterUrl" rel="nofollow" class="btn-round rounded-full" @click="trackRegisterClick('hero')">
            {{ $t('index.hero.cta') }}
        </a>
        <a
            href="https://app.kanka.io/w/thaelia"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 text-sm font-medium text-indigo-100 underline decoration-indigo-200/60 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
        >
            {{ $t('index.hero.exploreLive', 'Or explore a live world') }}
            <span aria-hidden="true">&rarr;</span>
        </a>
    </div>
  </BaseHero>

  <TrustPills />

  <Section id="pitch">
    <div class="mx-auto lg:max-w-4xl flex flex-col gap-4">
      <h2 class="text-purple">
          {{ $t('index.pitch.title') }}
      </h2>
      <p>
          {{ $t('index.pitch.body') }}
      </p>
    </div>

    <Preview
      url="images/screenshots/devices-preview-hd.png"
      :alt="$t('index.hero.dashboardAlt', 'Kanka tabletop rpg campaign management and worldbuilding dashboard')"
      :width="1600"
      :height="1000"
      asset
      preload
    />
  </Section>

  <Section id="features" tinted>
    <div class="flex flex-col items-center gap-4">
      <h2 class="text-purple">{{ $t('index.features.title') }}</h2>
      <ul class="grid grid-cols-2 gap-x-5 gap-y-2 text-left text-sm sm:flex sm:flex-wrap sm:justify-center sm:text-base">
        <li v-for="benefit in benefits" :key="benefit" class="flex items-baseline gap-2">
          <i class="fa-solid fa-check text-purple" aria-hidden="true" />
          {{ $t(benefit) }}
        </li>
      </ul>
    </div>

    <div class="mx-auto grid w-full max-w-6xl gap-5 text-left md:grid-cols-3">
      <NuxtLink
        v-for="path in paths"
        :key="path.key"
        :to="localePath(path.to)"
        class="interactive-card group overflow-hidden rounded-2xl border border-light/40 bg-white shadow-sm hover:border-purple/60 hover:shadow-md focus-visible:outline-blue"
      >
        <img
          :src="`/images/onboarding/${path.key}.svg`"
          alt="" width="400" height="180" loading="lazy"
          class="aspect-[5/2] w-full object-cover"
        />
        <div class="p-5 lg:p-6">
          <h3 class="mb-3 text-purple">
            {{ $t(`index.features.${path.key}.title`) }}<span class="action-arrow" aria-hidden="true">&rarr;</span>
          </h3>
          <p class="text-pretty">{{ $t(`index.features.${path.key}.body`) }}</p>
        </div>
      </NuxtLink>
    </div>

    <div class="flex flex-wrap items-center justify-center gap-4">
      <a :href="featuresRegisterUrl" rel="nofollow" class="btn-round rounded-full" @click="trackRegisterClick('index_features')">
        {{ $t('index.register.cta') }}
      </a>
      <NuxtLink :to="localePath('/features')" class="block-btn btn">{{ $t('index.features.learnMore') }}</NuxtLink>
    </div>
  </Section>

  <Section id="social-proof">
    <h2 class="text-purple">{{ $t('index.socialProof.title') }}</h2>
    <div class="mx-auto grid w-full max-w-6xl gap-5 text-left md:grid-cols-2">
      <figure
        v-for="author in authors"
        :key="author.key"
        class="flex flex-col justify-between gap-5 rounded-2xl border border-light/40 p-6 lg:p-8"
      >
        <blockquote class="text-pretty text-lg leading-relaxed">
          {{ $t(`index.testimonials.${author.key}.quote`) }}
        </blockquote>
        <figcaption class="flex items-center gap-3">
          <span class="grid size-11 shrink-0 place-items-center rounded-full text-lg" :class="author.color">
            <i class="fa-solid" :class="author.icon" aria-hidden="true" />
          </span>
          <div>
            <div class="font-bold">{{ author.name }}</div>
            <div class="text-sm text-dark/75">{{ $t(`index.testimonials.${author.key}.role`) }}</div>
          </div>
        </figcaption>
      </figure>
    </div>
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

  <Section id="trust" align="left">
    <div class="mx-auto grid w-full max-w-6xl overflow-hidden rounded-3xl border border-light/40 lg:grid-cols-5">
      <div class="flex flex-col justify-between gap-4 bg-gradient-to-b from-[#29377c] via-purple to-[#9781db] text-white lg:col-span-2">
        <div class="flex flex-col items-start gap-5 px-7 pt-9 sm:px-10 sm:pt-12">
          <h2>{{ $t('index.ownership.title') }}</h2>
          <p class="max-w-md text-pretty text-indigo-50">{{ $t('index.ownership.body') }}</p>
          <a href="https://github.com/owlchester/kanka" class="font-medium underline decoration-indigo-300 underline-offset-4 hover:decoration-white">
            {{ $t('index.ownership.source') }} <span aria-hidden="true">↗</span>
          </a>
        </div>
        <img src="/images/watchtower.svg" width="480" height="174" loading="lazy" alt="" class="w-full" />
      </div>

      <div class="divide-y divide-light/40 px-6 py-2 sm:px-10 sm:py-5 lg:col-span-3">
        <div v-for="item in safeguards" :key="item.key" class="grid grid-cols-[auto_1fr] items-center gap-x-3 gap-y-2 py-6 sm:items-start sm:gap-x-5">
          <span class="grid size-10 place-items-center rounded-xl bg-indigo-50 text-purple sm:row-span-2 sm:size-12 sm:text-xl">
            <i class="fa-solid" :class="item.icon" aria-hidden="true" />
          </span>
          <h3 class="text-xl">{{ $t(`index.ownership.${item.key}.title`) }}</h3>
          <div class="col-span-2 sm:col-span-1">
            <p class="text-pretty">{{ $t(`index.ownership.${item.key}.body`) }}</p>
            <NuxtLink v-if="item.key === 'backups'" :to="localePath('/security')" class="mt-2 inline-block font-medium text-purple hover:underline">
              {{ $t('index.ownership.security') }} <span aria-hidden="true">&rarr;</span>
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </Section>

  <Section id="pricing" tinted>
    <h2 class="text-purple">{{ $t('index.pricing.title') }}</h2>
    <PricingControls
      v-model:yearly="yearly"
      :currency="country"
      @update:currency="setCurrency"
    />
    <PricingOverview :currency="country" :period="yearly" source="index_pricing" />
  </Section>



  <Section id="featured">
    <div class="flex flex-col gap-4">
      <h2 class="text-purple">{{ $t('index.featured.title') }}</h2>
      <p class="lg:max-w-xl lg:mx-auto">{{ $t('index.featured.lead') }}</p>
    </div>

    <div class="overflow-x-auto">
      <div class=" flex gap-3 min-w-fit mb-5 justify-center ">
        <Campaign
            :featured="true"
            img="https://th.kanka.io/8V_LwSCh8fjeqCawHQqRWVRp7zA=/320x240/smart/src/w/70580/KpeGHOktCLM6Qfynz4XYHRoWRDMr3HcZUFngS0Ur.png"
            link="https://app.kanka.io/w/legends-of-iozaria"
            title="The Legends of Iozaria ">
        </Campaign>

        <Campaign
            :featured="true"
            img="https://th.kanka.io/sFlozVs6vpwta_uPzoKhJeUPIlw=/320x240/smart/src/w/163775/f2bAO5NJAKbX39sTwmZ8.webp"
            link="https://app.kanka.io/w/163775"
            title="Wrath of the Divine">
        </Campaign>

        <Campaign
            :featured="true"
            img="https://th.kanka.io/Ked_BDQMH_z_tsIWBnA7WNONPcM=/320x240/smart/src/w/1/AmBUcBaAcPmJb7HTFnNvWQENwTCsHDJS8j4HTEda.jpg"
            link="https://app.kanka.io/w/thaelia"
            title="Thaelia">
        </Campaign>

        <Campaign
            :featured="true"
            img="https://th.kanka.io/yK76V1wowmR5ayBs32IwDMjaWPk=/320x240/smart/src/w/32644/ljcjxCseu2IaI0nsxqYn.png"
            link="https://app.kanka.io/w/32644"
            title="Eredonia">
        </Campaign>
      </div>
    </div>

    <div class="text-center">
      <NuxtLink :to="localePath('/worlds')" class="block-btn btn">{{ $t('index.featured.cta') }}</NuxtLink>
    </div>
  </Section>



  <Section id="explore">
    <div class="flex flex-col gap-3">
      <h2 class="text-purple">{{ $t('index.explore.title', 'Built for every worldbuilder and game master') }}</h2>
      <p class="lg:max-w-2xl lg:mx-auto">{{ $t('index.explore.lead', 'Explore how Kanka fits your table, read our worldbuilding guides, or compare Kanka with other tools.') }}</p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto w-full text-left">
      <div class="rounded-xl border border-light/40 bg-purple/5 p-6 flex flex-col gap-3">
        <h3 class="text-purple font-bold !text-xl !leading-snug">{{ $t('index.explore.useCasesTitle', 'Use Cases') }}</h3>
        <div class="flex flex-col gap-2 text-sm">
          <NuxtLink :to="localePath('/use-cases/game-masters')" class="link">{{ $t('footer.platform.forGameMasters') }}</NuxtLink>
          <NuxtLink :to="localePath('/use-cases/worldbuilders')" class="link">{{ $t('footer.platform.forWorldbuilders') }}</NuxtLink>
          <NuxtLink :to="localePath('/use-cases/writers')" class="link">{{ $t('footer.platform.forWriters') }}</NuxtLink>
          <NuxtLink :to="localePath('/use-cases/players')" class="link">{{ $t('footer.platform.forPlayers') }}</NuxtLink>
        </div>
      </div>

      <div class="rounded-xl border border-light/40 bg-purple/5 p-6 flex flex-col gap-3">
        <h3 class="text-purple font-bold !text-xl !leading-snug">{{ $t('footer.resources.guidesTitle') }}</h3>
        <div class="flex flex-col gap-2 text-sm">
          <NuxtLink :to="localePath('/worldbuilding-guides/start-creating-your-world')" class="link">{{ $t('footer.resources.guideStart') }}</NuxtLink>
          <NuxtLink :to="localePath('/worldbuilding-guides/how-much-worldbuilding-do-you-really-need')" class="link">{{ $t('footer.resources.guideHowMuch') }}</NuxtLink>
          <NuxtLink :to="localePath('/free-worldbuilding-websites')" class="link">{{ $t('footer.resources.freeWorldbuilding', 'Free worldbuilding websites') }}</NuxtLink>
          <NuxtLink :to="localePath('/learn')" class="link">{{ $t('footer.resources.learn') }}</NuxtLink>
          <NuxtLink :to="localePath('/learn/characters')" class="link">{{ $t('index.explore.learnCharacters', 'Characters & NPCs guide') }}</NuxtLink>
        </div>
      </div>

      <div class="rounded-xl border border-light/40 bg-purple/5 p-6 flex flex-col gap-3">
        <h3 class="text-purple font-bold !text-xl !leading-snug">{{ $t('comparisonCommon.moreComparisons', 'More comparisons') }}</h3>
        <div class="flex flex-col gap-2 text-sm">
          <NuxtLink :to="localePath('/kanka-vs-worldanvil')" class="link">{{ $t('comparisonCommon.vsWorldAnvil', 'Kanka vs World Anvil') }}</NuxtLink>
          <NuxtLink :to="localePath('/kanka-vs-legendkeeper')" class="link">{{ $t('comparisonCommon.vsLegendKeeper', 'Kanka vs LegendKeeper') }}</NuxtLink>
          <NuxtLink :to="localePath('/kanka-vs-obsidian')" class="link">{{ $t('comparisonCommon.vsObsidian', 'Kanka vs Obsidian') }}</NuxtLink>
          <NuxtLink :to="localePath('/kanka-vs-notion')" class="link">{{ $t('comparisonCommon.vsNotion', 'Kanka vs Notion') }}</NuxtLink>
          <NuxtLink :to="localePath('/kanka-foundry-vtt-roll20')" class="link">{{ $t('comparisonCommon.vttCompanion', 'Kanka + Foundry VTT & Roll20') }}</NuxtLink>
          <NuxtLink :to="localePath('/mcp')" class="link">{{ $t('nav.mcp', 'MCP Server') }}</NuxtLink>
        </div>
      </div>
    </div>
    <p>
      <a :href="bottomRegisterUrl" rel="nofollow" class="btn-round rounded-full" @click="trackRegisterClick('index_bottom')">
         {{ $t('index.register.cta') }}
      </a>
    </p>
  </Section>

  <Section id="faq" tinted align="left">
    <div class="mx-auto grid w-full max-w-6xl items-start gap-6 lg:grid-cols-3 lg:gap-12">
      <div class="flex flex-col items-start gap-3 lg:pt-5">
        <h2 class="text-purple">{{ $t('index.faq.heading') }}</h2>
        <NuxtLink :to="localePath('/kb')" class="font-medium text-purple hover:underline">
          {{ $t('index.faq.more') }} <span aria-hidden="true">&rarr;</span>
        </NuxtLink>
      </div>
      <div class="divide-y divide-light/40 rounded-2xl border border-light/40 bg-white px-5 sm:px-7 lg:col-span-2">
        <FaqQA v-for="item in faq?.items" :key="item.id" :id="item.id" :q="item.q" class="py-5">
          <span>{{ item.a }}</span>
        </FaqQA>
      </div>
    </div>
  </Section>

  <RegistrationBanner id="register" source="index_faq" />

</template>
<script setup lang="ts">
import { SOFTWARE_APP_SCHEMA } from '~/composables/useSeo'

const benefits = ['pricing.overview.campaigns', 'pricing.overview.entries', 'index.features.noLimit', 'index.features.noCard']
const paths = [
  { key: 'worldbuilding', to: '/use-cases/worldbuilders' },
  { key: 'story', to: '/use-cases/writers' },
  { key: 'campaign', to: '/use-cases/game-masters' },
]
const authors = [
  { key: 't1', name: 'Phil', icon: 'fa-dragon', color: 'bg-indigo-100 text-purple' },
  { key: 't2', name: 'Tak', icon: 'fa-compass', color: 'bg-teal-100 text-teal-800' },
  { key: 't3', name: 'Gaelyn', icon: 'fa-dice-d20', color: 'bg-rose-100 text-rose-800' },
  { key: 't4', name: 'Golden Spider', icon: 'fa-spider', color: 'bg-amber-100 text-amber-800' },
]
const safeguards = [
  { key: 'privacy', icon: 'fa-lock' },
  { key: 'export', icon: 'fa-file-zipper' },
  { key: 'backups', icon: 'fa-database' },
]

const { homeFaqCollection } = useLocaleData()
const { locale } = useI18n()
const { data: faq } = await useAsyncData(`home-faq-${locale.value}`, () =>
    queryCollection(homeFaqCollection()).first()
)

const { country, setCurrency } = asyncCurrency()
const yearly = ref(true)
const stripHtml = (html: string) => html.replace(/<[^>]*>/g, '')

const localePath = useLocalePath()
const heroRegisterUrl = useRegisterUrl('hero')
const featuresRegisterUrl = useRegisterUrl('index_features')
const bottomRegisterUrl = useRegisterUrl('index_bottom')

useSeo({
  title: 'Kanka — Worldbuilding & RPG Campaign Manager',
  description: 'Organize your RPG campaigns, characters, maps, and timelines in one worldbuilding tool. Trusted by 425,000+ game masters, writers, and worldbuilders.',
  path: '/',
  schemas: [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": "https://kanka.io/#website",
      "name": "Kanka",
      "url": "https://kanka.io",
    },
    SOFTWARE_APP_SCHEMA,
    {
      "@context": "https://schema.org",
      "@type": "VideoObject",
      "name": "Kanka — Worldbuilding & RPG Campaign Manager",
      "description": "An overview of Kanka's worldbuilding and RPG campaign management features.",
      "thumbnailUrl": "https://img.youtube.com/vi/hoXHTKjobek/maxresdefault.jpg",
      "embedUrl": "https://www.youtube-nocookie.com/embed/hoXHTKjobek",
      "duration": "PT45S",
      "uploadDate": "2023-08-04T10:00:01-07:00",
      "publisher": { "@type": "Organization", "name": "Kanka", "url": "https://kanka.io" }
    },
    ...(faq.value?.items?.length ? [{
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": faq.value.items.map(item => ({
        "@type": "Question",
        "name": item.q,
        "acceptedAnswer": { "@type": "Answer", "text": stripHtml(item.a) },
      })),
    }] : []),
  ],
})

// Extra preconnect hint for the embedded YouTube video
useHead({
  link: [{ rel: 'preconnect', href: 'https://www.youtube-nocookie.com' }],
})

</script>

<style scoped>
#faq :deep(.qa > button svg) {
  @apply size-6 mr-1;
}
</style>
