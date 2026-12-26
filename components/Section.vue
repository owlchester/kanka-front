<script setup lang="ts">
defineProps<{ id?: string, css?: string, align?: string, tinted?: boolean }>()
</script>

<template>
  <section :id="id" :class="{ 'bg-indigo-50/60': tinted }">
    <div
      class="mx-auto flex max-w-7xl flex-col gap-10 px-5 py-12 text-dark lg:py-16"
      :class="[align === 'left' ? 'text-left' : 'text-center', css]"
    >
      <slot />
    </div>
  </section>
</template>
