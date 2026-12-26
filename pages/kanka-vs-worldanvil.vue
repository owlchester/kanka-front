<template>
  <BaseHero
      :title="$t('comparison.title')"
      :lead="$t('comparison.lead')" />


  <article class="reading comparison">
    <h2 class="text-purple">{{ $t('comparison.tableTitle', 'At a glance: Kanka vs World Anvil') }}</h2>
    <ComparisonTable competitor="World Anvil" :rows="comparisonRows" />

    <SwitcherCallout
      :title="$t('comparison.switcherTitle', 'Bring your existing world to Kanka in minutes')"
      :body="$t('comparison.switcherBody', 'Have lore stored in Markdown or CSV spreadsheets? Kanka’s built-in CSV and Markdown importer is free on every account—and unlike closed platforms, you can always export your entire campaign anytime with no paywall.')"
      tracking="vs_worldanvil_switcher"
    />

    <h2 class="text-purple">{{ $t('comparison.interfaceTitle') }}</h2>
    <p>{{ $t('comparison.interfaceBody1') }}</p>

    <p>{{ $t('comparison.interfaceBody2') }}</p>

    <Preview
        url="images/screenshots/thaelia-dashboard.png"
        :width="2820"
        :height="1674"
        :alt="$t('comparison.preview1Alt')"
        asset
        >
        {{ $t('comparison.preview1Caption') }}
    </Preview>

    <h2 class="text-purple">{{ $t('comparison.contentTitle') }}</h2>
    <p>{{ $t('comparison.contentBody1') }}</p>

    <p>{{ $t('comparison.contentBody2') }}</p>


    <Preview
        url="images/screenshots/ratyn-web.png"
        :width="3360"
        :height="1876"
        :alt="$t('comparison.preview2Alt')"
        asset
        >
            {{ $t('comparison.preview2Caption') }}
    </Preview>

    <h2 class="text-purple">{{ $t('comparison.rpgTitle') }}</h2>
    <p>{{ $t('comparison.rpgBody1') }}</p>
    <p>{{ $t('comparison.rpgBody2') }}</p>


    <Preview
        url="images/screenshots/quest-brothers.png"
        :width="3360"
        :height="1876"
        :alt="$t('comparison.preview3Alt')"
        asset
        >
            {{ $t('comparison.preview3Caption') }}
    </Preview>

    <h2 class="text-purple">{{ $t('comparison.customizationTitle') }}</h2>
    <p>{{ $t('comparison.customizationBody1') }}</p>
    <p>{{ $t('comparison.customizationBody2') }}</p>

    <h2 class="text-purple">{{ $t('comparison.collaborationTitle') }}</h2>
    <p>{{ $t('comparison.collaborationBody1') }}</p>
    <p>{{ $t('comparison.collaborationBody2') }}</p>

    <h2 class="text-purple">{{ $t('comparison.ownershipTitle', 'Data Ownership & Transparency') }}</h2>
    <p>{{ $t('comparison.ownershipBody1', "Your world is yours. Kanka lets you export your entire campaign whenever you want, with no paywall locking your lore inside. Kanka is also source-available on GitHub—you can inspect how it works rather than trusting a closed black box—and we've been independent and subscriber-funded since 2017.") }}</p>
    <p>{{ $t('comparison.ownershipBody2', 'World Anvil is closed-source, with private worlds and full export capabilities tied to paid subscription tiers.') }}</p>

    <h2 class="text-purple">{{ $t('comparison.strengthsTitle') }}</h2>
    <div>
      <h3>{{ $t('comparison.kankaSubtitle') }}</h3>
      <ul class="list-disc ml-4">
        <li>{{ $t('comparison.kankaStrength1') }}</li>
        <li>{{ $t('comparison.kankaStrength2') }}</li>
        <li>{{ $t('comparison.kankaStrength3') }}</li>
        <li>{{ $t('comparison.kankaStrength4') }}</li>
        <li>{{ $t('comparison.kankaStrength5') }}</li>
      </ul>
    </div>
    <div>
      <h3>{{ $t('comparison.waSubtitle') }}</h3>
      <ul class="list-disc ml-4">
        <li>{{ $t('comparison.waStrength1') }}</li>
        <li>{{ $t('comparison.waStrength2') }}</li>
        <li>{{ $t('comparison.waStrength3') }}</li>
        <li>{{ $t('comparison.waStrength4') }}</li>
        <li>{{ $t('comparison.waStrength5') }}</li>
      </ul>
    </div>

    <h2 class="text-purple">{{ $t('comparison.conclusionTitle') }}</h2>
      <p>{{ $t('comparison.conclusionBody') }}</p>

  </article>

  <Section>
      <Testimonial
          user="Spirit"
          :title="$t('comparison.testimonialRole', 'Worldbuilder & GM')">
          {{ $t('comparison.testimonialQuote', '"Everything is in logical places and seems to be working in logical ways. The learning curve is much more friendly."') }}
      </Testimonial>
  </Section>

  <Section>

      <Preview
          url="images/screenshots/dashboard-nightprowler.png"
          :width="3360"
          :height="1876"
          :alt="$t('comparison.preview4Alt')"
          asset
          >
              {{ $t('comparison.preview4Caption') }}
      </Preview>
  </Section>

  <Section>
    <h2 class="text-purple">{{ $t('comparison.faqTitle', 'Frequently asked questions') }}</h2>
    <PricingFaq :faqs="comparisonFaqs" />
  </Section>

  <Section tinted>
    <h2 class="text-purple text-2xl">{{ $t('comparisonCommon.moreComparisons', 'More comparisons') }}</h2>
    <div class="flex flex-wrap gap-4 justify-center">
      <NuxtLink :to="localePath('/kanka-vs-obsidian')" class="link underline underline-offset-4">
        {{ $t('comparisonCommon.vsObsidian', 'Kanka vs Obsidian') }}
      </NuxtLink>
      <NuxtLink :to="localePath('/kanka-vs-legendkeeper')" class="link underline underline-offset-4">
        {{ $t('comparisonCommon.vsLegendKeeper', 'Kanka vs LegendKeeper') }}
      </NuxtLink>
      <NuxtLink :to="localePath('/kanka-vs-notion')" class="link underline underline-offset-4">
        {{ $t('comparisonCommon.vsNotion', 'Kanka vs Notion') }}
      </NuxtLink>
      <NuxtLink :to="localePath('/kanka-foundry-vtt-roll20')" class="link underline underline-offset-4">
        {{ $t('comparisonCommon.vttCompanion', 'Kanka + Foundry VTT & Roll20') }}
      </NuxtLink>
    </div>
  </Section>

  <RegistrationBanner id="register">
    <h2>{{ $t('index.register.title') }}</h2>
    <a :href="registerUrl" rel="nofollow" class="btn-round rounded-full" @click="trackRegisterClick('vs_worldanvil')">
      {{ $t('comparison.ctaLink') }}
    </a>
  </RegistrationBanner>
