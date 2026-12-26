<script setup lang="ts">
defineProps<{
  title: string
  lead: string
  author?: string
  datePublished?: string
  backTo: string
  backLabel: string
  relatedTitle: string
}>()
const { locale } = useI18n()
const localePath = useLocalePath()
</script>

<template>
  <article>
    <BaseHero :title="title" :lead="lead">
      <div v-if="author || datePublished" class="text-sm text-indigo-100">
        <template v-if="author">
          {{ $t('article.by', 'By') }}
          <NuxtLink :to="localePath('/about')" class="font-medium text-white underline underline-offset-4">{{ author }}</NuxtLink>
        </template>
        <span v-if="author && datePublished" class="mx-2">·</span>
        <time v-if="datePublished" :datetime="datePublished">
          {{ new Date(datePublished).toLocaleDateString(locale, { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }) }}
        </time>
      </div>
    </BaseHero>
    <div class="mx-auto max-w-3xl px-5 py-10 text-dark md:py-14">
      <slot />
    </div>
  </article>
  <section class="border-t border-light/30 bg-slate-50 px-5 py-10 md:py-14">
    <div class="mx-auto max-w-6xl">
      <div class="flex flex-wrap items-center justify-between gap-4">
        <h2 v-if="$slots.related" class="text-2xl text-dark">{{ relatedTitle }}</h2>
        <NuxtLink :to="backTo" class="link text-sm">&larr; {{ backLabel }}</NuxtLink>
      </div>
      <div v-if="$slots.related" class="mt-6 grid gap-5 lg:grid-cols-3">
        <slot name="related" />
      </div>
    </div>
  </section>
</template>
