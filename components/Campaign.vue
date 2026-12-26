<script setup lang="ts">
const props = defineProps<{
  img: string
  featured?: boolean
  title: string
  link: string
  justify?: string
  entities?: string | number
  followers?: string | number
  locale?: string
  system?: string
}>()

const { t, te } = useI18n()

const entityCount = computed(() => Number(String(props.entities ?? 0).replace(/[^\d]/g, '')))
const followerCount = computed(() => Number(String(props.followers ?? 0).replace(/[^\d]/g, '')))

const languageLabel = computed(() => {
  if (!props.locale) return ''
  const exactKey = `campaigns.languages.${props.locale}`
  if (te(exactKey)) return t(exactKey)
  const baseKey = `campaigns.languages.${props.locale.split('-')[0]}`
  if (te(baseKey)) return t(baseKey)
  return props.locale
})

const hasMeta = computed(() =>
  entityCount.value > 0 || followerCount.value > 0 || Boolean(props.locale) || Boolean(props.system)
)
</script>

<template>
  <article
    class="interactive-card group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-light/40 bg-white text-left shadow-sm hover:border-purple/60 hover:shadow-md"
    :class="featured ? 'w-72 shrink-0' : 'w-full'"
  >
    <a :href="link" class="relative block aspect-[4/3] w-full overflow-hidden border-b border-light/30 bg-indigo-50/70">
      <img
        :src="img"
        :alt="title"
        width="320"
        height="240"
        loading="lazy"
        class="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-300 group-hover:scale-[1.03]"
      >
      <span
        v-if="featured"
        class="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-purple/90 px-2.5 py-1 text-xs font-semibold text-white shadow-sm backdrop-blur-sm"
        :title="$t('campaigns.featuredLabel', 'This campaign is featured')"
      >
        <i class="fa-solid fa-star text-[10px]" aria-hidden="true" />
        <span class="sr-only">{{ $t('campaigns.featuredLabel', 'Featured campaign') }}</span>
      </span>
    </a>

    <div class="flex grow flex-col gap-3 p-5">
      <a :href="link" class="block focus-visible:outline-blue">
        <h3 class="line-clamp-2 !text-lg !leading-snug text-dark group-hover:text-purple" v-html="title" />
      </a>

      <div v-if="hasMeta" class="mt-auto flex flex-wrap items-center gap-2 pt-1 text-xs">
        <span
          v-if="entityCount > 0"
          class="inline-flex items-center gap-1.5 rounded-full bg-indigo-50/80 px-2.5 py-1 font-medium text-dark/80 tabular-nums"
        >
          <i class="fa-solid fa-pencil text-[11px] text-purple" aria-hidden="true" />
          {{ entities }}
        </span>
        <span
          v-if="followerCount > 0"
          class="inline-flex items-center gap-1.5 rounded-full bg-indigo-50/80 px-2.5 py-1 font-medium text-dark/80 tabular-nums"
        >
          <i class="fa-solid fa-eye text-[11px] text-purple" aria-hidden="true" />
          {{ followers }}
        </span>
        <span
          v-if="locale"
          class="inline-flex items-center gap-1.5 rounded-full bg-indigo-50/80 px-2.5 py-1 font-medium text-dark/80"
        >
          <i class="fa-solid fa-language text-[11px] text-purple" aria-hidden="true" />
          {{ languageLabel }}
        </span>
        <span
          v-if="system"
          class="inline-flex max-w-full items-center gap-1.5 rounded-full bg-slate-100/90 px-2.5 py-1 font-medium text-slate-700"
        >
          <i class="fa-solid fa-sword shrink-0 text-[11px] text-purple" aria-hidden="true" />
          <span class="truncate">{{ system }}</span>
        </span>
      </div>

      <div v-if="justify" class="mt-1 border-t border-light/30 pt-3">
        <a
          :href="justify"
          class="inline-flex items-center gap-1.5 text-xs font-semibold text-purple hover:underline hover:underline-offset-4"
        >
          <i class="fa-solid fa-sparkles text-[11px]" aria-hidden="true" />
          <span>{{ $t('campaigns.viewSpotlight', 'View spotlight') }}</span>
          <span class="action-arrow" aria-hidden="true">&rarr;</span>
        </a>
      </div>
    </div>
  </article>
</template>
