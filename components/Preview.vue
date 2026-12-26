<template>
    <figure v-bind:class="previewClass()">
      <NuxtPicture
          v-if="asset"
          :src="'/' + url"
          :alt="alt"
          sizes="(max-width: 768px) 100vw, 768px"
          densities="1 2"
          :loading="preload ? 'eager' : 'lazy'"
          :preload="preload"
          :width="width"
          :height="height"
          class="max-w-full rounded-lg cursor-pointer overflow-hidden"
          @click="showFullscreen = true"
      />
      <img
          v-else
          v-bind:src="imageSource()"
          v-bind:alt="alt"
          loading="lazy"
          class="max-h-96 mx-auto rounded shadow-lg cursor-pointer"
          @click="showFullscreen = true"
      />
      <figcaption class="text-slate-600 text-sm text-center">
        <slot />
      </figcaption>
    </figure>

    <div v-if="showFullscreen" class="fixed inset-0 bg-black bg-opacity-80 z-50 flex items-center justify-center cursor-pointer" @click="showFullscreen = false">
      <div class="max-w-full max-h-full p-4">
        <NuxtImg
            v-if="asset"
            :src="'/' + url"
            :alt="alt"
            loading="lazy"
            class="max-h-screen max-w-full object-contain"
        />
        <img
            v-else
            loading="lazy"
            v-bind:src="imageSource()"
            v-bind:alt="alt"
            class="max-h-screen max-w-full object-contain"
        />
      </div>
    </div>
</template>

<script>
export default {
  props: {
    css: String,
    url: String,
    alt: String,
    width: { type: Number, default: undefined },
    height: { type: Number, default: undefined },
    asset: {
      type: Boolean,
      default: false,
    },
    preload: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      showFullscreen: false
    }
  },
  methods: {
    previewClass() {
      let base = 'w-full max-w-3xl mx-auto p-2 flex flex-col gap-3 overflow-hidden justify-center items-center align-center';
      return this.css ? base + ' ' + this.css : base;
    },

    imageSource() {
      let base = 'https://cdn-app.kanka.io/images/';
      return base + this.url;
    },
    handleEscKey(event) {
      if (event.key === 'Escape') {
        this.showFullscreen = false;
      }
    }
  },
  watch: {
    showFullscreen(newValue) {
      if (newValue) {
        window.addEventListener('keydown', this.handleEscKey);
        document.body.style.overflow = 'hidden';
      } else {
        window.removeEventListener('keydown', this.handleEscKey);
        document.body.style.overflow = '';
      }
    }
  },
  beforeUnmount() {
    window.removeEventListener('keydown', this.handleEscKey);
    document.body.style.overflow = '';
  }
}
</script>
