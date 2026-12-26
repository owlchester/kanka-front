<template>
  <BaseHero
    :title="$t('campaigns.title')"
    :lead="$t('campaigns.lead')"
  />

  <Section v-if="setup?.featured?.length" id="featured">
    <div class="mx-auto flex max-w-3xl flex-col gap-3 text-balance">
      <h2 class="text-purple">{{ $t('campaigns.spotlightTitle') }}</h2>
      <p class="text-pretty text-dark/85">{{ $t('campaigns.spotlightBody') }}</p>
    </div>

    <div class="mx-auto grid w-full max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      <Campaign
        v-for="campaign in setup.featured"
        :key="campaign.id"
        :img="campaign.thumb"
        :justify="campaign.justify"
        :link="campaign.link"
        :title="campaign.name"
        :system="campaign.system"
      />
    </div>

    <div class="text-center">
      <NuxtLink :to="localePath('/showcase')" class="block-btn btn">
        {{ $t('campaigns.viewShowcase') }} <span aria-hidden="true">&rarr;</span>
      </NuxtLink>
    </div>
  </Section>

  <Section id="campaigns" tinted>
    <div class="mx-auto flex max-w-3xl flex-col gap-3 text-balance">
      <h2 class="text-purple">{{ $t('campaigns.publicTitle') }}</h2>
      <p class="text-pretty text-dark/85">{{ $t('campaigns.publicBody') }}</p>
    </div>

    <div class="flex w-full flex-col items-start gap-6 text-left lg:flex-row lg:gap-8">
      <!-- Filter sidebar -->
      <aside v-if="booleanFilters.length || optionFilters.length" class="w-full shrink-0 lg:sticky lg:top-24 lg:w-72">
        <!-- Mobile filter toggle -->
        <button
          type="button"
          class="flex w-full items-center justify-between rounded-2xl border border-light/50 bg-white px-5 py-3.5 text-sm font-semibold text-dark shadow-sm lg:hidden"
          :aria-expanded="mobileFiltersOpen"
          @click="mobileFiltersOpen = !mobileFiltersOpen"
        >
          <span class="inline-flex items-center gap-2.5">
            <i class="fa-solid fa-sliders text-purple" aria-hidden="true" />
            {{ $t('campaigns.filtersTitle', 'Filters') }}
            <span
              v-if="activeFilterCount > 0"
              class="rounded-full bg-purple px-2 py-0.5 text-xs font-semibold text-white tabular-nums"
            >
              {{ activeFilterCount }}
            </span>
          </span>
          <i
            class="fa-solid fa-chevron-down text-xs text-purple motion-safe:transition-transform motion-safe:duration-200"
            :class="{ 'rotate-180': mobileFiltersOpen }"
            aria-hidden="true"
          />
        </button>

        <!-- Filter panel -->
        <div
          class="mt-3 rounded-2xl border border-light/50 bg-white p-5 shadow-sm lg:mt-0 lg:block lg:max-h-[calc(100vh-7.5rem)] lg:overflow-y-auto"
          :class="mobileFiltersOpen ? 'block' : 'hidden'"
        >
          <div
            class="mb-4 items-center justify-between border-b border-light/30 pb-3"
            :class="activeFilterCount > 0 ? 'flex' : 'hidden lg:flex'"
          >
            <span class="hidden items-center gap-2 font-bold text-dark lg:inline-flex">
              <i class="fa-solid fa-sliders text-sm text-purple" aria-hidden="true" />
              {{ $t('campaigns.filtersTitle', 'Filters') }}
            </span>
            <button
              v-if="activeFilterCount > 0"
              type="button"
              class="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-purple hover:underline hover:underline-offset-4"
              @click="clearFilters()"
            >
              <i class="fa-solid fa-rotate-left text-[10px]" aria-hidden="true" />
              {{ $t('campaigns.clearFilters', 'Clear all') }}
            </button>
          </div>

          <div v-if="activeFilterCount > 0" class="mb-4 flex flex-wrap gap-2 border-b border-light/30 pb-4">
            <button
              v-for="(activeFilter, key) in activeFilters"
              :key="key"
              type="button"
              class="inline-flex items-center gap-1.5 rounded-full bg-purple px-3 py-1 text-xs font-semibold text-white transition-colors hover:bg-dark"
              @click="removeFilter(key)"
            >
              <span>{{ activeFilter.label }}</span>
              <i class="fa-solid fa-xmark text-[11px]" aria-hidden="true" />
            </button>
          </div>

          <div v-if="booleanFilters.length" class="mb-4 flex flex-col gap-2.5 border-b border-light/30 pb-4">
            <button
              v-for="[filterKey, filter] in booleanFilters"
              :key="filterKey"
              type="button"
              role="switch"
              :aria-checked="isFilterActive(filterKey, '1')"
              class="flex w-full items-center justify-between gap-3 rounded-xl px-1 py-1 text-left text-sm font-medium text-dark transition-colors hover:text-purple focus-visible:outline-blue"
              @click="filterTo(filterKey, '1', filterTitle(filterKey, filter.title))"
            >
              <span>{{ filterTitle(filterKey, filter.title) }}</span>
              <span
                class="relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors"
                :class="isFilterActive(filterKey, '1') ? 'bg-purple' : 'bg-slate-200'"
                aria-hidden="true"
              >
                <span
                  class="inline-block size-3.5 rounded-full bg-white shadow-sm motion-safe:transition-transform"
                  :class="isFilterActive(filterKey, '1') ? 'translate-x-4' : 'translate-x-1'"
                />
              </span>
            </button>
          </div>

          <div class="flex flex-col divide-y divide-light/30">
            <details
              v-for="([filterKey, filter], index) in optionFilters"
              :key="filterKey"
              :open="index < 2"
              class="group py-3.5 first:pt-0 last:pb-0"
            >
              <summary class="flex cursor-pointer list-none items-center justify-between gap-2 text-sm font-semibold text-dark hover:text-purple">
                <span class="inline-flex items-center gap-2">
                  {{ filterTitle(filterKey, filter.title) }}
                  <span
                    v-if="groupActiveCount(filterKey) > 0"
                    class="rounded-full bg-indigo-100 px-2 py-0.5 text-[11px] font-semibold text-purple tabular-nums"
                  >
                    {{ groupActiveCount(filterKey) }}
                  </span>
                </span>
                <i
                  class="fa-solid fa-chevron-down text-xs text-purple/80 motion-safe:transition-transform motion-safe:duration-200 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>

              <div class="mt-3 flex flex-wrap gap-1.5">
                <button
                  v-for="(option, optionKey) in filter.options"
                  :key="optionKey"
                  type="button"
                  :aria-pressed="isFilterActive(filterKey, optionKey)"
                  class="rounded-full border px-3 py-1 text-xs font-medium transition-colors focus-visible:outline-blue"
                  :class="
                    isFilterActive(filterKey, optionKey)
                      ? 'border-purple bg-purple text-white shadow-sm'
                      : 'border-light/50 bg-indigo-50/40 text-dark/85 hover:border-purple/50 hover:bg-indigo-50 hover:text-purple'
                  "
                  @click="filterTo(filterKey, optionKey, optionLabel(filterKey, optionKey, option))"
                >
                  {{ optionLabel(filterKey, optionKey, option) }}
                </button>
              </div>
            </details>
          </div>
        </div>
      </aside>

      <!-- Campaign catalog -->
      <div class="flex w-full min-w-0 flex-1 flex-col gap-6">
        <!-- Mobile quick active filter pills when drawer is collapsed -->
        <div v-if="activeFilterCount > 0 && !mobileFiltersOpen" class="flex flex-wrap items-center gap-2 lg:hidden">
          <button
            v-for="(activeFilter, key) in activeFilters"
            :key="key"
            type="button"
            class="inline-flex items-center gap-1.5 rounded-full bg-purple px-3 py-1 text-xs font-semibold text-white"
            @click="removeFilter(key)"
          >
            <span>{{ activeFilter.label }}</span>
            <i class="fa-solid fa-xmark text-[11px]" aria-hidden="true" />
          </button>
          <button
            type="button"
            class="text-xs font-semibold text-purple hover:underline"
            @click="clearFilters()"
          >
            {{ $t('campaigns.clearFilters', 'Clear all') }}
          </button>
        </div>

        <!-- Loading skeletons -->
        <div v-if="pending" class="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3" role="status" aria-live="polite">
          <span class="sr-only">{{ $t('campaigns.loading') }}</span>
          <div
            v-for="n in 6"
            :key="n"
            class="overflow-hidden rounded-2xl border border-light/40 bg-white shadow-sm"
            aria-hidden="true"
          >
            <div class="aspect-[4/3] w-full animate-pulse bg-indigo-100/70" />
            <div class="flex flex-col gap-3 p-5">
              <div class="h-5 w-3/4 animate-pulse rounded bg-indigo-100/80" />
              <div class="flex gap-2 pt-1">
                <div class="h-6 w-14 animate-pulse rounded-full bg-indigo-50" />
                <div class="h-6 w-20 animate-pulse rounded-full bg-indigo-50" />
              </div>
            </div>
          </div>
        </div>

        <!-- Empty state -->
        <div
          v-else-if="campaigns?.campaigns?.length === 0"
          class="flex flex-col items-center gap-4 rounded-2xl border border-light/50 bg-white px-6 py-12 text-center shadow-sm"
        >
          <span class="grid size-12 place-items-center rounded-2xl bg-indigo-50 text-xl text-purple">
            <i class="fa-solid fa-compass" aria-hidden="true" />
          </span>
          <p class="max-w-md text-pretty text-dark/80">{{ $t('campaigns.noResults') }}</p>
          <button
            v-if="activeFilterCount > 0"
            type="button"
            class="block-btn btn text-sm"
            @click="clearFilters()"
          >
            {{ $t('campaigns.clearFilters', 'Clear all') }}
          </button>
        </div>

        <!-- Results grid + pagination -->
        <template v-else>
          <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
            <Campaign
              v-for="campaign in campaigns?.campaigns"
              :key="campaign.id"
              :img="campaign.thumb"
              :justify="campaign.justify"
              :link="campaign.link"
              :title="campaign.name"
              :entities="campaign.entities"
              :followers="campaign.followers"
              :locale="campaign.locale"
              :system="campaign.system"
            />
          </div>

          <nav
            v-if="hasPages()"
            class="mt-2 flex flex-wrap items-center justify-center gap-3 sm:gap-4"
            aria-label="Pagination"
          >
            <button
              type="button"
              :disabled="!campaigns?.pagination?.previous"
              class="inline-flex items-center gap-2 rounded-full border border-light/60 bg-white px-5 py-2.5 text-sm font-semibold text-dark shadow-sm transition-colors hover:border-purple hover:text-purple disabled:pointer-events-none disabled:opacity-40"
              @click="previous()"
            >
              <i class="fa-solid fa-chevron-left text-xs" aria-hidden="true" />
              {{ $t('campaigns.previousPage') }}
            </button>

            <span class="rounded-full bg-white/80 px-4 py-2 text-sm font-medium text-slate-600 tabular-nums">
              {{ $t('campaigns.page', { page: campaigns?.pagination?.current_page ?? 1 }) }}
            </span>

            <button
              type="button"
              :disabled="!campaigns?.pagination?.next"
              class="inline-flex items-center gap-2 rounded-full border border-light/60 bg-white px-5 py-2.5 text-sm font-semibold text-dark shadow-sm transition-colors hover:border-purple hover:text-purple disabled:pointer-events-none disabled:opacity-40"
              @click="next()"
            >
              {{ $t('campaigns.nextPage') }}
              <i class="fa-solid fa-chevron-right text-xs" aria-hidden="true" />
            </button>
          </nav>
        </template>
      </div>
    </div>
  </Section>

  <RegistrationBanner id="register">
    <h2>{{ $t('campaigns.ctaTitle', 'Build your own world in Kanka') }}</h2>
    <p class="lg:mx-auto lg:max-w-xl">{{ $t('campaigns.ctaBody', 'Keep your campaign private for your players or publish it for the community — unlimited entries, free forever.') }}</p>
    <p>
      <a :href="registerUrl" rel="nofollow" class="btn-round rounded-full" @click="trackRegisterClick('campaigns_bottom')">
        {{ $t('index.register.cta') }}
      </a>
    </p>
  </RegistrationBanner>
