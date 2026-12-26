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

const path = `/${contentLocale}/worldbuilding-guides/${slug}`

const { data: article } = await useAsyncData(`guide-${slug}-${locale.value}`, () =>
    queryCollection('guides').path(path).first()
)

if (!article.value) {
    setResponseStatus(useRequestEvent()!, 404)
}

const registerUrl = useRegisterUrl('guide_' + (article.value?.tracking ?? ''))

const { data: related } = await useAsyncData(`guides-related-${slug}-${locale.value}`, () =>
    queryCollection('guides')
        .where('path', '!=', path)
        .where('path', 'like', `/${contentLocale}/worldbuilding-guides/%`)
        .limit(3)
        .all()
)

useSeo({
    title: article.value ? `${article.value.title} - Kanka` : 'Worldbuilding Guides - Kanka',
    description: article.value?.description ?? article.value?.lead ?? '',
    path: `/worldbuilding-guides/${slug}`,
    schemas: article.value ? [
        {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
                { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://kanka.io" },
                { "@type": "ListItem", "position": 2, "name": "Worldbuilding Guides", "item": "https://kanka.io/worldbuilding-guides" },
                { "@type": "ListItem", "position": 3, "name": article.value.title, "item": `https://kanka.io/worldbuilding-guides/${slug}` },
            ]
        },
        {
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": article.value.title,
            "description": article.value.description,
            "url": `https://kanka.io/worldbuilding-guides/${slug}`,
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

// Article-specific open graph meta not covered by useSeo
useSeoMeta({
    ogType: 'article',
    articleAuthor: article.value?.author ?? 'The Kanka Team',
    articlePublishedTime: article.value?.datePublished,
})
</script>

<template>
    <ArticleLayout
        v-if="article"
        :title="article.title"
        :lead="article.lead"
        :author="article.author"
        :date-published="article.datePublished"
        :back-to="localePath('/worldbuilding-guides')"
        :back-label="$t('article.backToGuides', 'Back to Worldbuilding Guides')"
        :related-title="$t('article.relatedGuides', 'Related Guides')"
    >
        <ContentRenderer :value="article" class="prose reading" />

        <a
            v-if="article.cta"
            :href="registerUrl"
            rel="nofollow"
            class="mt-10 btn-round rounded-full"
            @click="trackRegisterClick('guide_' + article.tracking)" v-html="article.cta">
        </a>

        <template v-if="related?.length" #related>
            <ArticleCard
                v-for="item in related"
                :key="item.path"
                :to="contentPath(item.path)"
                :title="item.title"
                :description="item.lead"
                :label="$t('guidesIndex.readGuide')"
                related
            />
        </template>
    </ArticleLayout>

    <div v-else>
        <Section>
            <p>{{ $t('article.guideNotFound', 'Guide not found.') }}</p>
            <NuxtLink :to="localePath('/worldbuilding-guides')" class="btn-round rounded-full">&larr; {{ $t('article.backToGuides', 'Back to Worldbuilding Guides') }}</NuxtLink>
        </Section>
    </div>
</template>
