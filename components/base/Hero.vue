<script setup lang="ts">
defineProps<{
  title: string
  lead?: string
  trailing?: string
  big?: boolean
  video?: boolean
}>()
</script>

<template>
  <div class="hero bg-purple px-5 text-center text-white" :class="big ? 'py-12 lg:py-24' : 'py-10 lg:py-16'">
    <div class="mx-auto flex max-w-7xl flex-col items-center justify-center gap-10 xl:flex-row xl:gap-16">
      <div class="flex min-w-0 max-w-5xl flex-col items-center gap-5">
        <h1>{{ title }}</h1>
        <p v-if="lead" class="max-w-3xl text-pretty text-indigo-50 md:text-lg md:leading-relaxed">{{ lead }}</p>
        <p v-if="trailing" class="max-w-3xl text-pretty text-indigo-50">{{ trailing }}</p>
        <slot />
      </div>
      <div v-if="video" class="flex w-full max-w-lg shrink-0 flex-col gap-4">
        <YoutubeEmbed video-id="hoXHTKjobek" :title="$t('index.hero.videoTitle', 'Kanka — Worldbuilding & RPG Campaign Manager')" />
        <span class="text-xs italic">{{ $t('index.hero.videoCaption') }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.hero {
  background-image: url('/images/ridgeline.svg'), linear-gradient(115deg, #29397f, #484da9 60%, #373d89);
  background-position: center bottom;
  background-repeat: no-repeat;
  background-size: 100% min(10vw, 11rem), cover;
}

.hero :deep(.btn-round) {
  @apply bg-white text-purple font-bold shadow-sm hover:bg-indigo-50 focus-visible:bg-indigo-50;
}
</style>
