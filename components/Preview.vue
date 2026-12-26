<script setup lang="ts">
const props = defineProps<{
  css?: string
  url: string
  alt?: string
  width?: number
  height?: number
  asset?: boolean
  preload?: boolean
  thumbnail?: boolean
}>()

const source = computed(() => props.asset ? '/' + props.url : 'https://cdn-app.kanka.io/images/' + props.url)
const img = useImage()
const enlargedSource = computed(() => {
  if (!props.asset) return source.value
  const sizes = img.getSizes(source.value, {
    sizes: '(max-width: 768px) 100vw, 768px',
    densities: '1 2',
    modifiers: {
      format: 'webp',
      ...(props.width && props.height ? { width: props.width, height: props.height } : {}),
    },
  })
  const entries = sizes.srcset
    .split(',')
    .map(part => part.trim().split(/\s+/)[0])
    .filter(Boolean)
  return entries.at(-1) || sizes.src
})
const dialog = ref<HTMLDialogElement>()
const enlarged = ref(false)

function zoom() {
  enlarged.value = true
  dialog.value?.showModal()
}
</script>

<template>
  <figure class="mx-auto flex w-full min-w-0 max-w-3xl flex-col items-center justify-center gap-4" :class="[css, thumbnail ? 'thumbnail' : 'p-2']">
    <button
      type="button"
      class="preview group relative max-w-full cursor-zoom-in rounded-xl focus-visible:outline-blue focus-visible:outline-offset-4"
      :class="{ devices: url.endsWith('devices-preview-hd.png') }"
      aria-haspopup="dialog"
      @click="zoom"
    >
      <span class="sr-only">{{ $t('preview.zoom') }}</span>
      <NuxtPicture
        v-if="asset"
        :src="source"
        :alt="alt"
        sizes="(max-width: 768px) 100vw, 768px"
        densities="1 2"
        :loading="preload ? 'eager' : 'lazy'"
        :preload="preload"
        :width="width"
        :height="height"
        class="block overflow-hidden rounded-xl"
      />
      <img v-else :src="source" :alt="alt" loading="lazy" class="max-h-96 rounded-xl" />
      <span class="absolute bottom-3 right-3 grid size-9 place-items-center rounded-full bg-dark/90 text-white shadow-lg motion-safe:transition-opacity"
        :class="{ 'opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100': !thumbnail }"
      >
        <i class="fa-solid fa-magnifying-glass-plus" aria-hidden="true" />
      </span>
    </button>
    <figcaption v-if="$slots.default" class="text-center text-sm text-slate-600">
      <slot />
    </figcaption>
    <dialog
      ref="dialog"
      class="m-auto max-h-none max-w-none cursor-zoom-out bg-transparent p-0 backdrop:bg-slate-950/90"
      :aria-label="alt || $t('preview.zoom')"
      @click="dialog?.close()"
      @close="enlarged = false"
    >
      <button type="button" class="fixed right-3 top-3 grid size-11 place-items-center rounded-full bg-dark text-white shadow" :aria-label="$t('preview.close')">
        <i class="fa-solid fa-xmark" aria-hidden="true" />
      </button>
      <img v-if="enlarged" :src="enlargedSource" :alt="alt" class="max-h-[90dvh] max-w-[96vw] rounded-lg object-contain" />
    </dialog>
  </figure>
</template>

<style scoped>
.preview {
  box-shadow: 0 0 0 1px #112b6b17, 0 6px 12px -6px #112b6b29, 0 16px 42px -14px #554cd74d;
}
.thumbnail {
  @apply border-b border-light/40 bg-indigo-50;
}
.thumbnail .preview {
  @apply aspect-[2/1] w-full overflow-hidden rounded-none shadow-none outline-offset-[-3px];
}
.thumbnail picture,
.thumbnail picture :deep(img) {
  @apply h-full w-full rounded-none object-cover;
}
.devices {
  box-shadow: none;
  filter: drop-shadow(0 12px 16px #40479e24);
}
:global(html:has(dialog[open])) {
  overflow: hidden;
}
@media (prefers-reduced-motion: no-preference) {
  .thumbnail picture {
    transition: transform 250ms ease;
  }
  .thumbnail .preview:hover picture {
    transform: scale(1.04);
  }
  dialog[open] {
    animation: zoom-in 180ms ease-out;
  }
  @keyframes zoom-in {
    from { opacity: 0; transform: scale(.97); }
  }
}
</style>
