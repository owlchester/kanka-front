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

const path = `/${contentLocale}/learn/${slug}`

const { data: article } = await useAsyncData(`learn-${slug}-${locale.value}`, () =>
    queryCollection('learn').path(path).first()
)

if (!article.value) {
  setResponseStatus(useRequestEvent()!, 404)
}

const registerUrl = useRegisterUrl('learn_' + (article.value?.tracking ?? slug))

const { data: related } = await useAsyncData(`learn-related-${slug}-${locale.value}`, () =>
    queryCollection('learn')
        .where('path', '!=', path)
        .where('path', 'like', `/${contentLocale}/learn/%`)
        .limit(3)
        .all()
)

useSeo({
  title: article.value ? `${article.value.title} - Kanka` : 'Learn - Kanka',
  description: article.value?.description ?? '',
  path: `/learn/${slug}`,
  schemas: article.value ? [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://kanka.io" },
        { "@type": "ListItem", "position": 2, "name": "Learn", "item": "https://kanka.io/learn" },
        { "@type": "ListItem", "position": 3, "name": article.value.title, "item": `https://kanka.io/learn/${slug}` },
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "Article",
      "headline": article.value.title,
      "description": article.value.description,
      "url": `https://kanka.io/learn/${slug}`,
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
    <ArticleLayout
        v-if="article"
        :title="article.title"
        :lead="article.description"
        :author="article.author"
        :date-published="article.datePublished"
        :back-to="localePath('/learn')"
        :back-label="$t('article.backToLearn', 'Back to Learn')"
        :related-title="$t('article.relatedArticles', 'Related Articles')"
    >
        <ContentRenderer :value="article" class="prose reading" />

        <div class="mt-10 rounded-xl border border-purple/20 bg-purple/5 p-6 flex flex-col gap-4 items-start">
          <h2 class="text-purple text-xl font-bold">{{ $t('learnCta.title', 'Put this into practice in Kanka') }}</h2>
          <p class="text-dark">{{ $t('learnCta.body', 'Create unlimited characters, locations, maps, timelines, and private GM notes — free forever, no credit card required.') }}</p>
          <a
            :href="registerUrl"
            rel="nofollow"
            class="btn-round rounded-full"
            @click="trackRegisterClick('learn_' + (article.tracking ?? slug))"
          >
            {{ article.cta || $t('learnCta.button', 'Start your free campaign') }}
          </a>
        </div>

        <template v-if="related?.length" #related>
            <ArticleCard
                v-for="item in related"
                :key="item.path"
                :to="contentPath(item.path)"
                :title="item.title"
                :description="item.description"
                :label="$t('learnIndex.readArticle')"
                related
            />
        </template>
    </ArticleLayout>

    <div v-else>
        <Section>
            <p>{{ $t('article.articleNotFound', 'Article not found.') }}</p>
            <NuxtLink :to="localePath('/learn')" class="btn-round rounded-full">&larr; {{ $t('article.backToLearn', 'Back to Learn') }}</NuxtLink>
        </Section>
    </div>
</template>
