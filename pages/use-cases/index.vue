<script setup lang="ts">
const { locale } = useI18n()
const contentLocale = locale.value.toLowerCase()
const localePath = useLocalePath()
const registerUrl = useRegisterUrl('use_cases_index')
const contentPath = (path: string) => {
    const prefix = `/${contentLocale}`
    return localePath(path.startsWith(`${prefix}/`) ? path.slice(prefix.length) : path)
}

const { data: articles } = await useAsyncData(`use-cases-${locale.value}`, () =>
    queryCollection('useCase')
        .where('path', 'like', `/${contentLocale}/use-cases/%`)
        .all()
)

useSeo({
    title: 'Find Your Way to Use Kanka',
    description: 'Kanka fits the way you already work. Discover how game masters, writers, world builders, players, and creators use it to bring their worlds to life.',
    path: '/use-cases',
    schemas: [
        {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
                { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://kanka.io" },
                { "@type": "ListItem", "position": 2, "name": "Use Cases", "item": "https://kanka.io/use-cases" },
            ]
        },
    ],
})
</script>

<template>
    <BaseHero
        :title="$t('useCasesIndex.title')"
        :lead="$t('useCasesIndex.lead')" />

    <Section tinted>
        <div v-if="articles?.length" class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            <ArticleCard
                v-for="article in articles"
                :key="article.path"
                :to="contentPath(article.path)"
                :title="article.target"
                :description="article.persona"
                :label="$t('useCasesIndex.readUseCase')"
            />
        </div>
        <p v-else>{{ $t('useCasesIndex.noResults') }}</p>
    </Section>

    <RegistrationBanner id="register">
        <h2>{{ $t('index.register.title') }}</h2>
        <p>
            <a :href="registerUrl" rel="nofollow" class="btn-round rounded-full" @click="trackRegisterClick('use_cases_index')">
                {{ $t('index.register.cta') }}
            </a>
        </p>
    </RegistrationBanner>
</template>
