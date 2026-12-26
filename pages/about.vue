<template>
  <BaseHero
    :title="$t('about.title')"
    :lead="$t('about.lead')"
  />

  <Section id="team">
    <div class="mx-auto flex max-w-3xl flex-col gap-3 text-balance">
      <h2 class="text-purple">{{ $t('about.teamTitle') }}</h2>
    </div>

    <div class="mx-auto grid w-full max-w-6xl grid-cols-1 items-start gap-6 lg:grid-cols-2">
      <AboutMember
        v-for="member in coreTeam"
        :key="member.name"
        :member="member.name"
        :img="member.image"
        :role="member.role"
        :experience="member.experience"
        :bio="member.bio"
      />
    </div>

    <div v-if="companions.length" class="mx-auto flex w-full max-w-6xl flex-col gap-4">
      <AboutMember
        v-for="member in companions"
        :key="member.name"
        :member="member.name"
        :img="member.image"
        :role="member.role"
        :experience="member.experience"
        compact
      />
    </div>
  </Section>

  <Section id="community" tinted>
    <div class="mx-auto flex max-w-3xl flex-col gap-3 text-balance">
      <h2 class="text-purple">{{ $t('about.communityTitle') }}</h2>
      <p class="text-pretty text-dark/85">{{ $t('about.communityBody') }}</p>
    </div>

    <div class="mx-auto grid w-full max-w-6xl grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
      <AboutStat icon="fa-users" :amount="$t('about.amounts.users', '425,000+')" :text="$t('about.stats.users')" />
      <AboutStat icon="fa-earth-americas" amount="90+" :text="$t('about.stats.countries')" />
      <AboutStat icon="fa-book-open" :amount="$t('about.amounts.entries', '9 million +')" :text="$t('about.stats.entries')" />
      <AboutStat icon="fa-compass" :amount="$t('about.amounts.missedPlotHooks', '150,000+')" :text="$t('about.stats.missedPlotHooks')" playful />
      <AboutStat icon="fa-map" :amount="$t('about.amounts.campaigns', '350,000+')" :text="$t('about.stats.campaigns')" />
      <AboutStat icon="fa-puzzle-piece" amount="200+" :text="$t('about.stats.marketplacePlugins')" />
      <AboutStat icon="fa-code" :amount="$t('about.amounts.dailyApiCalls', '30,000+')" :text="$t('about.stats.dailyApiCalls')" />
      <AboutStat icon="fa-dice-d20" amount="0" :text="$t('about.stats.ruinedSessions')" playful />
    </div>
  </Section>

  <Section id="history">
    <div class="mx-auto flex max-w-3xl flex-col gap-3 text-balance">
      <h2 class="text-purple">{{ $t('about.historyTitle') }}</h2>
      <p class="text-pretty text-dark/85">{{ $t('about.historyBody') }}</p>
    </div>

    <AboutHistory />
  </Section>

  <Section id="translations" tinted>
    <div class="mx-auto flex max-w-3xl flex-col gap-3 text-balance">
      <h2 class="text-purple">{{ $t('about.translationsTitle') }}</h2>
      <p class="text-pretty text-dark/85">{{ $t('about.translationsBody') }}</p>
    </div>

    <div class="mx-auto flex w-full max-w-6xl flex-wrap justify-center gap-4">
      <template v-for="item in translators" :key="item.key">
        <NuxtLink
          v-if="item.to"
          :to="localePath(item.to)"
          class="interactive-card group flex w-full items-center gap-3.5 rounded-xl border border-light/40 bg-white px-5 py-4 text-left shadow-sm hover:border-purple/60 hover:shadow-md focus-visible:outline-blue sm:w-[calc(50%-0.5rem)] lg:w-[calc(25%-0.75rem)]"
        >
          <span
            class="grid size-10 shrink-0 place-items-center rounded-xl bg-indigo-50 text-xs font-bold tracking-tight text-purple"
            aria-hidden="true"
          >
            {{ item.code }}
          </span>
          <div class="min-w-0">
            <p class="text-xs font-medium text-slate-600">{{ $t(`about.translators.${item.key}`) }}</p>
            <p class="font-semibold text-dark group-hover:text-purple">
              {{ item.name }}<span class="action-arrow text-purple" aria-hidden="true">&rarr;</span>
            </p>
          </div>
        </NuxtLink>

        <div
          v-else
          class="flex w-full items-center gap-3.5 rounded-xl border border-light/40 bg-white px-5 py-4 text-left shadow-sm sm:w-[calc(50%-0.5rem)] lg:w-[calc(25%-0.75rem)]"
        >
          <span
            class="grid size-10 shrink-0 place-items-center rounded-xl bg-indigo-50 text-xs font-bold tracking-tight text-purple"
            aria-hidden="true"
          >
            {{ item.code }}
          </span>
          <div class="min-w-0">
            <p class="text-xs font-medium text-slate-600">{{ $t(`about.translators.${item.key}`) }}</p>
            <p class="font-semibold text-dark">
              {{ item.isTeam ? $t('about.translationTeam', 'Kanka Team') : item.name }}
            </p>
          </div>
        </div>
      </template>
    </div>
  </Section>

  <RegistrationBanner id="register" source="about_bottom" />
</template>

<script setup lang="ts">
const localePath = useLocalePath()
const title = 'About Kanka — 2-Person Team Behind 425K+ Worldbuilders'

const { locale } = useI18n()
const { teamCollection } = useLocaleData()
const { data: team } = await useAsyncData(`team-${locale.value}`, () =>
  queryCollection(teamCollection()).order('id', 'ASC').all()
)

const coreTeam = computed(() => (team.value ?? []).filter(m => m.bio?.length))
const companions = computed(() => (team.value ?? []).filter(m => !m.bio?.length))

const translators = [
  { key: 'l1', code: 'FR·ES', isTeam: true },
  { key: 'l2', code: 'PT', name: 'Elminster Aumar' },
  { key: 'l4', code: 'PL', name: 'Gramel Books', to: '/partners' },
  { key: 'l3', code: 'DE', name: 'Xoltax' },
  { key: 'l6', code: 'IT', name: 'Labhrainn' },
  { key: 'l7', code: 'RU', name: 'Ilia' },
  { key: 'l9', code: 'SK', name: 'Babcom' },
]

useSeo({
  title,
  description: "Kanka is a 2-person team from Geneva building the world's best TTRPG campaign manager and worldbuilding platform, used by 425,000+ creators in 90+ countries.",
  path: '/about',
  schemas: [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://kanka.io" },
        { "@type": "ListItem", "position": 2, "name": "About", "item": "https://kanka.io/about" },
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      "name": "About Kanka",
      "url": "https://kanka.io/about",
      "description": "Kanka is a small team building the best collaborative worldbuilding and TTRPG campaign management platform.",
      "mainEntity": { "@id": "https://kanka.io/#organization" }
    },
  ],
})

// Dynamic Person schemas based on team data
useHead({
  script: (team.value ?? [])
    .filter(m => m.schema !== false)
    .map(m => ({
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Person",
        "name": m.name,
        "jobTitle": m.role,
        "worksFor": { "@id": "https://kanka.io/#organization" },
        "image": m.image,
      })
    })),
})
</script>
