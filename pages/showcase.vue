<template>
  <BaseHero
      :title="$t('showcase.title')"
      :lead="$t('showcase.lead')">
    <div>
      <a :href="`${runtimeConfig.public.app}/spotlights`" class="btn-round rounded-full ">
        {{ $t('showcase.applyButton') }}
      </a>
    </div>
  </BaseHero>

  <Section id="campaigns">
    <div class="flex flex-col gap-4">
      <h2 class="text-purple">{{ $t('showcase.spotlightTitle') }}</h2>
    </div>
    <div class="flex gap-6 flex-col md:flex-row text-left">
      <div v-if="pending" class="p-5">
        <div class="flex gap-2 items-center">
          <i class="fa-solid fa-spinner fa-spin fa-2x" aria-hidden="true"></i>
          {{ $t('showcase.loading') }}
        </div>
      </div>
      <div class="flex flex-col gap-6 w-full" v-else>
        <p v-if="!campaigns?.campaigns?.length" class="text-light text-sm">
          {{ $t('showcase.noResults') }}
        </p>
        <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          <Campaign
              v-for="campaign in campaigns?.campaigns"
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
          <button type="button" class="link cursor-pointer" @click="previous()" v-if="campaigns?.pagination?.previous">
            <i class="fa-solid fa-chevron-left" aria-hidden="true" /> {{ $t('showcase.previousPage') }}
          </button>
          <span v-else class="opacity-50">
            <i class="fa-solid fa-chevron-left" aria-hidden="true" /> {{ $t('showcase.previousPage') }}
          </span>

          <button type="button" class="link cursor-pointer" @click="next()" v-if="campaigns?.pagination?.next">
            {{ $t('showcase.nextPage') }}
            <i class="fa-solid fa-chevron-right" aria-hidden="true" />
          </button>
          <span v-else class="opacity-50">
            {{ $t('showcase.nextPage') }}
            <i class="fa-solid fa-chevron-right" aria-hidden="true" />
          </span>
        </div>
      </div>
    </div>
  </Section>

  <RegistrationBanner id="register">
    <h2>{{ $t('showcase.ctaTitle', 'Inspired? Build your own world for free') }}</h2>
    <p class="lg:max-w-xl lg:mx-auto">{{ $t('showcase.ctaBody', 'Create unlimited characters, maps, timelines, and lore — private for your table or public for the world.') }}</p>
    <p>
      <a :href="registerUrl" rel="nofollow" class="btn-round rounded-full" @click="trackRegisterClick('showcase_bottom')">
        {{ $t('index.register.cta') }}
      </a>
    </p>
  </RegistrationBanner>
</template>

<script setup lang="ts">
interface ShowcaseData {
  campaigns: { thumb: string; id: number; justify: string; link: string; name: string; entities: string; followers: string; locale: string; system: string }[]
  pagination: { has_pages: boolean; current_page: number; previous: string | null; next: string | null }
}

const runtimeConfig = useRuntimeConfig()
const registerUrl = useRegisterUrl('showcase_bottom')
const api = ref(runtimeConfig.public.api + 'showcase')

const { data: campaigns, pending } = await useFetch<ShowcaseData>(() => api.value)

const title = 'Showcase'
const lead = 'Our showcase highlights a curated selection of campaigns built with Kanka. Each Spotlight features a closer look at how a world was created, what drives it, and the stories that emerge at the table.'

useSeo({
  title: `${title} - Kanka`,
  description: lead,
  path: '/showcase',
  ogTitle: 'Showcase',
  schemas: [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://kanka.io" },
        { "@type": "ListItem", "position": 2, "name": "Showcase", "item": "https://kanka.io/showcase" },
      ]
    },
  ],
})

function hasPages() {
  return Boolean(campaigns.value?.pagination?.has_pages)
}
function goToPage(page: number) {
  if (page < 1) return
  api.value = `${runtimeConfig.public.api}showcase?page=${page}`
}
function previous() {
  const page = (campaigns.value?.pagination?.current_page ?? 1) - 1
  goToPage(page)
}
function next() {
  const page = (campaigns.value?.pagination?.current_page ?? 1) + 1
  goToPage(page)
}
</script>
