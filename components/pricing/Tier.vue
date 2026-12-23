<template>
  <div class="flex flex-col gap-2">
    <p class="text-purple text-left" v-if="popular">{{ $t('pricingTier.popular') }}</p>
    <p class="text-dark text-left" v-else-if="best">{{ $t('pricingTier.bestValue') }}</p>
    <div v-else class=""><br /></div>
    <div v-bind:class="boxCss()">
      <div class="flex gap-10 justify-between">
        <div class="flex flex-col gap-2">
          <h2 class="text-dark text-md">{{ tier }}</h2>
          <div v-if="defaultCurrency() && !discounted">
            <p class="text-purple font-medium" v-if="monthly == 'Free'">{{ $t('pricingTier.free') }}
            </p>
              <p class="text-purple front-medium" v-else>
                  {{ defaultCurrency() }}{{ monthly }}{{ $t('pricingTier.perMonth') }}
              </p>
          </div>
          <div v-else-if="defaultCurrency() && discounted">
            <p class="text-purple font-medium">{{ defaultCurrency() }}{{ yearlyPrice() }}{{ $t('pricingTier.perMonth') }}
            </p>
            <p class="text-light text-sm">{{ $t('pricingTier.billedYearly') }}</p>
          </div>
          <p v-else class="text-light font-medium">
            {{ monthly }}
          </p>

        </div>
        <NuxtImg :src="thumbnail" class="h-[71px] w-[71px] shrink-0 object-contain" :alt="tier" width="71" height="71" loading="lazy" />
      </div>

      <div class="flex flex-col gap-3 grow">
        <slot />
      </div>

      <a :href="registerUrl" rel="nofollow" class="btn btn-primary" @click="trackRegisterClick('pricing')">
        {{ cta }}
      </a>
    </div>
  </div>
</template>

<script setup type="ts">

const registerUrl = useRegisterUrl('pricing')

const props = defineProps({
  tier: String,
  currency: String,
  monthly: undefined,
  yearly: undefined,
  thumbnail: String,
  cta: String,
  best: Boolean,
  popular: Boolean,
  discounted: Boolean,
})

const { state, country } = asyncCurrency();

function defaultCurrency() {
  if (country.value == 'EUR') {
    return '€';
  }
  return '$';
}
function boxCss() {
  let classes = 'flex flex-col gap-8 p-8 border rounded-md text-left grow';
  if (props.best) {
    classes += ' border-dark';
  } else if (props.popular) {
    classes += ' border-blue';
  }
  return classes;
}
function yearlyPrice() {
  return (props.monthly * 10 / 12).toFixed(2);
}
</script>