</template>

<script setup lang="ts">
interface SetupData {
  featured: { thumb: string; id: number; justify: string; link: string; name: string; system: string }[]
  filters: Record<string, { title: string; options?: Record<string, string> }>
}

interface ActiveFilter {
  filterKey: string
  optionKey: string
  label: string
}

interface CampaignsData {
  campaigns: { thumb: string; id: number; justify: string; link: string; name: string; entities: string; followers: string; locale: string; system: string }[]
  pagination: { has_pages: boolean; current_page: number; previous: string | null; next: string | null }
}

const runtimeConfig = useRuntimeConfig()
const localePath = useLocalePath()
const { t } = useI18n()
const registerUrl = useRegisterUrl('campaigns_bottom')

const filterUrl = ref(runtimeConfig.public.api + 'campaigns')
const mobileFiltersOpen = ref(false)

const { data: setup } = await useFetch<SetupData>(() => runtimeConfig.public.api + 'campaigns-setup')
const { data: campaigns, pending } = await useFetch<CampaignsData>(() => filterUrl.value)

const activeFilters = ref<Record<string, ActiveFilter>>({})

const booleanFilters = computed(() =>
  Object.entries(setup.value?.filters ?? {}).filter(
    ([, filter]) => !filter?.options || Object.keys(filter.options).length === 0
  )
)

