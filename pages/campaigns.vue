<template>
  <BaseHero
      :title="$t('campaigns.title')"
      :lead="$t('campaigns.lead')" />

  <Section v-if="setup?.featured" id="featured" >
    <div class="flex flex-col gap-4">
      <h2 class="text-purple">{{ $t('campaigns.spotlightTitle') }}</h2>
      <p class="lg:max-w-xl lg:mx-auto">{{ $t('campaigns.spotlightBody') }}</p>
      <NuxtLink :to="localePath('/showcase')" class="btn">{{ $t('campaigns.viewShowcase') }}</NuxtLink>
    </div>
    <div class="overflow-x-auto">
      <div class=" flex gap-6 min-w-fit mb-5">
        <Campaign
            v-for="campaign in setup.featured"
            :key="campaign.id"
            :img="campaign.thumb"
            :id="campaign.id"
            :justify="campaign.justify"
            :link="campaign.link"
            :title="campaign.name"
            :system="campaign.system">
        </Campaign>
      </div>
    </div>

  </Section>

  <Section id="campaigns">
    <div class="flex flex-col gap-4">
      <h2 class="text-purple">{{ $t('campaigns.publicTitle') }}</h2>
      <p class="lg:max-w-xl lg:mx-auto">{{ $t('campaigns.publicBody') }}</p>
    </div>
    <div class="flex gap-6 flex-col md:flex-row text-left">
      <div class="w-full md:w-72 shrink-0">
        <div class="flex flex-col gap-8" v-if="!pendingSetup">
          <div class="flex gap-3 flex-wrap">
            <span class="rounded-full flex items-center gap-2 border px-4 py-1 cursor-pointer" @click="removeFilter(filterKey)" v-for="(activeFilter, filterKey) in activeFilters">
              {{ activeFilter }}
              <i class="fa-solid fa-times text-blue" aria-hidden="true"></i>
            </span>
          </div>
          <div class="flex flex-col gap-5" v-for="(filter, filterKey) in setup?.filters">
            <span class="text-nav">{{ $t(`campaigns.filters.${filterKey.replace('[]', '')}`, filter.title) }}</span>
            <div class="flex flex-col gap-3">
              <span v-bind:class="filterCss(filterKey, optionKey)" v-for="(option, optionKey) in filter.options" @click="filterTo(filterKey, optionKey, optionLabel(filterKey, optionKey, option))">
                {{ optionLabel(filterKey, optionKey, option) }}
              </span>
            </div>
          </div>
        </div>
      </div>
      <div v-if="pending" class="p-5">
        <div class=" flex gap-2 items-center">
          <i class="fa-solid fa-spinner fa-spin fa-2x" aria-hidden="true"></i>
          {{ $t('campaigns.loading') }}
        </div>
      </div>
      <div class="flex flex-col gap-6" v-else>
        <p v-if="campaigns?.campaigns?.length === 0" class="text-light text-sm">
          {{ $t('campaigns.noResults') }}
        </p>
        <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          <Campaign v-for="campaign in campaigns?.campaigns"
                    :key="campaign.id"
                    :img="campaign.thumb"
                    :id="campaign.id"
                    :justify="campaign.justify"
                    :link="campaign.link"
                    :title="campaign.name"
                    :entities="campaign.entities"
                    :followers="campaign.followers"
                    :locale="campaign.locale"
                    :system="campaign.system"
          >
          </Campaign>
        </div>
        <div v-if="hasPages()" class="flex items-center justify-center gap-5">
          <span class="link cursor-pointer" @click="previous()" v-if="campaigns?.pagination?.previous">
            <i class="fa-solid fa-chevron-left" aria-hidden="true" /> {{ $t('campaigns.previousPage') }}
          </span>
          <span v-else>
            <i class="fa-solid fa-chevron-left" aria-hidden="true" /> {{ $t('campaigns.previousPage') }}
          </span>

          <span class="link cursor-pointer" @click="next()" v-if="campaigns?.pagination?.next">
            {{ $t('campaigns.nextPage') }}
            <i class="fa-solid fa-chevron-right" aria-hidden="true" />
          </span>
          <span v-else>
            {{ $t('campaigns.nextPage') }}
            <i class="fa-solid fa-chevron-right" aria-hidden="true" />
          </span>
        </div>
      </div>
    </div>
  </Section>

  <RegistrationBanner id="register">
    <h2>{{ $t('campaigns.ctaTitle', 'Build your own world in Kanka') }}</h2>
    <p class="lg:max-w-xl lg:mx-auto">{{ $t('campaigns.ctaBody', 'Keep your campaign private for your players or publish it for the community — unlimited entries, free forever.') }}</p>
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
  filters: Record<string, { title: string; options: Record<string, string> }>
}

interface CampaignsData {
  campaigns: { thumb: string; id: number; justify: string; link: string; name: string; entities: string; followers: string; locale: string; system: string }[]
  pagination: { has_pages: boolean; current_page: number; previous: string | null; next: string | null }
}

const runtimeConfig = useRuntimeConfig()
const localePath = useLocalePath()
const { t } = useI18n()
const registerUrl = useRegisterUrl('campaigns_bottom')

const filterUrl = ref(runtimeConfig.public.api + 'campaigns');

const { data: setup, pending: pendingSetup } = await useFetch<SetupData>(() => runtimeConfig.public.api + 'campaigns-setup')
const { data: campaigns, pending } = await useFetch<CampaignsData>(() => filterUrl.value);

const activeFilters = ref<Record<string, string>>({})

const title = 'Public Worldbuilding Campaigns: D&D, Fantasy & RPG — Kanka'
const lead = 'Many campaigns in Kanka are public for all to see. This page contains a list of all public campaigns, as well as some featured campaigns from the community.'
  
useSeo({
  title: title,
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

function optionLabel(filterKey: string, optionKey: string, option: string) {
  if (filterKey === 'language') {
    return t(`campaigns.languages.${optionKey}`, option)
  }
  if (filterKey === 'genre') {
    return t(`campaigns.genres.${option.toLowerCase().replaceAll(' ', '-')}`, option)
  }
  return option
}

function filterCss(filterKey: string, optionKey: string) {
  let css = 'cursor-pointer link ';
  let key = filterKey + '_' + optionKey;
  if (activeFilters.value[key]) {
    css += ' active text-blue';
  }
  return css;
}

function filterTo(filterKey: string, optionKey: string, option: string) {
  let key = filterKey + '_' + optionKey;

  if (activeFilters.value[key]) {
    removeFilter(key);
    return;
  }
  activeFilters.value[key] = option;
  filter();
}

function removeFilter(filterKey: string) {
  delete activeFilters.value[filterKey];
  filter();
}

async function filter(pagination?: number) {
  let filters = '';
  for (let key in activeFilters.value) {
    let split = key.split('_', 2);
    filters += split[0] + '=' + split[1] + '&';
  }
  if (pagination) {
    filters += 'page=' + pagination;
  }
  filterUrl.value = runtimeConfig.public.api + 'campaigns?' + filters;
}

function hasPages() {
  return campaigns.value?.pagination?.has_pages;
}
function previous() {
  let page = (campaigns.value?.pagination?.current_page ?? 1) - 1;
  filter(page);
}
function next() {
  let page = (campaigns.value?.pagination?.current_page ?? 1) + 1;
  filter(page);
}

</script>
