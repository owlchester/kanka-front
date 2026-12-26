<template>
    <nav
        class="flex items-center justify-between gap-4 xl:gap-10 h-20 md:h-24 px-5 max-w-7xl mx-auto"
    >
        <NuxtLink :to="localePath('/')" class="shrink-0" @click="closeSidebar()">
            <img
                src="https://th.kanka.io/d4ZF6X-TrBX2HwsAYM_fNo8W2PA=/103x103/smart/src/app/logos/logo.png"
                title="Kanka logo"
                alt="Kanka"
                class="w-14 md:w-[72px]"
                width="103"
                height="103"
            />
        </NuxtLink>
        <div class="gap-4 xl:gap-8 items-center grow hidden min-[1200px]:flex">
            <NuxtLink
                :to="localePath('/features')"
                class="link text-nav whitespace-nowrap"
                @click="closeSidebar()"
            >
                {{ $t('nav.features') }}
            </NuxtLink>
            <NuxtLink
                :to="localePath('/pricing')"
                class="link text-nav whitespace-nowrap"
                @click="closeSidebar()"
            >
                {{ $t('nav.pricing') }}
            </NuxtLink>
            <NuxtLink
                :to="localePath('/campaigns')"
                class="link text-nav whitespace-nowrap"
                @click="closeSidebar()"
            >
                {{ $t('nav.campaigns') }}
            </NuxtLink>
            <NuxtLink :to="localePath('/about')" class="link text-nav whitespace-nowrap" @click="closeSidebar()">
                {{ $t('nav.about') }}
            </NuxtLink>
            <div class="relative group">
                <button type="button" class="link text-nav whitespace-nowrap flex items-center gap-1.5 py-2">
                    {{ $t('nav.resources', 'Resources') }}
                    <i class="fa-regular fa-chevron-down text-xs"></i>
                </button>
                <div class="hidden group-hover:block group-focus-within:block absolute left-0 top-full w-64 rounded-xl bg-white shadow-lg border border-light/40 p-3 z-50">
                    <div class="flex flex-col gap-1.5 text-sm">
                        <NuxtLink :to="localePath('/kanka-vs-worldanvil')" class="link px-3 py-1.5 rounded hover:bg-purple/5" @click="closeSidebar()">
                            {{ $t('comparisonCommon.vsWorldAnvil', 'Kanka vs World Anvil') }}
                        </NuxtLink>
                        <NuxtLink :to="localePath('/kanka-vs-legendkeeper')" class="link px-3 py-1.5 rounded hover:bg-purple/5" @click="closeSidebar()">
                            {{ $t('comparisonCommon.vsLegendKeeper', 'Kanka vs LegendKeeper') }}
                        </NuxtLink>
                        <NuxtLink :to="localePath('/kanka-vs-obsidian')" class="link px-3 py-1.5 rounded hover:bg-purple/5" @click="closeSidebar()">
                            {{ $t('comparisonCommon.vsObsidian', 'Kanka vs Obsidian') }}
                        </NuxtLink>
                        <NuxtLink :to="localePath('/kanka-vs-notion')" class="link px-3 py-1.5 rounded hover:bg-purple/5" @click="closeSidebar()">
                            {{ $t('comparisonCommon.vsNotion', 'Kanka vs Notion') }}
                        </NuxtLink>
                        <NuxtLink :to="localePath('/kanka-foundry-vtt-roll20')" class="link px-3 py-1.5 rounded hover:bg-purple/5" @click="closeSidebar()">
                            {{ $t('comparisonCommon.vttCompanion', 'Kanka + Foundry VTT & Roll20') }}
                        </NuxtLink>
                        <hr class="my-1 border-light/40" />
                        <NuxtLink :to="localePath('/mcp')" class="link px-3 py-1.5 rounded hover:bg-purple/5" @click="closeSidebar()">
                            {{ $t('nav.mcp', 'MCP Server') }}
                        </NuxtLink>
                        <NuxtLink :to="localePath('/learn')" class="link px-3 py-1.5 rounded hover:bg-purple/5" @click="closeSidebar()">
                            {{ $t('footer.resources.learn') }}
                        </NuxtLink>
                        <NuxtLink :to="localePath('/worldbuilding-guides')" class="link px-3 py-1.5 rounded hover:bg-purple/5" @click="closeSidebar()">
                            {{ $t('footer.resources.guidesTitle') }}
                        </NuxtLink>
                        <NuxtLink :to="localePath('/use-cases')" class="link px-3 py-1.5 rounded hover:bg-purple/5" @click="closeSidebar()">
                            {{ $t('nav.useCases', 'Use Cases') }}
                        </NuxtLink>
                        <NuxtLink :to="localePath('/kb')" class="link px-3 py-1.5 rounded hover:bg-purple/5" @click="closeSidebar()">
                            {{ $t('footer.resources.kb') }}
                        </NuxtLink>
                        <a href="https://blog.kanka.io" class="link px-3 py-1.5 rounded hover:bg-purple/5" @click="closeSidebar()">
                            {{ $t('footer.resources.blog') }}
                        </a>
                    </div>
                </div>
            </div>
        </div>

        <div class="gap-2.5 items-center hidden min-[1200px]:flex shrink-0">
            <div class="relative group mr-1">
                <button
                    type="button"
                    class="link text-sm font-medium uppercase whitespace-nowrap flex items-center gap-1 px-2 py-2"
                    :aria-label="$t('nav.language', 'Change language')"
                >
                    <i class="fa-solid fa-globe text-base" aria-hidden="true"></i>
                    <span>{{ locale }}</span>
                    <i class="fa-regular fa-chevron-down text-xs" aria-hidden="true"></i>
                </button>
                <div class="hidden group-hover:block group-focus-within:block absolute right-0 top-full w-44 rounded-xl bg-white shadow-lg border border-light/40 p-2 z-50">
                    <div class="flex flex-col gap-1 text-sm">
                        <NuxtLink
                            v-for="loc in localeObjects"
                            :key="loc.code"
                            :to="localeSwitchTarget(loc.code)"
                            class="link px-3 py-1.5 rounded hover:bg-purple/5 flex items-center justify-between"
                            :class="loc.code === locale ? 'font-bold text-purple bg-purple/5' : ''"
                            @click="closeSidebar()"
                        >
                            <span>{{ loc.name }}</span>
                        </NuxtLink>
                    </div>
                </div>
            </div>
            <a
                :href="`${runtimeConfig.app}/login`"
                rel="nofollow"
                class="btn-login whitespace-nowrap transition-colors duration-200"
                >{{ $t('nav.signin') }}</a
            >
            <a
                :href="navRegisterUrl"
                rel="nofollow"
                class="btn-register whitespace-nowrap transition-colors duration-200"
                @click="trackRegisterClick('nav')"
                >{{ $t('nav.register') }}</a
            >
        </div>
        <a
            :href="navMobileRegisterUrl"
            rel="nofollow"
            class="btn-register ml-auto hidden sm:block min-[1200px]:hidden"
            @click="trackRegisterClick('nav_mobile')"
        >{{ $t('nav.register') }}</a>
        <button
            type="button"
            class="h-11 w-11 min-[1200px]:hidden"
            :aria-label="$t('nav.menu')"
            :aria-expanded="open"
            @click="toggle()"
        >
            <i
                class="fa-regular fa-bars text-3xl text-purple cursor-pointer"
                v-if="!open"
            ></i>
            <i
                class="fa-regular fa-times text-3xl text-purple cursor-pointer"
                v-else
            ></i>
        </button>
        <div
            class="fixed top-0 bottom-0 left-0 right-0 px-5 w-full bg-white overflow-y-auto z-50"
            v-if="open"
        >
            <div class="h-20 md:h-24 flex justify-end items-center">
                <button type="button" class="h-11 w-11" :aria-label="$t('nav.closeMenu')" @click="closeSidebar()">
                    <i class="fa-regular fa-times text-3xl text-purple" aria-hidden="true"></i>
                </button>
            </div>
            <div class="px-3 flex flex-col gap-6 items-center text-center">
                <NuxtLink :to="localePath('/')" class="link text-nav" @click="closeSidebar()">
                    {{ $t('nav.home') }}
                </NuxtLink>
                <NuxtLink
                    :to="localePath('/features')"
                    class="link text-nav"
                    @click="closeSidebar()"
                >
                    {{ $t('nav.features') }}
                </NuxtLink>
                <NuxtLink
                    :to="localePath('/pricing')"
                    class="link text-nav"
                    @click="closeSidebar()"
                >
                    {{ $t('nav.pricing') }}
                </NuxtLink>
                <NuxtLink
                    :to="localePath('/campaigns')"
                    class="link text-nav"
                    @click="closeSidebar()"
                >
                    {{ $t('nav.campaigns') }}
                </NuxtLink>
                <NuxtLink
                    :to="localePath('/about')"
                    class="link text-nav"
                    @click="closeSidebar()"
                >
                    {{ $t('nav.about') }}
                </NuxtLink>
                <NuxtLink
                    :to="localePath('/use-cases')"
                    class="link text-nav"
                    @click="closeSidebar()"
                >
                    {{ $t('nav.useCases', 'Use Cases') }}
                </NuxtLink>
                <NuxtLink
                    :to="localePath('/worldbuilding-guides')"
                    class="link text-nav"
                    @click="closeSidebar()"
                >
                    {{ $t('nav.guides', 'Worldbuilding Guides') }}
                </NuxtLink>
                <NuxtLink
                    :to="localePath('/learn')"
                    class="link text-nav"
                    @click="closeSidebar()"
                >
                    {{ $t('nav.learn', 'Learning Hub') }}
                </NuxtLink>

                <div class="flex flex-wrap justify-center gap-2 pt-2">
                    <NuxtLink
                        v-for="loc in localeObjects"
                        :key="loc.code"
                        :to="localeSwitchTarget(loc.code)"
                        class="px-3 py-1 rounded-full text-sm border"
                        :class="loc.code === locale ? 'bg-purple text-white border-purple' : 'border-light/50 text-dark'"
                        @click="closeSidebar()"
                    >
                        {{ loc.name }}
                    </NuxtLink>
                </div>

                <a
                    :href="`${runtimeConfig.app}/login`"
                    rel="nofollow"
                    class="btn-login transition-colors duration-200"
                    >{{ $t('nav.signin') }}</a
                >
                <a
                    :href="navMobileRegisterUrl"
                    rel="nofollow"
                    class="btn-register transition-colors duration-200"
                    @click="trackRegisterClick('nav_mobile')"
                    >{{ $t('nav.register') }}</a
                >
            </div>
        </div>
    </nav>
</template>
<script setup lang="ts">
const { locale, locales } = useI18n()
const route = useRoute()
const localePath = useLocalePath()
const switchLocalePath = useSwitchLocalePath()
const UNTRANSLATED_PATHS = new Set(['/privacy-policy', '/terms-and-conditions'])
const localeSwitchTarget = (code: string) => {
  if (UNTRANSLATED_PATHS.has(route.path)) {
    return localePath('/', code as any)
  }
  return switchLocalePath(code as any) || localePath('/', code as any)
}
const localeObjects = computed(() =>
  (locales.value as Array<{ code: string; name?: string }>).map(l => ({
    code: l.code,
    name: l.name ?? l.code,
  }))
)
const runtimeConfig = useRuntimeConfig().public
const navRegisterUrl = useRegisterUrl('nav')
const navMobileRegisterUrl = useRegisterUrl('nav_mobile')
const open = ref(false);

const toggle = () => {
  open.value = !open.value;
  if (open.value) {
    document.body.classList.add("overflow-hidden", "h-screen");
  } else {
    document.body.classList.remove("overflow-hidden", "h-screen");
  }
}

const closeSidebar = () => {
    open.value = false;
    document.body.classList.remove("overflow-hidden", "h-screen");
}
</script>