const optionFilters = computed(() =>
  Object.entries(setup.value?.filters ?? {}).filter(
    ([, filter]) => filter?.options && Object.keys(filter.options).length > 0
  )
)

const activeFilterCount = computed(() => Object.keys(activeFilters.value).length)

const title = 'Public Worldbuilding Campaigns: D&D, Fantasy & RPG — Kanka'
const lead = 'Many campaigns in Kanka are public for all to see. This page contains a list of all public campaigns, as well as some featured campaigns from the community.'

useSeo({
  title,
  description: lead,
  path: '/campaigns',
  ogTitle: 'Campaigns',
  schemas: [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://kanka.io" },
        { "@type": "ListItem", "position": 2, "name": "Campaigns", "item": "https://kanka.io/campaigns" },
      ]
    },
  ],
})

function filterTitle(filterKey: string, fallback: string) {
  return t(`campaigns.filters.${filterKey.replace('[]', '')}`, fallback)
}

function optionLabel(filterKey: string, optionKey: string, option: string) {
  if (filterKey === 'language') {
    return t(`campaigns.languages.${optionKey}`, option)
  }
  if (filterKey === 'genre') {
    return t(`campaigns.genres.${option.toLowerCase().replaceAll(' ', '-')}`, option)
  }
  return option
}

