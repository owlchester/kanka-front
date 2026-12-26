<script setup lang="ts">
const props = defineProps<{ source?: string }>()
const registerUrl = props.source ? useRegisterUrl(props.source) : undefined
</script>

<template>
  <section class="registration bg-purple px-5 pt-14 pb-20 text-center text-white md:pt-20">
    <div class="mx-auto flex max-w-3xl flex-col items-center gap-5">
      <template v-if="source">
        <h2>{{ $t('index.register.title') }}</h2>
        <a :href="registerUrl" rel="nofollow" class="btn-round rounded-full" @click="trackRegisterClick(source)">
          {{ $t('index.register.cta') }}
        </a>
      </template>
      <slot v-else />
    </div>
  </section>
</template>

<style scoped>
.registration {
  background-image: url('/images/valley.svg'), radial-gradient(ellipse at 50% 115%, #8279d0, #43469c 55%, #262f73);
  background-size: 100% min(19.45vw, 18rem), cover;
  background-repeat: no-repeat;
  background-position: center bottom;
}
.registration :deep(h2) {
  @apply text-white;
}
.registration :deep(.btn-round) {
  @apply inline-flex items-center justify-center text-balance bg-white px-5 py-4 sm:px-7 font-bold text-purple shadow-lg hover:bg-indigo-50;
}
.registration :deep(a:not(.btn-round)) {
  @apply text-indigo-100 underline underline-offset-4 hover:text-white;
}
</style>
