<template>
  <BaseHero
      :title="$t('freeWorldbuilding.title', 'Best Free Worldbuilding Websites (2026)')"
      :lead="$t('freeWorldbuilding.lead', 'An honest guide to the best free worldbuilding websites and tools for RPG game masters, writers, and hobbyists. See what each free plan actually includes and where the limits start.')"
      :trailing="$t('freeWorldbuilding.trailing', &quot;Are we biased? Sure, we built Kanka. Still, check the table below and try to tell us we don't have the best free tier.&quot;)" />

  <Section align="left">

    <h2 class="text-purple">{{ $t('freeWorldbuilding.tableTitle', 'Quick comparison of free worldbuilding websites') }}</h2>
    <div class="overflow-x-auto w-full my-6 rounded-xl border border-light/40">
      <table class="w-full text-left border-collapse">
        <thead>
          <tr class="border-b border-light/40 text-dark">
            <th class="py-4 px-5 font-semibold text-sm uppercase tracking-wide text-purple/80">
              {{ $t('freeWorldbuilding.table.colTool', 'Tool') }}
            </th>
            <th class="py-4 px-5 font-semibold text-sm uppercase tracking-wide text-purple/80">
              {{ $t('freeWorldbuilding.table.colFreePlan', 'Free plan') }}
            </th>
            <th class="py-4 px-5 font-semibold text-sm uppercase tracking-wide text-purple/80">
              {{ $t('freeWorldbuilding.table.colPrivate', 'Private worlds free?') }}
            </th>
            <th class="py-4 px-5 font-semibold text-sm uppercase tracking-wide text-purple/80">
              {{ $t('freeWorldbuilding.table.colBestFor', 'Best for') }}
            </th>
          </tr>
        </thead>
        <tbody class="divide-y divide-light/30 text-sm md:text-base text-dark">
          <tr v-for="(row, idx) in comparisonRows" :key="idx" :class="row.highlight ? 'bg-purple/5' : ''">
            <td class="py-4 px-5 font-semibold text-purple align-top">
              {{ row.tool }}
            </td>
            <td class="py-4 px-5 align-top">
              {{ row.freePlan }}
            </td>
            <td class="py-4 px-5 align-top">
              {{ row.privateFree }}
            </td>
            <td class="py-4 px-5 align-top">
              {{ row.bestFor }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <h2 class="text-purple">{{ $t('freeWorldbuilding.kankaTitle', '1. Kanka (Best overall free worldbuilding website)') }}</h2>
    <p>{{ $t('freeWorldbuilding.kankaBody1', "Kanka gives you unlimited campaigns, unlimited entries, and unlimited players on the free plan. Your worlds are private by default, and you get built-in interactive maps, custom calendars, timelines, quests, and {'@'}mentions without needing plugins or paid upgrades.") }}</p>
    <p>{{ $t('freeWorldbuilding.kankaBody2', 'You can also import existing Markdown or CSV notes for free and export your entire campaign anytime on any plan, including the free tier. Optional paid plans (starting at $4.99/mo) add larger file uploads, custom themes, community plugins, and MCP server access, while keeping all core worldbuilding tools free forever.') }}</p>

    <Preview
        url="images/screenshots/thaelia-dashboard.png"
        :alt="$t('freeWorldbuilding.previewAlt', 'Kanka worldbuilding dashboard showing characters, locations, and maps')"
        asset
        >
        {{ $t('freeWorldbuilding.previewCaption', 'Kanka keeps characters, locations, maps, calendars, and quests connected in one free workspace.') }}
    </Preview>

    <h2 class="text-purple">{{ $t('freeWorldbuilding.waTitle', '2. World Anvil') }}</h2>
    <p>{{ $t('freeWorldbuilding.waBody1', 'World Anvil offers a huge set of article templates, timelines, and novel-writing features. If you enjoy filling out detailed forms for every character or location, it has a lot of depth.') }}</p>
    <p>
      {{ $t('freeWorldbuilding.waBody2', 'The main catch on the free tier is privacy and limits: free accounts have caps on worlds and articles, and free worlds are public by default. Private worlds and advanced permissions require a paid subscription.') }}
      <NuxtLink :to="localePath('/kanka-vs-worldanvil')" class="link font-semibold ml-1">
        {{ $t('freeWorldbuilding.waLink', 'Read our full Kanka vs World Anvil comparison.') }}
      </NuxtLink>
    </p>

    <h2 class="text-purple">{{ $t('freeWorldbuilding.obsidianTitle', '3. Obsidian') }}</h2>
    <p>{{ $t('freeWorldbuilding.obsidianBody1', 'Obsidian is a free local Markdown app that stores all your notes as plain files on your own hard drive. Its backlinks and graph view are great if you write solo and want offline-first storage.') }}</p>
    <p>
      {{ $t('freeWorldbuilding.obsidianBody2', 'However, Obsidian is a general note app, not a dedicated RPG tool. Adding fantasy calendars, maps, or statblocks means installing community plugins, and sharing a spoiler-free world with players requires paid Obsidian Publish or manual workarounds.') }}
      <NuxtLink :to="localePath('/kanka-vs-obsidian')" class="link font-semibold ml-1">
        {{ $t('freeWorldbuilding.obsidianLink', 'Read our full Kanka vs Obsidian comparison.') }}
      </NuxtLink>
    </p>

    <h2 class="text-purple">{{ $t('freeWorldbuilding.notionTitle', '4. Notion') }}</h2>
    <p>{{ $t('freeWorldbuilding.notionBody1', 'Notion is a popular workspace for notes, wikis, and databases. Many game masters use community templates to track NPCs, sessions, and locations.') }}</p>
    <p>
      {{ $t('freeWorldbuilding.notionBody2', 'The downside is setup time and limits: Notion has no native interactive maps or fantasy calendars, and free accounts now have a 5,000-block limit (which also counts deleted blocks in trash), so large campaigns can run into a paywall.') }}
      <NuxtLink :to="localePath('/kanka-vs-notion')" class="link font-semibold ml-1">
        {{ $t('freeWorldbuilding.notionLink', 'Read our full Kanka vs Notion comparison.') }}
      </NuxtLink>
    </p>

    <h2 class="text-purple">{{ $t('freeWorldbuilding.campfireTitle', '5. Campfire Writing') }}</h2>
    <p>{{ $t('freeWorldbuilding.campfireBody1', 'Campfire Writing uses a modular layout tailored for novelists, with dedicated panels for characters, magic systems, timelines, and manuscripts.') }}</p>
    <p>{{ $t('freeWorldbuilding.campfireBody2', 'Its free plan lets you test the interface, but it puts tight caps on each module (for example, a small number of characters, locations, or timeline events). Building a full fantasy setting usually requires buying modules or a subscription.') }}</p>

    <h2 class="text-purple">{{ $t('freeWorldbuilding.lkTitle', '6. LegendKeeper') }}</h2>
    <p>{{ $t('freeWorldbuilding.lkBody1', 'LegendKeeper is a sleek, visual atlas and whiteboard tool built around interactive maps and nested wiki pages.') }}</p>
    <p>
      {{ $t('freeWorldbuilding.lkBody2', 'LegendKeeper does not have a free-forever plan. It offers a short free trial, after which you need an active paid subscription to keep editing your world.') }}
      <NuxtLink :to="localePath('/kanka-vs-legendkeeper')" class="link font-semibold ml-1">
        {{ $t('freeWorldbuilding.lkLink', 'Read our full Kanka vs LegendKeeper comparison.') }}
      </NuxtLink>
    </p>

    <h2 class="text-purple">{{ $t('freeWorldbuilding.howToTitle', 'How to pick the right free worldbuilding tool') }}</h2>
    <ul class="list-disc ml-4 flex flex-col gap-2">
      <li>{{ $t('freeWorldbuilding.howTo1', 'Check if private worlds are free: if you run an RPG campaign, you probably do not want players reading your GM notes.') }}</li>
      <li>{{ $t('freeWorldbuilding.howTo2', 'Look for built-in player permissions: sharing only what players should see saves hours of copying notes between docs.') }}</li>
      <li>{{ $t('freeWorldbuilding.howTo3', 'Check native maps and calendars: having pins, timelines, and custom dates built in beats maintaining fragile plugins.') }}</li>
      <li>{{ $t('freeWorldbuilding.howTo4', 'Make sure you can export your work: never lock years of lore inside a tool that puts exports behind a paywall.') }}</li>
    </ul>

  </Section>

  <Section>
    <h2 class="text-purple">{{ $t('freeWorldbuilding.faqTitle', 'Frequently asked questions') }}</h2>
    <PricingFaq :faqs="faqs" />
  </Section>

  <Section>
    <p>
      <a :href="registerUrl" rel="nofollow" class="btn-round rounded-full" @click="trackRegisterClick('free_worldbuilding_websites')">
          {{ $t('freeWorldbuilding.ctaLink', 'Start building your world free in Kanka') }}
      </a>
    </p>
  </Section>

  <Section>
    <h2 class="text-purple text-2xl">{{ $t('comparisonCommon.moreComparisons', 'More comparisons') }}</h2>
    <div class="flex flex-wrap gap-4 justify-center">
      <NuxtLink :to="localePath('/kanka-vs-worldanvil')" class="btn">
        {{ $t('comparisonCommon.vsWorldAnvil', 'Kanka vs World Anvil') }}
      </NuxtLink>
      <NuxtLink :to="localePath('/kanka-vs-legendkeeper')" class="btn">
        {{ $t('comparisonCommon.vsLegendKeeper', 'Kanka vs LegendKeeper') }}
      </NuxtLink>
      <NuxtLink :to="localePath('/kanka-vs-obsidian')" class="btn">
        {{ $t('comparisonCommon.vsObsidian', 'Kanka vs Obsidian') }}
      </NuxtLink>
      <NuxtLink :to="localePath('/kanka-vs-notion')" class="btn">
        {{ $t('comparisonCommon.vsNotion', 'Kanka vs Notion') }}
      </NuxtLink>
      <NuxtLink :to="localePath('/kanka-foundry-vtt-roll20')" class="btn">
        {{ $t('comparisonCommon.vttCompanion', 'Kanka + Foundry VTT & Roll20') }}
      </NuxtLink>
    </div>
  </Section>
</template>

<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
const registerUrl = useRegisterUrl('free_worldbuilding_websites')

const comparisonRows = computed(() => [
  {
    highlight: true,
    tool: 'Kanka',
    freePlan: t('freeWorldbuilding.table.kankaFree', 'Unlimited campaigns, entries & players'),
    privateFree: t('freeWorldbuilding.table.kankaPrivate', 'Yes (private by default)'),
    bestFor: t('freeWorldbuilding.table.kankaBestFor', 'RPG campaigns, lore wikis & groups'),
  },
  {
    highlight: false,
    tool: 'World Anvil',
    freePlan: t('freeWorldbuilding.table.waFree', 'Limited worlds & articles'),
    privateFree: t('freeWorldbuilding.table.waPrivate', 'No (paid tiers required)'),
    bestFor: t('freeWorldbuilding.table.waBestFor', 'Public wikis & novelists'),
  },
  {
    highlight: false,
    tool: 'Obsidian',
    freePlan: t('freeWorldbuilding.table.obsidianFree', 'Free local app (Sync & Publish paid)'),
    privateFree: t('freeWorldbuilding.table.obsidianPrivate', 'Yes (local files)'),
    bestFor: t('freeWorldbuilding.table.obsidianBestFor', 'Solo offline Markdown notes'),
  },
  {
    highlight: false,
    tool: 'Notion',
    freePlan: t('freeWorldbuilding.table.notionFree', '5,000-block limit (includes trash)'),
    privateFree: t('freeWorldbuilding.table.notionPrivate', 'Yes'),
    bestFor: t('freeWorldbuilding.table.notionBestFor', 'Custom DIY databases'),
  },
  {
    highlight: false,
    tool: 'Campfire Writing',
    freePlan: t('freeWorldbuilding.table.campfireFree', 'Small item caps per module'),
    privateFree: t('freeWorldbuilding.table.campfirePrivate', 'Yes'),
    bestFor: t('freeWorldbuilding.table.campfireBestFor', 'Novel planning'),
  },
  {
    highlight: false,
    tool: 'LegendKeeper',
    freePlan: t('freeWorldbuilding.table.lkFree', 'Short free trial only'),
    privateFree: t('freeWorldbuilding.table.lkPrivate', 'No (subscription required)'),
    bestFor: t('freeWorldbuilding.table.lkBestFor', 'Visual map atlases'),
  },
  {
    highlight: false,
    tool: 'Fantasia Archive',
    freePlan: t('freeWorldbuilding.table.fantasiaFree', 'Free desktop app (offline)'),
    privateFree: t('freeWorldbuilding.table.fantasiaPrivate', 'Yes (local files)'),
    bestFor: t('freeWorldbuilding.table.fantasiaBestFor', 'Offline solo worldbuilding'),
  },
])

const faqs = computed(() => [
  {
    id: 'best-free-worldbuilding',
    q: t('freeWorldbuilding.faq.q1', 'What is the best free worldbuilding website right now?'),
    a: t('freeWorldbuilding.faq.a1', 'Kanka is the most complete free worldbuilding website for most creators because it gives you unlimited campaigns, unlimited entries, private worlds, interactive maps, custom calendars, and player permissions at no cost.'),
  },
  {
    id: 'private-worlds-free',
    q: t('freeWorldbuilding.faq.q2', 'Which free worldbuilding websites let you keep your world private?'),
    a: t('freeWorldbuilding.faq.a2', 'Kanka keeps your campaigns private by default on the free plan. Obsidian and Fantasia Archive are private on your local device, and Notion is private for personal workspaces. World Anvil requires a paid tier for private worlds.'),
  },
  {
    id: 'free-dnd-worldbuilding',
    q: t('freeWorldbuilding.faq.q3', 'What is the best free worldbuilding tool for D&D groups?'),
    a: t('freeWorldbuilding.faq.a3', "Kanka is built for D&D and tabletop RPG groups. You can invite unlimited players for free, link NPCs and locations with {'@'}mentions, and hide GM secrets per entry or map pin."),
  },
  {
    id: 'free-export',
    q: t('freeWorldbuilding.faq.q4', 'Can I export my world from Kanka on the free plan?'),
    a: t('freeWorldbuilding.faq.a4', 'Yes. Every Kanka user can export their entire campaign data anytime on the free plan, with no paywall or lock-in.'),
  },
])

useSeo({
  title: 'Best Free Worldbuilding Websites (2026): Honest Comparison',
  description: 'Compare the best free worldbuilding websites in 2026: Kanka, World Anvil, Obsidian, Notion, Campfire, and LegendKeeper. See which free plans allow private worlds.',
  path: '/free-worldbuilding-websites',
  schemas: [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://kanka.io" },
        { "@type": "ListItem", "position": 2, "name": "Free Worldbuilding Websites", "item": "https://kanka.io/free-worldbuilding-websites" },
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is the best free worldbuilding website right now?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Kanka is the most complete free worldbuilding website for most creators because it gives you unlimited campaigns, unlimited entries, private worlds, interactive maps, custom calendars, and player permissions at no cost."
          }
        },
        {
          "@type": "Question",
          "name": "Which free worldbuilding websites let you keep your world private?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Kanka keeps your campaigns private by default on the free plan. Obsidian and Fantasia Archive are private on your local device, and Notion is private for personal workspaces. World Anvil requires a paid tier for private worlds."
          }
        },
        {
          "@type": "Question",
          "name": "What is the best free worldbuilding tool for D&D groups?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Kanka is built for D&D and tabletop RPG groups. You can invite unlimited players for free, link NPCs and locations with @mentions, and hide GM secrets per entry or map pin."
          }
        },
        {
          "@type": "Question",
          "name": "Can I export my world from Kanka on the free plan?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Every Kanka user can export their entire campaign data anytime on the free plan, with no paywall or lock-in."
          }
        }
      ]
    }
  ],
})
</script>
