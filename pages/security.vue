<template>
  <BaseHero :title="$t('security.title')" :lead="$t('security.lead')" />

  <article class="prose reading mx-auto max-w-3xl px-5 py-10 md:py-14">
    <h2>{{ $t('security.hostingTitle') }}</h2>
    <p>{{ $t('security.hostingBody') }}</p>

    <h2>{{ $t('security.backupsTitle') }}</h2>
    <p>{{ $t('security.backupsBody') }}</p>

    <h2>{{ $t('security.commsTitle') }}</h2>
    <p>{{ $t('security.commsBody') }}</p>

    <h2>{{ $t('security.creditTitle') }}</h2>
    <p>{{ $t('security.creditBody') }}</p>

    <h2>{{ $t('security.logsTitle') }}</h2>
    <p>{{ $t('security.logsBody') }}</p>
    <p>
      <NuxtLink to="/privacy-policy#what-data-do-we-collect">{{ $t('security.retention') }}</NuxtLink>
    </p>

    <h2>{{ $t('security.breachTitle') }}</h2>
    <p>{{ $t('security.breachBody') }}</p>
  </article>

  <RegistrationBanner id="register" source="security_bottom" />
</template>

<script setup lang="ts">
useSeo({
  title: 'Security and backups - Kanka',
  description: 'Learn where Kanka stores your world, how we protect your connection and how often we back up your data.',
  path: '/security',
  schemas: [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://kanka.io" },
        { "@type": "ListItem", "position": 2, "name": "Security", "item": "https://kanka.io/security" },
      ]
    },
  ],
})
</script>
