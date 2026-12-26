<script setup lang="ts">
const { locale } = useI18n()
const contentLocale = locale.value.toLowerCase()
const localePath = useLocalePath()
const registerUrl = useRegisterUrl('guides_index')
const contentPath = (path: string) => {
    const prefix = `/${contentLocale}`
    return localePath(path.startsWith(`${prefix}/`) ? path.slice(prefix.length) : path)
}

const { data: articles } = await useAsyncData(`guides-${locale.value}`, () =>
    queryCollection('guides')
        .where('path', 'like', `/${contentLocale}/worldbuilding-guides/%`)
        .all()
)

useSeo({
    title: 'Worldbuilding Guides - Kanka',
    description: 'Guides to help you start and grow your worldbuilding projects.',
    path: '/worldbuilding-guides',
    schemas: [
        {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
                { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://kanka.io" },
                { "@type": "ListItem", "position": 2, "name": "Worldbuilding Guides", "item": "https://kanka.io/worldbuilding-guides" },
            ]
        },
    ],
})
</script>

<template>
    <BaseHero :title="$t('guidesIndex.title')" :lead="$t('guidesIndex.lead')" />

    <Section tinted>
        <div v-if="articles?.length" class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            <ArticleCard
                v-for="article in articles"
                :key="article.path"
                :to="contentPath(article.path)"
                :title="article.title"
                :description="article.description"
                :label="$t('guidesIndex.readGuide')"
            />
        </div>
        <p v-else>{{ $t('guidesIndex.noResults') }}</p>
    </Section>

    <RegistrationBanner id="register">
        <h2>{{ $t('guidesIndex.ctaTitle', 'Ready to build your world?') }}</h2>
        <p class="lg:max-w-xl lg:mx-auto">{{ $t('guidesIndex.ctaBody', 'Organize your characters, locations, timelines, and maps in one free workspace.') }}</p>
        <p>
            <a :href="registerUrl" rel="nofollow" class="btn-round rounded-full" @click="trackRegisterClick('guides_index')">
                {{ $t('index.register.cta') }}
            </a>
        </p>
    </RegistrationBanner>
</template>
