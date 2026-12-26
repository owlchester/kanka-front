<script setup lang="ts">
const props = defineProps<{ id: string, q: string }>()
const expanded = ref(false)
const copied = ref(false)

const route = useRoute()
function openLinkedQuestion() {
  if (route.hash === '#' + props.id) expanded.value = true
}
onMounted(openLinkedQuestion)
watch(() => route.hash, openLinkedQuestion)

async function copyLink() {
  const url = new URL(window.location.href)
  url.hash = props.id
  url.search = ''
  try {
    await navigator.clipboard.writeText(url.href)
    copied.value = true
  } catch {
    // Leave the permalink in the address bar if clipboard access is unavailable.
    window.location.hash = props.id
  }
}
</script>

<template>
  <div :id="id" class="qa text-dark">
    <button
      type="button"
      class="flex w-full items-center justify-between gap-4 text-left text-nav hover:text-purple"
      :aria-expanded="expanded"
      @click="expanded = !expanded; copied = false"
    >
      {{ q }}
      <IconsPlus aria-hidden="true" class="shrink-0 text-purple motion-safe:transition-transform" :class="{ 'rotate-45': expanded }" css="size-8" />
    </button>
    <div class="grid motion-safe:transition-[grid-template-rows] motion-safe:duration-200" :class="expanded ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'" :inert="!expanded">
      <div class="overflow-hidden">
        <div class="flex items-start gap-3 pt-4 leading-relaxed">
          <button type="button" class="shrink-0 text-purple" :aria-label="$t('preview.copyLink')" @click="copyLink">
            <i class="fa-solid" :class="copied ? 'fa-check' : 'fa-link'" aria-hidden="true" />
          </button>
          <div class="min-w-0 grow break-words"><slot /></div>
        </div>
      </div>
    </div>
  </div>
</template>
