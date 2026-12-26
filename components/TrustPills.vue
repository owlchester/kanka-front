<template>
  <div class="px-6 py-8 border-b border-light/30 bg-purple/[0.03]">
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 max-w-6xl mx-auto w-full">
      <div class="rounded-xl border border-light/40 bg-white p-4 sm:p-5 text-center flex flex-col justify-center gap-1 shadow-sm">
        <div class="font-bold text-purple text-lg sm:text-[1.25rem] leading-snug">{{ $t('index.team.stat1Value', 'Since 2017') }}</div>
        <div class="text-xs sm:text-sm text-dark">{{ $t('index.team.stat1Label', 'Independent & here to stay') }}</div>
      </div>
      <div class="rounded-xl border border-light/40 bg-white p-4 sm:p-5 text-center flex flex-col justify-center gap-1 shadow-sm">
        <div class="font-bold text-purple text-lg sm:text-[1.25rem] leading-snug">{{ $t('index.team.stat2Value', 'No VC') }}</div>
        <div class="text-xs sm:text-sm text-dark">{{ $t('index.team.stat2Label', '100% subscriber-funded') }}</div>
      </div>
      <div class="rounded-xl border border-light/40 bg-white p-4 sm:p-5 text-center flex flex-col justify-center gap-1 shadow-sm">
        <div class="font-bold text-purple text-lg sm:text-[1.25rem] leading-snug">{{ $t('index.team.stat3Value', '425,000+') }}</div>
        <div class="text-xs sm:text-sm text-dark">{{ $t('index.team.stat3Label', 'Creators & 9M+ entries') }}</div>
      </div>
      <div class="rounded-xl border border-light/40 bg-white p-4 sm:p-5 text-center flex flex-col justify-center gap-1 shadow-sm">
        <div class="font-bold text-purple text-lg sm:text-[1.25rem] leading-snug">{{ $t('index.team.stat4Value', 'Source available') }}</div>
        <div class="text-xs sm:text-sm text-dark">{{ $t('index.team.stat4Label', 'Public code, export anytime') }}</div>
      </div>
    </div>
  </div>
</template>
