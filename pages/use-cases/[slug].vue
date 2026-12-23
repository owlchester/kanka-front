<script setup lang="ts">
const route = useRoute()
const slug = route.params.slug as string
const { locale } = useI18n()
const contentLocale = locale.value.toLowerCase()
const localePath = useLocalePath()
const contentPath = (path: string) => {
    const prefix = `/${contentLocale}`
    return localePath(path.startsWith(`${prefix}/`) ? path.slice(prefix.length) : path)
}

const path = `/${contentLocale}/use-cases/${slug}`

const { data: article } = await useAsyncData(`use-case-${slug}-${locale.value}`, () =>
    queryCollection('useCase').path(path).first()
)

if (!article.value) {
    setResponseStatus(useRequestEvent()!, 404)
}

const registerUrl = useRegisterUrl('use_case_' + (article.value?.tracking ?? ''))

const { data: related } = await useAsyncData(`use-case-related-${slug}-${locale.value}`, () =>
    queryCollection('useCase')
        .where('path', '!=', path)
        .where('path', 'like', `/${contentLocale}/use-cases/%`)
        .limit(3)
        .all()
)

useSeo({
    title: article.value ? `${article.value.title} - Kanka` : 'Use Cases - Kanka',
    description: article.value?.description ?? '',
    path: `/use-cases/${slug}`,
    schemas: article.value ? [
        {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
                { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://kanka.io" },
                { "@type": "ListItem", "position": 2, "name": "Use Cases", "item": "https://kanka.io/use-cases" },
                { "@type": "ListItem", "position": 3, "name": article.value.title, "item": `https://kanka.io/use-cases/${slug}` },
            ]
        },
        {
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": article.value.title,
            "description": article.value.description,
            "url": `https://kanka.io/use-cases/${slug}`,
            ...(article.value.author ? {
                "author": { "@type": "Organization", "name": article.value.author, "url": "https://kanka.io/about" }
            } : {}),
            ...(article.value.datePublished ? { "datePublished": article.value.datePublished } : {}),
            "publisher": {
                "@type": "Organization",
                "name": "Kanka",
                "url": "https://kanka.io",
                "logo": { "@type": "ImageObject", "url": "https://th.kanka.io/d4ZF6X-TrBX2HwsAYM_fNo8W2PA=/103x103/smart/src/app/logos/logo.png" }
            }
        },
    ] : [],
})

useSeoMeta({ ogType: 'article' })
</script>

<template>
    <div v-if="article">
        <BaseHero :title="article.title" :lead="article.description" />

        <Section align="left">
            <div class="prose max-w-3xl mx-auto">
                <p v-if="article.author || article.datePublished" class="text-sm text-gray-500 not-prose">
                    <span v-if="article.author">{{ $t('article.by', 'By') }} <NuxtLink :to="localePath('/about')" class="link">{{ article.author }}</NuxtLink></span>
                    <span v-if="article.author && article.datePublished"> · </span>
                    <time v-if="article.datePublished" :datetime="article.datePublished">{{ new Date(article.datePublished).toLocaleDateString(locale, { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }) }}</time>
                </p>
                <ContentRenderer :value="article" />
                
                <a
                    v-if="article.cta"
                    :href="registerUrl"
                    rel="nofollow"
                    class="btn-round rounded-full"
                    @click="trackRegisterClick('use_case_' + article.tracking)" v-html="article.cta">
                </a>
            </div>
        </Section>

        <Section v-if="related?.length">
            <h2 class="text-2xl font-bold mb-6 text-purple">{{ $t('article.relatedUseCases', 'Related Use Cases') }}</h2>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div
                    v-for="item in related"
                    :key="item.path"
                    class="rounded border flex flex-col gap-3 p-4"
                >
                    <NuxtLink :to="contentPath(item.path)" class="link">
                        <span class="text-md text-purple font-semibold">{{ item.target }}</span>
                    </NuxtLink>
                    <p class="grow text-sm">{{ item.description }}</p>
                </div>
            </div>
        </Section>

        <Section>
            <NuxtLink :to="localePath('/use-cases')" class="btn-round rounded-full">&larr; {{ $t('article.backToUseCases', 'Back to Use Cases') }}</NuxtLink>
        </Section>
    </div>

    <div v-else>
        <Section>
            <p>{{ $t('article.useCaseNotFound', 'Use case not found.') }}</p>
            <NuxtLink :to="localePath('/use-cases')" class="btn-round rounded-full">&larr; {{ $t('article.backToUseCases', 'Back to Use Cases') }}</NuxtLink>
        </Section>
    </div>
</template>
