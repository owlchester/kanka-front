<template>
  <BaseHero
    :title="$t('index.hero.title')"
    :lead="$t('index.hero.lead')"
    :trailing="$t('index.hero.trailing')"
    :big="true"
    :video="true"
  >
    <div>
        <a :href="heroRegisterUrl" rel="nofollow" class="btn-round rounded-full" @click="trackRegisterClick('hero')">
            {{ $t('index.hero.cta') }}
        </a>
    </div>
  </BaseHero>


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

  <Section id="features">
    <div class="grid gap-8 md:grid-cols-2 lg:grid-cols-4 text-dark mb-4">
      <Feature
        icon="fa-regular fa-sack"
        :title="$t('index.features.f1Title')"
        :lead="$t('index.features.f1Lead')"
        />
      <Feature
        icon="fa-regular fa-users"
        :title="$t('index.features.f2Title')"
        :lead="$t('index.features.f2Lead')"
        />
      <Feature
        icon="fa-regular fa-palette"
        :title="$t('index.features.f3Title')"
        :lead="$t('index.features.f3Lead')"
        />
      <Feature
        icon="fa-regular fa-clipboard"
        :title="$t('index.features.f4Title')"
        :lead="$t('index.features.f4Lead')"
        />
    </div>

    <div class="text-center">
      <NuxtLink :to="localePath('/features')" class="block-btn btn">{{ $t('index.features.learnMore') }}</NuxtLink>
    </div>
  </Section>

  <Section id="social-proof">
      <h2 class="text-purple">
          {{ $t('index.socialProof.title') }}
      </h2>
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

  <Section id="team">
      <h2 class="text-purple">{{ $t('index.team.title') }}</h2>

      <div class="flex items-center gap-12 justify-center">
          <LazyNuxtImg src="/images/members/jay.png" class="rounded-full w-40 h-40" alt="Jay" />
          <LazyNuxtImg src="/images/members/jon.png" class="rounded-full w-40 h-40" alt="Jon" />
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-5xl mx-auto w-full">
        <div class="rounded-xl border border-light/40 bg-purple/5 p-5 text-center flex flex-col justify-center gap-1.5">
          <div class="font-bold text-purple text-[1.25rem] leading-snug">{{ $t('index.team.stat1Value', 'Since 2017') }}</div>
          <div class="text-sm text-dark">{{ $t('index.team.stat1Label', 'Independent & here to stay') }}</div>
        </div>
        <div class="rounded-xl border border-light/40 bg-purple/5 p-5 text-center flex flex-col justify-center gap-1.5">
          <div class="font-bold text-purple text-[1.25rem] leading-snug">{{ $t('index.team.stat2Value', 'No VC') }}</div>
          <div class="text-sm text-dark">{{ $t('index.team.stat2Label', '100% subscriber-funded') }}</div>
        </div>
        <div class="rounded-xl border border-light/40 bg-purple/5 p-5 text-center flex flex-col justify-center gap-1.5">
          <div class="font-bold text-purple text-[1.25rem] leading-snug">{{ $t('index.team.stat3Value', '425,000+') }}</div>
          <div class="text-sm text-dark">{{ $t('index.team.stat3Label', 'Creators & 9M+ entries') }}</div>
        </div>
        <div class="rounded-xl border border-light/40 bg-purple/5 p-5 text-center flex flex-col justify-center gap-1.5">
          <div class="font-bold text-purple text-[1.25rem] leading-snug">{{ $t('index.team.stat4Value', 'Source available') }}</div>
          <div class="text-sm text-dark">{{ $t('index.team.stat4Label', 'Public code, export anytime') }}</div>
        </div>
      </div>

      <p class="max-w-3xl mx-auto">{{ $t('index.team.body') }}</p>

      <div class="text-center">
        <NuxtLink :to="localePath('/about')" class="block-btn btn">{{ $t('index.team.cta') }}</NuxtLink>
      </div>
  </Section>

  <Section id="trust">

    <h2 class="text-purple">
        {{ $t('index.trust.title') }}
    </h2>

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
      <NuxtLink :to="localePath('/campaigns')" class="block-btn btn">{{ $t('index.featured.cta') }}</NuxtLink>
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
        </div>
      </div>
    </div>
  </Section>

  <Section id="register">
    <h2 class="text-purple">{{ $t('index.register.title') }}</h2>
    <p>
      <a :href="bottomRegisterUrl" rel="nofollow" class="btn-round rounded-full" @click="trackRegisterClick('index_bottom')">
         {{ $t('index.register.cta') }}
      </a>
    </p>
  </Section>

  <Section id="faq">
    <h2 class="text-purple">{{ $t('index.faq.title') }}</h2>
    <PricingFaq :faqs="faq?.items ?? []" />
    <p>
        <a :href="faqRegisterUrl" rel="nofollow" class="btn-round rounded-full" @click="trackRegisterClick('index_faq')">
           {{ $t('index.register.cta') }}
        </a></p>
  </Section>

</template>
<script setup lang="ts">
import { SOFTWARE_APP_SCHEMA } from '~/composables/useSeo'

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
const bottomRegisterUrl = useRegisterUrl('index_bottom')
const faqRegisterUrl = useRegisterUrl('index_faq')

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
