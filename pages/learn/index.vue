<script setup lang="ts">
const { locale } = useI18n()
const contentLocale = locale.value.toLowerCase()
const localePath = useLocalePath()
const registerUrl = useRegisterUrl('learn_index')
const contentPath = (path: string) => {
    const prefix = `/${contentLocale}`
    return localePath(path.startsWith(`${prefix}/`) ? path.slice(prefix.length) : path)
}

const { data: articles } = await useAsyncData(`learn-${locale.value}`, () =>
    queryCollection('learn')
        .where('path', 'like', `/${contentLocale}/learn/%`)
        .all()
)

useSeo({
    title: 'Learn - Kanka',
    description: 'Guides and articles to help you get the most out of Kanka.',
    path: '/learn',
    schemas: [
        {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
                { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://kanka.io" },
                { "@type": "ListItem", "position": 2, "name": "Learn", "item": "https://kanka.io/learn" },
            ]
        },
    ],
})
</script>

<template>
    <BaseHero :title="$t('learnIndex.title')" :lead="$t('learnIndex.lead')" />

    <Section>
        <div v-if="articles?.length" class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
            <div
                v-for="article in articles"
                :key="article.path"
                class="rounded border flex flex-col gap-3 p-4"
            >
                <NuxtLink :to="contentPath(article.path)" class="link">
                    <h2 class="text-purple">{{ article.title }}</h2>
                </NuxtLink>
                <p class="grow">{{ article.description }}</p>
                <NuxtLink :to="contentPath(article.path)" class="btn-round rounded-full">{{ $t('learnIndex.readArticle') }}</NuxtLink>
            </div>
        </div>
        <p v-else>{{ $t('learnIndex.noResults') }}</p>
    </Section>

    <Section id="register">
        <h2 class="text-purple">{{ $t('learnCta.title', 'Put this into practice in Kanka') }}</h2>
        <p class="lg:max-w-xl lg:mx-auto">{{ $t('learnCta.body', 'Create unlimited characters, locations, maps, timelines, and private GM notes — free forever, no credit card required.') }}</p>
        <p>
            <a :href="registerUrl" rel="nofollow" class="btn-round rounded-full" @click="trackRegisterClick('learn_index')">
                {{ $t('index.register.cta') }}
            </a>
        </p>
    </Section>
</template>
