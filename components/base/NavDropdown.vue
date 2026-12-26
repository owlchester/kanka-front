<script setup lang="ts">
defineProps<{ label?: string; buttonClass: string; panelClass: string }>()

const trigger = ref<HTMLButtonElement>()
const open = ref<'hover' | 'click' | null>(null)

function close() {
  open.value = null
}

function onPointerEnter(event: PointerEvent) {
  if (event.pointerType === 'mouse' && !open.value) open.value = 'hover'
}

function onPointerLeave(event: PointerEvent) {
  if (event.pointerType === 'mouse') close()
}

function onFocusOut(event: FocusEvent) {
  if (!(event.currentTarget as HTMLElement).contains(event.relatedTarget as Node | null)) close()
}

function onEscape() {
  if (!open.value) return
  close()
  trigger.value?.focus()
}
</script>

<template>
  <div
    class="relative"
    @pointerenter="onPointerEnter"
    @pointerleave="onPointerLeave"
    @focusout="onFocusOut"
    @keydown.esc="onEscape"
  >
    <button
      ref="trigger"
      type="button"
      class="link whitespace-nowrap flex items-center py-2"
      :class="buttonClass"
      :aria-label="label"
      :aria-expanded="!!open"
      @click="open = open === 'click' ? null : 'click'"
    >
      <slot name="trigger" />
      <i class="fa-regular fa-chevron-down text-xs" aria-hidden="true"></i>
    </button>
    <div
      v-show="open"
      class="absolute top-full z-50 max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-xl bg-white shadow-lg border border-light/40 text-sm flex flex-col"
      :class="panelClass"
      @click="close"
    >
      <slot />
    </div>
  </div>
</template>