</template>

<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
const registerUrl = useRegisterUrl('vs_worldanvil')

const comparisonRows = computed(() => [
  {
    feature: t('comparison.table.freeTier', 'Free tier'),
    kanka: t('comparison.table.freeTierKanka', 'Unlimited campaigns & entries, private by default'),
    competitor: t('comparison.table.freeTierComp', 'Limited articles & worlds, public-only on free tier'),
  },
  {
    feature: t('comparison.table.learningCurve', 'Learning curve'),
    kanka: t('comparison.table.learningCurveKanka', 'Clean, consistent interface ready in minutes'),
    competitor: t('comparison.table.learningCurveComp', 'Feature-dense interface with steeper setup'),
  },
  {
    feature: t('comparison.table.bestFor', 'Best for'),
    kanka: t('comparison.table.bestForKanka', 'TTRPG campaigns & structured worldbuilding'),
    competitor: t('comparison.table.bestForComp', 'Novel manuscripts & wiki-style publishing'),
  },
  {
    feature: t('comparison.table.permissions', 'Player permissions'),
    kanka: t('comparison.table.permissionsKanka', 'Granular role & entity permissions free'),
    competitor: t('comparison.table.permissionsComp', 'Private worlds & advanced permissions require paid tiers'),
  },
  {
    feature: t('comparison.table.tools', 'Built-in tools'),
    kanka: t('comparison.table.toolsKanka', '20+ entity types, custom categories, calendars, timelines, maps, quests'),
    competitor: t('comparison.table.toolsComp', 'Article templates, manuscripts, timelines, maps'),
  },
  {
    feature: t('comparison.table.ownership', 'Data ownership & transparency'),
    kanka: t('comparison.table.ownershipKanka', 'Full campaign export anytime; source-available on GitHub'),
    competitor: t('comparison.table.ownershipComp', 'Closed-source; export options vary by tier'),
  },
  {
    feature: t('comparison.table.price', 'Starting price'),
    kanka: t('comparison.table.priceKanka', 'Free forever; paid from $4.99/mo'),
    competitor: t('comparison.table.priceComp', 'Paid tiers required for private worlds'),
  },
  {
    feature: t('comparisonCommon.table.importer', 'Import & migration'),
    kanka: t('comparisonCommon.table.importerKanka', 'Free built-in CSV & Markdown importer + full export anytime'),
    competitor: t('comparison.table.importerComp', 'Full export tied to paid tiers'),
  },
  {
    feature: t('comparisonCommon.table.mcp', 'AI assistant MCP server'),
    kanka: t('comparisonCommon.table.mcpKanka', 'Official read/write MCP server (Wyvern & Elemental)'),
    competitor: t('comparison.table.mcpComp', 'No official MCP server'),
  },
])

