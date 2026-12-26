<template>
  <BaseHero
      :title="$t('pricing.hero.title')"
      :lead="$t('pricing.hero.lead')"
  >
  </BaseHero>

  <Section>
    <PricingControls
      v-model:yearly="yearly"
      :currency="country"
      @update:currency="setCurrency"
    />

    <PricingOverview
      :currency="country"
      :period="yearly"
      source="pricing"
    />

    <div class="text-center">
      <a href="#features" class="btn btn-round rounded-full">
        {{ $t('pricing.comparePlans') }} <i class="fa-solid fa-arrow-down" aria-hidden="true" />
      </a>
    </div>
  </Section>

  <Section id="features" tinted>
    <div class="mx-auto flex max-w-3xl flex-col gap-3 text-balance">
      <h2 class="text-purple">{{ $t('pricing.paidFeatures.title') }}</h2>
      <p>{{ $t(yearly ? 'pricing.paidFeatures.yearly' : 'pricing.paidFeatures.monthly') }}</p>
    </div>

    <PricingPaidFeatures :currency="country" :period="yearly" />
  </Section>

  <Section id="premium">
    <div class="mx-auto flex max-w-3xl flex-col gap-3 text-balance">
      <h2 class="text-purple">{{ $t('pricing.premium.title') }}</h2>
      <p>{{ $t('pricing.premium.lead') }}</p>
    </div>

    <PricingPremiumFeatures />
  </Section>

  <Section id="faq" tinted>
    <h2 class="text-purple">{{ $t('pricing.faqTitle') }}</h2>

    <PricingFaq :faqs="faq?.items ?? []" />
  </Section>

  <RegistrationBanner id="register" source="pricing_bottom" />
</template>

<script setup lang="ts">
import { SOFTWARE_APP_SCHEMA } from '~/composables/useSeo'

const { pricingFaqCollection } = useLocaleData()
const { locale } = useI18n()
const { data: faq } = await useAsyncData(`pricing-faq-${locale.value}`, () =>
    queryCollection(pricingFaqCollection()).first()
)

const stripHtml = (html: string) => html.replace(/<[^>]*>/g, '')
const { country, setCurrency } = asyncCurrency()
const yearly = ref(true)

useSeo({
  title: 'Kanka Plans & Pricing - Worldbuilding Tool Subscriptions',
  description: 'Choose from Kanka\'s free Kobold plan or paid tiers from $4.99/month. Unlock premium campaigns, larger file sizes, and an ad-free worldbuilding experience.',
  path: '/pricing',
  schemas: [
    SOFTWARE_APP_SCHEMA,
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://kanka.io" },
        { "@type": "ListItem", "position": 2, "name": "Pricing", "item": "https://kanka.io/pricing" },
      ]
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: (faq.value?.items ?? []).map(item => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: stripHtml(item.a) },
      })),
    },
  ],
})
</script>
<style lang="css" scoped src="~/assets/styles/pricing.css"></style>
