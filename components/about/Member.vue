<script setup lang="ts">
defineProps<{
  img: string
  member: string
  role: string
  experience?: string
  bio?: string[]
  compact?: boolean
}>()

const expanded = ref(false)
</script>

<template>
  <article
    v-if="compact"
    class="mx-auto flex w-full max-w-xl flex-col items-center gap-5 rounded-2xl border border-light/50 bg-white p-5 text-center shadow-sm sm:flex-row sm:px-7 sm:py-5 sm:text-left"
  >
    <NuxtImg
      :src="img"
      :alt="member"
      width="176"
      height="176"
      sizes="96px"
      densities="1 2"
      format="webp"
      loading="lazy"
      class="member-img size-24 shrink-0 rounded-2xl object-cover object-[50%_35%] shadow-sm ring-2 ring-indigo-100"
    />
    <div class="flex min-w-0 flex-col items-center gap-1.5 sm:items-start">
      <div class="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
        <h3 class="text-dark">{{ member }}</h3>
        <span class="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-purple">{{ role }}</span>
      </div>
      <p v-if="experience" class="inline-flex items-center gap-1.5 text-sm text-dark/80">
        <i class="fa-solid fa-paw text-xs text-purple" aria-hidden="true" />
        {{ experience }}
      </p>
    </div>
  </article>

  <article
    v-else
    class="flex flex-col gap-5 rounded-2xl border border-light/50 bg-white p-6 text-left shadow-sm sm:p-8"
  >
    <div class="flex flex-col items-center gap-5 text-center sm:flex-row sm:text-left">
      <NuxtImg
        :src="img"
        :alt="member"
        width="256"
        height="256"
        sizes="128px"
        densities="1 2"
        format="webp"
        class="member-img size-28 shrink-0 rounded-2xl object-cover shadow-sm ring-2 ring-indigo-100 sm:size-32"
      />
      <div class="flex min-w-0 flex-col items-center gap-1.5 sm:items-start">
        <h3 class="text-dark">{{ member }}</h3>
        <p class="font-medium text-purple">{{ role }}</p>
        <span
          v-if="experience"
          class="mt-1 inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-purple"
        >
          <i class="fa-solid fa-dice-d20 text-[11px]" aria-hidden="true" />
          {{ experience }}
        </span>
      </div>
    </div>

    <div
      v-if="bio?.length"
      class="flex flex-col border-t border-light/30 pt-5 text-sm leading-relaxed text-dark/85 sm:text-[15px]"
    >
      <p>{{ bio[0] }}</p>

      <div
        v-if="bio.length > 1"
        class="grid motion-safe:transition-[grid-template-rows] motion-safe:duration-300"
        :class="expanded ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'"
        :inert="!expanded"
      >
        <div class="overflow-hidden">
          <div class="flex flex-col gap-3 pt-3">
            <p v-for="(paragraph, i) in bio.slice(1)" :key="i">{{ paragraph }}</p>
          </div>
        </div>
      </div>

      <button
        v-if="bio.length > 1"
        type="button"
        class="group mt-4 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-purple focus-visible:outline-blue"
        :aria-expanded="expanded"
        @click="expanded = !expanded"
      >
        <span class="group-hover:underline group-hover:underline-offset-4">{{ expanded ? $t('about.readLess') : $t('about.readMore') }}</span>
        <i
          class="fa-solid fa-chevron-down text-xs motion-safe:transition-transform motion-safe:duration-200"
          :class="{ 'rotate-180': expanded }"
          aria-hidden="true"
        />
      </button>
    </div>
  </article>
</template>

<style scoped>
@media (prefers-reduced-motion: no-preference) {
  @keyframes wobble {
    0%, 100% { transform: rotate(0deg); }
    25% { transform: rotate(-4deg); }
    75% { transform: rotate(4deg); }
  }

  .member-img:hover {
    animation: wobble 0.4s ease-in-out;
  }
}
</style>
