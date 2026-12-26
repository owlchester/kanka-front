<template>
  <div class="grid gap-5 md:grid-cols-2 xl:grid-cols-4 lg:gap-8">
    <PricingTier
        tier="Kobold"
        plan="kobold"
        thumbnail="images/tiers/kobold.png"
        monthly="Free"
        yearly="Free"
        :currency="normalizedCurrency"
        :discounted="discounted"
        :source="source"
        :cta="$t('pricingTier.startFree')"
    >
      <PricingLink :access="true" :title="$t('pricing.overview.kobold.f1')" />
      <PricingLink :access="true" :title="$t('pricing.overview.kobold.f2')" />
      <PricingLink :access="true" :title="$t('pricing.overview.kobold.f3')" />
      <PricingLink :access="true" :title="$t('pricing.overview.kobold.f4')" />

      <NuxtLink :to="localePath('/features')" class="text-sm underline text-purple underline-offset-8">
        {{ $t('pricingTier.learnMore') }}
      </NuxtLink>
    </PricingTier>

    <PricingTier
        tier="Owlbear"
        plan="owlbear"
        thumbnail="images/tiers/owlbear.png"
        :monthly="meta.prices.owlbear.monthly"
        :yearly="meta.prices.owlbear.yearly"
        :popular="true"
        :discounted="discounted"
        :currency="normalizedCurrency"
        :source="source"
        :cta="$t('pricingTier.startWithPlan', { tier: 'Owlbear' }, 'Start free with Owlbear')"
    >
      <PricingLink :to="localePath('/premium')"
                  :access="true"
                  :title="$t('pricing.overview.owlbear.f1')" />
      <PricingLink
                  :access="true"
                  :title="$t('pricing.overview.owlbear.f2')" />
      <PricingLink
                  :access="true"
                  :title="$t('pricing.overview.owlbear.f3')" />
      <PricingLink
                  :access="true"
                  :title="$t('pricing.overview.owlbear.f4')" />
      <PricingLink
                  :access="true"
                  :title="$t('pricing.overview.owlbear.f5')" />

      <NuxtLink :to="localePath('/features')" class="text-sm underline text-purple underline-offset-8">
        {{ $t('pricingTier.learnMore') }}
      </NuxtLink>
    </PricingTier>

    <PricingTier
        tier="Wyvern"
        plan="wyvern"
        thumbnail="images/tiers/wyvern.png"
        :monthly="meta.prices.wyvern.monthly"
        :yearly="meta.prices.wyvern.yearly"
        :best="true"
        :discounted="discounted"
        :currency="normalizedCurrency"
        :source="source"
        :cta="$t('pricingTier.startWithPlan', { tier: 'Wyvern' }, 'Start free with Wyvern')"
    >
      <PricingLink :to="localePath('/premium')"
                   :access="true"
                   :title="$t('pricing.overview.wyvern.f1')" />
      <PricingLink
          :access="true"
          :title="$t('pricing.overview.wyvern.f2')" />
      <PricingLink
          :access="true"
          :title="$t('pricing.overview.wyvern.f3')" />
      <PricingLink
          :access="true"
          :title="$t('pricing.overview.wyvern.f4')" />
      <PricingLink
          :access="true"
          :title="$t('pricing.overview.wyvern.f5')" />
      <PricingLink
          :access="true"
          :title="$t('pricing.overview.wyvern.f6')" />

      <NuxtLink :to="localePath('/features')" class="text-sm underline text-purple underline-offset-8">
        {{ $t('pricingTier.learnMore') }}
      </NuxtLink>
    </PricingTier>

    <PricingTier
        tier="Elemental"
        plan="elemental"
        thumbnail="images/tiers/elemental.png"
        :monthly="meta.prices.elemental.monthly"
        :yearly="meta.prices.elemental.yearly"
        :discounted="discounted"
        :currency="normalizedCurrency"
        :source="source"
        :cta="$t('pricingTier.startWithPlan', { tier: 'Elemental' }, 'Start free with Elemental')"
    >
      <PricingLink :to="localePath('/premium')"
                   :access="true"
                   :title="$t('pricing.overview.elemental.f1')" />
      <PricingLink
          :access="true"
          :title="$t('pricing.overview.elemental.f2')" />
      <PricingLink
          :access="true"
          :title="$t('pricing.overview.elemental.f3')" />
      <PricingLink
          :access="true"
          :title="$t('pricing.overview.elemental.f4')" />
      <PricingLink
          :access="true"
          :title="$t('pricing.overview.elemental.f5')" />
      <PricingLink
          :access="true"
          :title="$t('pricing.overview.elemental.f6')" />
      <PricingLink
          :access="true"
          :title="$t('pricing.overview.elemental.f7')" />
      <PricingLink
          :access="true"
          :title="$t('pricing.overview.elemental.f8')" />

      <NuxtLink :to="localePath('/features')" class="text-sm underline text-purple underline-offset-8">
        {{ $t('pricingTier.learnMore') }}
      </NuxtLink>
    </PricingTier>
  </div>
</template>

<script setup lang="ts">
import { CURRENCY_META, normalizeCurrency } from '~/composables/currency'

const props = withDefaults(defineProps<{
  currency?: string
  period?: boolean
  source?: string
}>(), {
  currency: 'USD',
  period: true,
  source: 'pricing',
})

const localePath = useLocalePath()
const normalizedCurrency = computed(() => normalizeCurrency(props.currency))
const meta = computed(() => CURRENCY_META[normalizedCurrency.value])
const discounted = computed(() => props.period)
</script>
