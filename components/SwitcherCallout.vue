<template>
  <div class="my-8 rounded-xl border border-purple/25 bg-purple/5 p-6 sm:p-8 flex flex-col gap-4 text-left">
    <div class="flex flex-wrap items-center gap-2">
      <span class="inline-block rounded-full bg-purple text-white text-xs font-semibold uppercase tracking-wide px-3 py-1">
        {{ $t('switcherCallout.badge', 'Free importer included') }}
      </span>
      <h3 class="text-purple font-bold text-xl">
        {{ title }}
      </h3>
    </div>
    <p class="text-dark">
      {{ body }}
    </p>
    <ul class="list-disc ml-5 text-sm sm:text-base text-dark flex flex-col gap-1.5">
      <li>{{ $t('switcherCallout.b1', 'Import Markdown files and CSV spreadsheets for free on the Kobold plan — no paywall.') }}</li>
      <li>{{ $t('switcherCallout.b2', 'Keep your worlds private by default with granular player permissions from day one.') }}</li>
      <li>{{ $t('switcherCallout.b3', 'Full campaign export anytime, so you never trade one lock-in for another.') }}</li>
    </ul>
    <div class="pt-2 flex flex-wrap items-center gap-4">
      <a
        :href="registerUrl"
        rel="nofollow"
        class="btn-round rounded-full"
        @click="trackRegisterClick(tracking)"
      >
        {{ cta || $t('switcherCallout.cta', 'Import your world free in Kanka') }}
      </a>
      <NuxtLink :to="localePath('/pricing')" class="link text-sm font-medium">
        {{ $t('switcherCallout.seePricing', 'Compare free vs paid plans') }} &rarr;
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  title: string
  body: string
  tracking: string
  cta?: string
}>()

const localePath = useLocalePath()
const registerUrl = useRegisterUrl(props.tracking)
</script>