const comparisonFaqs = computed(() => [
  {
    id: 'wa-free-alternative',
    q: t('comparison.faq.q1', 'Is Kanka a good free alternative to World Anvil?'),
    a: t('comparison.faq.a1', 'Yes. Kanka’s free plan includes unlimited campaigns, unlimited entries, private worlds, interactive maps, custom calendars, timelines, and player permissions—features that require paid tiers on World Anvil.'),
  },
  {
    id: 'wa-private-worlds',
    q: t('comparison.faq.q2', 'Can I keep my world private for free on Kanka?'),
    a: t('comparison.faq.a2', 'Yes. Campaigns on Kanka are private by default on the free tier, and you can share specific entries or map pins with invited players while keeping GM secrets hidden.'),
  },
  {
    id: 'wa-learning-curve',
    q: t('comparison.faq.q3', 'How does Kanka’s learning curve compare to World Anvil?'),
    a: t('comparison.faq.a3', 'Kanka uses a clean, consistent interface across 20+ entity types so you can start building in minutes without configuring complex CSS or dozens of article templates.'),
  },
  {
    id: 'wa-export',
    q: t('comparison.faq.q4', 'Can I export my campaign data from Kanka anytime?'),
    a: t('comparison.faq.a4', 'Yes. Every user—including free accounts—can export their entire campaign data anytime with no paywall, and Kanka’s codebase is source-available on GitHub.'),
  },
])

useSeo({
  title: 'Kanka vs World Anvil (2026): Free World Anvil Alternative & Comparison',
  description: 'Looking for a free World Anvil alternative? Compare Kanka vs World Anvil on free private worlds, pricing, maps, timelines, ease of use, and full data export.',
  path: '/kanka-vs-worldanvil',
  schemas: [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://kanka.io" },
        { "@type": "ListItem", "position": 2, "name": "Kanka vs World Anvil", "item": "https://kanka.io/kanka-vs-worldanvil" },
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Is Kanka a good free alternative to World Anvil?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Kanka's free plan includes unlimited campaigns, unlimited entries, private worlds, interactive maps, custom calendars, timelines, and player permissions—features that require paid tiers on World Anvil."
          }
        },
        {
          "@type": "Question",
          "name": "Can I keep my world private for free on Kanka?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Campaigns on Kanka are private by default on the free tier, and you can share specific entries or map pins with invited players while keeping GM secrets hidden."
          }
        },
        {
          "@type": "Question",
          "name": "How does Kanka's learning curve compare to World Anvil?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Kanka uses a clean, consistent interface across 20+ entity types so you can start building in minutes without configuring complex CSS or dozens of article templates."
          }
        },
        {
          "@type": "Question",
          "name": "Can I export my campaign data from Kanka anytime?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Every user—including free accounts—can export their entire campaign data anytime with no paywall, and Kanka's codebase is source-available on GitHub."
          }
        }
      ]
    }
  ],
})
</script>
