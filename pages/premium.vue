<template>
  <BaseHero
      :title="$t('premiumPage.title')"
      :lead="$t('premiumPage.lead')">
    <div class="flex flex-wrap items-center justify-center gap-3">
      <a :href="subscriptionUrl" rel="nofollow" class="btn-round rounded-full" @click="trackRegisterClick('premium_hero', { currency: country })">
        {{ $t('premiumPage.startingAt', { currency: currencyMeta.symbol }) }}{{ priceWhole }}.<small>{{ priceCents }}</small> {{ $t('premiumPage.perMonth') }}
      </a>
      <NuxtLink :to="localePath('/pricing')" class="btn rounded-full">
        {{ $t('pricing.comparePlans') }}
      </NuxtLink>
    </div>
  </BaseHero>

  <Section id="perks">
    <PremiumCards />
  </Section>

  <Section id="plugins-showcase" tinted>
    <PluginShowcase :show-premium-link="false" />
  </Section>

  <Section id="comparison">
    <div class="mx-auto flex max-w-3xl flex-col gap-3 text-balance">
      <h2 class="text-purple">{{ $t('premiumPage.tableTitle') }}</h2>
      <p>{{ $t('pricing.premium.lead') }}</p>
    </div>

    <PricingPremiumFeatures />
  </Section>

  <RegistrationBanner>
    <h2>{{ $t('premiumPage.ctaTitle') }}</h2>
    <p>
      {{ $t('premiumPage.ctaBody') }}
    </p>
    <div>
      <a :href="subscriptionUrl" rel="nofollow" class="btn-round rounded-full" @click="trackRegisterClick('premium_bottom', { currency: country })">
        {{ $t('premiumPage.ctaButton') }}
      </a>
    </div>
  </RegistrationBanner>
</template>

<script setup lang="ts">
import { CURRENCY_META } from '~/composables/currency'
import { SOFTWARE_APP_SCHEMA } from '~/composables/useSeo'

const runtimeConfig = useRuntimeConfig().public
const localePath = useLocalePath()
const { country } = asyncCurrency()

const currencyMeta = computed(() => CURRENCY_META[country.value])
const startingParts = computed(() => currencyMeta.value.prices.owlbear.monthly.toFixed(2).split('.'))
const priceWhole = computed(() => startingParts.value[0])
const priceCents = computed(() => startingParts.value[1])
const subscriptionUrl = computed(() => `${runtimeConfig.app}/settings/subscription`)

useSeo({
  title: 'Kanka Premium - Advanced Worldbuilding Features & Perks',
  description: 'Unlock premium Kanka features: custom CSS themes, larger uploads, entry recovery, FontAwesome icons, and more. Starting at $4.99/month.',
  path: '/premium',
  schemas: [
    SOFTWARE_APP_SCHEMA,
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://kanka.io" },
        { "@type": "ListItem", "position": 2, "name": "Premium Worlds", "item": "https://kanka.io/premium" },
      ]
    },
  ],
})
</script>
