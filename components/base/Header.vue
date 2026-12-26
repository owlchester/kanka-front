<script setup lang="ts">
const compact = ref(false)
function syncHeader() {
  compact.value = window.scrollY > 40
}

onMounted(() => {
  syncHeader()
  window.addEventListener('scroll', syncHeader, { passive: true })
})
onUnmounted(() => window.removeEventListener('scroll', syncHeader))
</script>

<template>
  <!-- Reserve the full height so the page stays put as the nav shrinks. -->
  <header class="pointer-events-none sticky top-0 z-40 h-20 md:h-24" role="banner">
    <div class="pointer-events-auto bg-white motion-safe:transition-shadow" :class="{ compact }">
      <slot />
    </div>
  </header>
</template>

<style scoped>
.compact {
  box-shadow: 0 1px 0 #112b6b12, 0 5px 20px #112b6b0d;
}
.compact :deep(nav) {
  height: 4rem;
}
.compact :deep(nav img) {
  width: 3rem;
}
@media (prefers-reduced-motion: no-preference) {
  header :deep(nav) {
    transition: height 180ms ease;
  }
  header :deep(nav img) {
    transition: width 180ms ease;
  }
}
</style>
