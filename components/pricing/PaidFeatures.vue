<template>
  <div class="overflow-x-auto w-full">
    <table class="w-full">
      <thead class="">
      <tr>
        <th></th>
        <th class="text-md">
          Kobold
          <p class="text-light">{{ $t('pricing.paidFeaturesTable.free') }}</p>
        </th>
        <th class="text-md">
          Owlbear
          <p class="text-light">{{ currencySymbol }}{{ displayPrice('owlbear') }}{{ $t('pricingTier.perMonth') }}</p>
        </th>
        <th class="text-md">
          Wyvern
          <p class="text-light">{{ currencySymbol }}{{ displayPrice('wyvern') }}{{ $t('pricingTier.perMonth') }}</p>
        </th>
        <th class="text-md">
          Elemental
          <p class="text-light">{{ currencySymbol }}{{ displayPrice('elemental') }}{{ $t('pricingTier.perMonth') }}</p>
        </th>
      </tr>
      </thead>
      <tbody class="text-nav">
      <tr>
        <td>
          {{ $t('pricing.paidFeaturesTable.fileUploadSizes') }}
        </td>
        <td>3 MiB</td>
        <td>10 MiB</td>
        <td>50 MiB</td>
        <td>100 MiB</td>
      </tr>
      <tr>
        <td>
          {{ $t('pricing.paidFeaturesTable.mapUploadSizes') }}
        </td>
        <td>5 MiB</td>
        <td>10 MiB</td>
        <td>50 MiB</td>
        <td>100 MiB</td>
      </tr>
      <tr>
        <td>
          {{ $t('pricing.paidFeaturesTable.csvMarkdownImporter') }}
        </td>
        <td><IconsCheck css="w-8 h-8" /></td>
        <td><IconsCheck css="w-8 h-8" /></td>
        <td><IconsCheck css="w-8 h-8" /></td>
        <td><IconsCheck css="w-8 h-8" /></td>
      </tr>
      <tr>
        <td><NuxtLink :to="localePath('/premium')" class="link-blue">{{ $t('pricing.paidFeaturesTable.premiumCampaigns') }}</NuxtLink></td>
        <td class="text-light">—</td>
        <td>1</td>
        <td>3</td>
        <td>7</td>
      </tr>
      <tr>
        <td>
          {{ $t('pricing.paidFeaturesTable.adFree') }}
          <PricingMore url="https://docs.kanka.io/en/latest/articles/ads.html" />
        </td>
        <td class="text-light">—</td>
        <td><IconsCheck css="w-8 h-8" /></td>
        <td><IconsCheck css="w-8 h-8" /></td>
        <td><IconsCheck css="w-8 h-8" /></td>
      </tr>
      <tr>
        <td v-html="$t('pricing.paidFeaturesTable.discordChannel', { discord: `<a href='https://discord.gg/rhsyZJ4' class='link-blue'>Discord</a>` })" />
        <td class="text-light">—</td>
        <td><IconsCheck css="w-8 h-8" /></td>
        <td><IconsCheck css="w-8 h-8" /></td>
        <td><IconsCheck css="w-8 h-8" /></td>
      </tr>
      <tr>
        <td>{{ $t('pricing.paidFeaturesTable.roadmapVote') }}</td>
        <td class="text-light">—</td>
        <td><IconsCheck css="w-8 h-8" /></td>
        <td><IconsCheck css="w-8 h-8" /></td>
        <td><IconsCheck css="w-8 h-8" /></td>
      </tr>
      <tr>
        <td v-html="$t('pricing.paidFeaturesTable.hallOfFame', { hallOfFame: `<a href='${localePath('/hall-of-fame')}' class='link-blue'>${$t('footer.community.hallOfFame')}</a>` })" />
        <td class="text-light">—</td>
        <td><IconsCheck css="w-8 h-8" /></td>
        <td><IconsCheck css="w-8 h-8" /></td>
        <td><IconsCheck css="w-8 h-8" /></td>
      </tr>
      <tr>
        <td>{{ $t('pricing.paidFeaturesTable.apiRequests') }}</td>
        <td class="text-light">—</td>
        <td><IconsCheck css="w-8 h-8" /></td>
        <td><IconsCheck css="w-8 h-8" /></td>
        <td><IconsCheck css="w-8 h-8" /></td>
      </tr>
      <tr>
        <td>{{ $t('pricing.paidFeaturesTable.moreElements') }}</td>
        <td class="text-light">—</td>
        <td><IconsCheck css="w-8 h-8" /></td>
        <td><IconsCheck css="w-8 h-8" /></td>
        <td><IconsCheck css="w-8 h-8" /></td>
      </tr>
      <tr>
        <td>
          {{ $t('pricing.paidFeaturesTable.campaignImporter') }}
          <PricingMore url="https://docs.kanka.io/en/latest/features/campaigns/import.html" />
        </td>
        <td class="text-light">—</td>
        <td class="text-light">—</td>
        <td><IconsCheck css="w-8 h-8" /></td>
        <td><IconsCheck css="w-8 h-8" /></td>
      </tr>
      <tr>
        <td>
          <NuxtLink :to="localePath('/mcp')" class="link-blue">{{ $t('pricing.paidFeaturesTable.mcp') }}</NuxtLink>
        </td>
        <td class="text-light">—</td>
        <td class="text-light">—</td>
        <td><IconsCheck css="w-8 h-8" /></td>
        <td><IconsCheck css="w-8 h-8" /></td>
      </tr>
      <tr>
        <td>
          {{ $t('pricing.paidFeaturesTable.roadmapChampion', 'Champion an idea to the top of the roadmap') }}
        </td>
        <td class="text-light">—</td>
        <td class="text-light">—</td>
        <td class="text-light">—</td>
        <td>1</td>
      </tr>
      <tr>
        <td>
          {{ $t('pricing.paidFeaturesTable.customDomain') }}
        </td>
        <td class="text-light">—</td>
        <td class="text-light">—</td>
        <td class="text-light">—</td>
        <td>1</td>
      </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import { CURRENCY_META, formatMonthlyFromYearly, normalizeCurrency } from '~/composables/currency'

const props = withDefaults(defineProps<{
  currency?: string
  period?: boolean
}>(), {
  currency: 'USD',
  period: true,
})

const localePath = useLocalePath()
const normalizedCurrency = computed(() => normalizeCurrency(props.currency))
const meta = computed(() => CURRENCY_META[normalizedCurrency.value])
const currencySymbol = computed(() => meta.value.symbol)

function displayPrice(tier: 'owlbear' | 'wyvern' | 'elemental') {
  const pricing = meta.value.prices[tier]
  return props.period
    ? formatMonthlyFromYearly(pricing.yearly)
    : pricing.monthly.toFixed(2)
}
</script>
