<template>
  <Html :lang="$i18n.locale" />
  <a href="#main-content" class="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-black">
    {{ $t('nav.skipToContent', 'Skip to content') }}
  </a>
  <BaseHeader>
    <nav class="flex items-center justify-between gap-4 lg:gap-16 xl:gap-20 h-20 md:h-24 px-5 max-w-7xl mx-auto">
      <img
        src="https://th.kanka.io/d4ZF6X-TrBX2HwsAYM_fNo8W2PA=/103x103/smart/src/app/logos/logo.png"
        title="Kanka logo"
        alt="Kanka"
        class="w-14 md:w-[72px]"
        width="103"
        height="103"
      />

      <div class="gap-8 xl:gap-12 items-center grow hidden lg:flex">
        <a href="#features" class="link text-nav">{{ $t('nav.features') }}</a>
        <a href="#pricing" class="link text-nav">{{ $t('nav.pricing') }}</a>
      </div>

      <div class="gap-2.5 items-center hidden lg:flex">
        <a :href="`${runtimeConfig.app}/login`" rel="nofollow" class="btn-login transition-colors duration-200">{{ $t('nav.signin') }}</a>
        <a :href="navRegisterUrl" rel="nofollow" class="btn-register transition-colors duration-200" @click="trackRegisterClick(`${pageSlug}_nav`)">{{ $t('nav.register') }}</a>
      </div>

      <a
        :href="navMobileRegisterUrl"
        rel="nofollow"
        class="btn-register mobile-register ml-auto lg:hidden"
        @click="trackRegisterClick(`${pageSlug}_nav_mobile`)"
      >{{ $t('nav.register') }}</a>
      <button type="button" class="h-11 w-11 lg:hidden" :aria-label="$t('nav.menu')" :aria-expanded="open" @click="toggle()">
        <i class="fa-regular fa-bars text-3xl text-purple cursor-pointer" v-if="!open"></i>
        <i class="fa-regular fa-times text-3xl text-purple cursor-pointer" v-else></i>
      </button>

      <div class="fixed top-0 bottom-0 left-0 right-0 px-5 w-full bg-white overflow-y-auto z-50" v-if="open">
        <div class="h-20 md:h-24 flex justify-end items-center">
          <button type="button" class="h-11 w-11" :aria-label="$t('nav.closeMenu')" @click="closeSidebar()">
            <i class="fa-regular fa-times text-3xl text-purple" aria-hidden="true"></i>
          </button>
        </div>
        <div class="px-3 flex flex-col gap-6 items-center text-center">
          <a href="#features" class="link text-nav" @click="closeSidebar()">{{ $t('nav.features') }}</a>
          <a href="#pricing" class="link text-nav" @click="closeSidebar()">{{ $t('nav.pricing') }}</a>
          <a :href="`${runtimeConfig.app}/login`" rel="nofollow" class="btn-login transition-colors duration-200">{{ $t('nav.signin') }}</a>
          <a :href="navMobileRegisterUrl" rel="nofollow" class="btn-register transition-colors duration-200" @click="trackRegisterClick(`${pageSlug}_nav_mobile`)">{{ $t('nav.register') }}</a>
        </div>
      </div>
    </nav>
  </BaseHeader>
  <main id="main-content">
    <slot />
  </main>
  <BaseFooter />
</template>

<script setup lang="ts">
const runtimeConfig = useRuntimeConfig().public
const route = useRoute()
const pageSlug = computed(() => {
  const clean = route.path.replace(/^\/(fr|de|es|pt-BR)(?=\/|$)/, '').replace(/^\/+/, '').replace(/-/g, '_')
  return clean || 'marketing'
})
const navRegisterUrl = useRegisterUrl(`${pageSlug.value}_nav`)
const navMobileRegisterUrl = useRegisterUrl(`${pageSlug.value}_nav_mobile`)
const open = ref(false)

const toggle = () => {
  open.value = !open.value
  if (open.value) {
    document.body.classList.add('overflow-hidden', 'h-screen')
  } else {
    document.body.classList.remove('overflow-hidden', 'h-screen')
  }
}

const closeSidebar = () => {
  open.value = false
  document.body.classList.remove('overflow-hidden', 'h-screen')
}
</script>
