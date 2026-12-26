<template>
  <footer class="bg-dark px-5 py-8 text-indigo-100 md:px-8 md:py-10">
    <div class="mx-auto max-w-7xl">
      <div class="flex flex-wrap items-center justify-between gap-5 border-b border-white/15 pb-6">
        <NuxtLink :to="localePath('/')">
          <NuxtPicture src="/images/logo-white.png" alt="Kanka" loading="lazy" width="76" height="69" densities="1 2" />
        </NuxtLink>
        <div class="order-last w-full text-sm leading-relaxed md:order-none md:w-auto md:grow">
          <div>{{ $t('footer.tagline1') }}</div>
          <div class="text-light">{{ $t('footer.tagline2') }}</div>
        </div>
        <div class="flex items-center gap-5">
          <BaseFooterSocials />
        </div>
      </div>

      <div class="grid md:grid-cols-3 md:gap-8 md:py-9 xl:grid-cols-6 xl:gap-6">
        <BaseFooterSection :title="$t('footer.platform.title')">
          <NuxtLink :to="localePath('/features')">{{ $t('footer.platform.features') }}</NuxtLink>
          <NuxtLink :to="localePath('/pricing')">{{ $t('footer.platform.pricing') }}</NuxtLink>
          <NuxtLink :to="localePath('/premium')">{{ $t('footer.platform.premiumCampaigns') }}</NuxtLink>
          <a href="https://plugins.kanka.io">{{ $t('footer.platform.plugins') }}</a>
          <NuxtLink :to="localePath('/mcp')">{{ $t('footer.resources.mcp', 'MCP server') }}</NuxtLink>
          <NuxtLink :to="localePath('/developers')">{{ $t('footer.resources.developerResources') }}</NuxtLink>
          <a :href="`${runtimeConfig.app}/api-docs/1.0/overview`">{{ $t('footer.resources.api') }}</a>
        </BaseFooterSection>
        <BaseFooterSection :title="$t('footer.platform.useCases')">
          <NuxtLink :to="localePath('/use-cases/game-masters')">{{ $t('footer.platform.forGameMasters') }}</NuxtLink>
          <NuxtLink :to="localePath('/use-cases/players')">{{ $t('footer.platform.forPlayers') }}</NuxtLink>
          <NuxtLink :to="localePath('/use-cases/worldbuilders')">{{ $t('footer.platform.forWorldbuilders') }}</NuxtLink>
          <NuxtLink :to="localePath('/use-cases/writers')">{{ $t('footer.platform.forWriters') }}</NuxtLink>
          <NuxtLink :to="localePath('/use-cases/content-creators')">{{ $t('footer.platform.forContentCreators') }}</NuxtLink>
        </BaseFooterSection>
        <BaseFooterSection :title="$t('footer.resources.title')">
          <NuxtLink :to="localePath('/learn')">{{ $t('footer.resources.learn') }}</NuxtLink>
          <NuxtLink :to="localePath('/worldbuilding-guides')">{{ $t('footer.resources.guidesTitle') }}</NuxtLink>
          <NuxtLink :to="localePath('/worldbuilding-guides/start-creating-your-world')">{{ $t('footer.resources.guideStart') }}</NuxtLink>
          <NuxtLink :to="localePath('/worldbuilding-guides/how-much-worldbuilding-do-you-really-need')">{{ $t('footer.resources.guideHowMuch') }}</NuxtLink>
          <NuxtLink :to="localePath('/kb')">{{ $t('footer.resources.kb') }}</NuxtLink>
          <a href="https://docs.kanka.io">{{ $t('footer.resources.docs') }}</a>
          <a href="https://blog.kanka.io">{{ $t('footer.resources.blog') }}</a>
        </BaseFooterSection>
        <BaseFooterSection :title="$t('footer.resources.compare')">
          <NuxtLink :to="localePath('/kanka-vs-worldanvil')">{{ $t('footer.resources.comparison') }}</NuxtLink>
          <NuxtLink :to="localePath('/kanka-vs-obsidian')">{{ $t('footer.resources.comparisonObsidian', 'Kanka vs Obsidian') }}</NuxtLink>
          <NuxtLink :to="localePath('/kanka-vs-legendkeeper')">{{ $t('footer.resources.comparisonLegendKeeper', 'Kanka vs LegendKeeper') }}</NuxtLink>
          <NuxtLink :to="localePath('/kanka-vs-notion')">{{ $t('footer.resources.comparisonNotion', 'Kanka vs Notion') }}</NuxtLink>
          <NuxtLink :to="localePath('/free-worldbuilding-websites')">{{ $t('footer.resources.freeWorldbuilding', 'Free worldbuilding websites') }}</NuxtLink>
          <NuxtLink :to="localePath('/kanka-foundry-vtt-roll20')">{{ $t('footer.resources.vttCompanion', 'Kanka + Foundry VTT & Roll20') }}</NuxtLink>
        </BaseFooterSection>
        <BaseFooterSection :title="$t('footer.community.title')">
          <a href="https://blog.kanka.io/category/news">{{ $t('footer.community.news') }}</a>
          <NuxtLink :to="localePath('/campaigns')">{{ $t('footer.community.campaigns') }}</NuxtLink>
          <NuxtLink :to="localePath('/showcase')">{{ $t('footer.community.showcase') }}</NuxtLink>
          <a href="https://app.kanka.io/roadmap">{{ $t('footer.community.roadmap') }}</a>
          <NuxtLink :to="localePath('/hall-of-fame')">{{ $t('footer.community.hallOfFame') }}</NuxtLink>
        </BaseFooterSection>
        <BaseFooterSection :title="$t('footer.company.title')">
          <NuxtLink :to="localePath('/about')">{{ $t('footer.company.about') }}</NuxtLink>
          <NuxtLink :to="localePath('/contact')">{{ $t('footer.company.contact') }}</NuxtLink>
          <NuxtLink :to="localePath('/press-kit')">{{ $t('footer.company.pressKit') }}</NuxtLink>
          <NuxtLink :to="localePath('/security')">{{ $t('footer.company.security') }}</NuxtLink>
          <a href="https://status.kanka.io">{{ $t('footer.resources.status') }}</a>
        </BaseFooterSection>
      </div>

      <div class="flex flex-col gap-5 pt-6 text-sm md:border-t md:border-white/15 lg:flex-row lg:items-center lg:justify-between">
        <div class="flex flex-wrap items-center gap-x-4 gap-y-3">
          <span class="w-full text-light sm:w-auto">{{ $t('footer.copyright') }}</span>
          <NuxtLink to="/privacy-policy">{{ $t('footer.company.privacy') }}</NuxtLink>
          <NuxtLink to="/terms-and-conditions">{{ $t('footer.company.terms') }}</NuxtLink>
        </div>
        <nav :aria-label="$t('footer.languages')" class="flex flex-wrap items-center gap-x-4 gap-y-3">
          <i class="fa-solid fa-globe text-light" aria-hidden="true" />
          <NuxtLink
            v-for="loc in localeObjects"
            :key="loc.code"
            :to="localeSwitchTarget(loc.code)"
            :lang="loc.code"
            :class="{ 'font-bold text-white underline underline-offset-4': loc.code === locale }"
          >
            {{ loc.name }}
          </NuxtLink>
        </nav>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const runtimeConfig = useRuntimeConfig().public
const route = useRoute()
const localePath = useLocalePath()
const switchLocalePath = useSwitchLocalePath()
const { locale, locales } = useI18n()
const UNTRANSLATED_PATHS = new Set(['/privacy-policy', '/terms-and-conditions'])
const localeSwitchTarget = (code: string) => {
  if (UNTRANSLATED_PATHS.has(route.path)) {
    return localePath('/', code as any)
  }
  return switchLocalePath(code as any) || localePath('/', code as any)
}
const localeObjects = computed(() =>
  (locales.value as Array<{ code: string; name?: string }>).map(l => ({
    code: l.code,
    name: l.name ?? l.code,
  }))
)
</script>

<style scoped>
footer :deep(a:is(:hover, :focus-visible)) {
  @apply text-white underline underline-offset-4;
}
</style>