function makeFilterId(filterKey: string, optionKey: string) {
  return `${filterKey}::${optionKey}`
}

function isFilterActive(filterKey: string, optionKey: string) {
  return Boolean(activeFilters.value[makeFilterId(filterKey, optionKey)])
}

function groupActiveCount(filterKey: string) {
  return Object.values(activeFilters.value).filter(item => item.filterKey === filterKey).length
}

function filterTo(filterKey: string, optionKey: string, label: string) {
  const key = makeFilterId(filterKey, optionKey)
  if (activeFilters.value[key]) {
    removeFilter(key)
    return
  }
  activeFilters.value[key] = { filterKey, optionKey, label }
  filter()
}

function removeFilter(key: string) {
  delete activeFilters.value[key]
  filter()
}

function clearFilters() {
  activeFilters.value = {}
  filter()
}

function filter(pagination?: number) {
  const params = new URLSearchParams()
  for (const item of Object.values(activeFilters.value)) {
    params.append(item.filterKey, item.optionKey)
  }
  if (pagination) {
    params.set('page', String(pagination))
  }
  const query = params.toString()
  filterUrl.value = runtimeConfig.public.api + 'campaigns' + (query ? `?${query}` : '')
}

function hasPages() {
  return campaigns.value?.pagination?.has_pages
}

function scrollToCatalog() {
  document.getElementById('campaigns')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function previous() {
  const page = (campaigns.value?.pagination?.current_page ?? 1) - 1
  filter(page)
  scrollToCatalog()
}

function next() {
  const page = (campaigns.value?.pagination?.current_page ?? 1) + 1
  filter(page)
  scrollToCatalog()
}
</script>

<style scoped>
summary::-webkit-details-marker {
  display: none;
}
</style>
