<template>
  <BaseHero
      :title="$t('vttCompanion.title', 'Kanka + Foundry VTT & Roll20')"
      :lead="$t('vttCompanion.lead', 'Your VTT runs combat, tokens, and dice rolls. Kanka runs your living world, player lore portal, calendars, and session history—so your tabletop stays fast and your campaign stays organized between sessions.')" />

  <Section align="left">

    <h2 class="text-purple">{{ $t('vttCompanion.divisionTitle', 'Why GMs pair Kanka with a Virtual Tabletop') }}</h2>
    <p>{{ $t('vttCompanion.divisionBody1', 'Virtual Tabletops like Foundry VTT and Roll20 are built for running live encounters: tactical battlemaps, dynamic lighting, character sheets, and automated rolls. When you try to cram hundreds of NPCs, world histories, calendars, and player-facing lore into VTT journals, worlds slow down and players can only read notes when the game server is online.') }}</p>
    <p>{{ $t('vttCompanion.divisionBody2', 'Pairing Kanka with your VTT gives each tool the job it does best: Kanka acts as your always-online, searchable campaign wiki and prep hub, while Foundry VTT or Roll20 stays lean and fast for game night.') }}</p>

    <div class="overflow-x-auto w-full my-6 rounded-xl border border-light/40">
      <table class="w-full text-left border-collapse">
        <thead>
          <tr class="border-b border-light/40 text-dark">
            <th class="py-4 px-5 font-semibold text-sm uppercase tracking-wide text-purple/80">
              {{ $t('vttCompanion.table.colJob', 'Campaign job') }}
            </th>
            <th class="py-4 px-5 font-semibold text-sm uppercase tracking-wide text-purple">
              Kanka
            </th>
            <th class="py-4 px-5 font-semibold text-sm uppercase tracking-wide text-dark/80">
              {{ $t('vttCompanion.table.colVtt', 'Foundry VTT / Roll20') }}
            </th>
          </tr>
        </thead>
        <tbody class="divide-y divide-light/30 text-sm md:text-base text-dark">
          <tr v-for="(row, idx) in divisionRows" :key="idx">
            <td class="py-4 px-5 font-semibold text-purple align-top">{{ row.job }}</td>
            <td class="py-4 px-5 bg-purple/5 align-top">{{ row.kanka }}</td>
            <td class="py-4 px-5 align-top">{{ row.vtt }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <h2 class="text-purple">{{ $t('vttCompanion.foundryTitle', 'Using Kanka with Foundry VTT (Kanka-Foundry Module)') }}</h2>
    <p>{{ $t('vttCompanion.foundryBody1', 'Foundry VTT has a popular, actively maintained community module called Kanka-Foundry that connects directly to your Kanka campaign via Kanka’s REST API.') }}</p>
    <ul class="list-disc ml-5 flex flex-col gap-2">
      <li>{{ $t('vttCompanion.foundryBullet1', 'Sync characters, locations, organizations, items, quests, and notes straight from Kanka into Foundry VTT Journal Entries.') }}</li>
      <li>{{ $t('vttCompanion.foundryBullet2', 'Automatically preserve rich text, portraits, metadata summaries, and dynamic cross-links between imported entries.') }}</li>
      <li>{{ $t('vttCompanion.foundryBullet3', 'Map Kanka visibility settings into Foundry ownership permissions so GM secrets stay hidden.') }}</li>
      <li>{{ $t('vttCompanion.foundryBullet4', 'Prep anywhere in Kanka on laptop, tablet, or phone—then pull updates into Foundry before game night.') }}</li>
    </ul>
    <p>
      <strong>{{ $t('vttCompanion.foundrySetupLabel', 'Quick setup:') }}</strong>
      {{ $t('vttCompanion.foundrySetupSteps', 'Install Kanka-Foundry from Foundry’s Add-on Modules browser, generate a free API token in your Kanka account settings, and paste your token and Campaign ID into the module settings.') }}
      <a href="https://github.com/eXaminator/kanka-foundry" target="_blank" rel="noopener noreferrer" class="link font-semibold ml-1">
        {{ $t('vttCompanion.foundryModuleLink', 'View Kanka-Foundry on GitHub') }}
      </a>
    </p>

    <Preview
        url="images/screenshots/thaelia-dashboard.png"
        :alt="$t('vttCompanion.preview1Alt', 'Kanka campaign dashboard organizing NPCs, locations, and session prep alongside a VTT')"
        asset
    >
      {{ $t('vttCompanion.preview1Caption', 'Keep your entire world accessible 24/7 in Kanka—even when your Foundry VTT server is offline.') }}
    </Preview>

    <h2 class="text-purple">{{ $t('vttCompanion.roll20Title', 'Using Kanka alongside Roll20') }}</h2>
    <p>{{ $t('vttCompanion.roll20Body1', 'Roll20 shines at quick browser-based maps, tokens, and character sheets, but large handout folders quickly become slow to search and hard to organize across long campaigns.') }}</p>
    <p>{{ $t('vttCompanion.roll20Body2', 'GMs who pair Kanka with Roll20 keep Roll20 focused on active battlemaps and tokens while using Kanka as the persistent campaign portal:') }}</p>
    <ul class="list-disc ml-5 flex flex-col gap-2">
      <li>{{ $t('vttCompanion.roll20Bullet1', 'Link Kanka character, faction, and location URLs directly inside Roll20 character bios or pinned handouts.') }}</li>
      <li>{{ $t('vttCompanion.roll20Bullet2', 'Give players 24/7 mobile-friendly access to session recaps, regional maps, and lore between games without cluttering Roll20 storage limits.') }}</li>
      <li>{{ $t('vttCompanion.roll20Bullet3', 'Keep all GM prep, secrets, and custom calendars in Kanka—private by default on the free plan.') }}</li>
    </ul>

    <Preview
        url="images/screenshots/article-visibility.png"
        :alt="$t('vttCompanion.preview2Alt', 'Kanka granular permissions keeping GM secrets safe from players')"
        asset
    >
      {{ $t('vttCompanion.preview2Caption', 'Reveal entries, quests, and map pins to players as they discover them—with zero spoiler risk.') }}
    </Preview>

    <SwitcherCallout
      :title="$t('vttCompanion.calloutTitle', 'Already have campaign notes in Markdown or spreadsheets?')"
      :body="$t('vttCompanion.calloutBody', 'Bring your existing world into Kanka in minutes using the built-in free CSV and Markdown importer, then connect Foundry VTT or link straight from Roll20.')"
      tracking="vtt_companion_mid"
      :cta="$t('vttCompanion.ctaLink', 'Create your free VTT companion world')"
    />

  </Section>

  <Section>
    <h2 class="text-purple">{{ $t('vttCompanion.faqTitle', 'Frequently asked questions') }}</h2>
    <PricingFaq :faqs="faqs" />
  </Section>

  <Section>
    <p>
      <a :href="registerUrl" rel="nofollow" class="btn-round rounded-full" @click="trackRegisterClick('vtt_companion')">
        {{ $t('vttCompanion.ctaLink', 'Create your free VTT companion world') }}
      </a>
    </p>
  </Section>

  <Section>
    <h2 class="text-purple text-2xl">{{ $t('comparisonCommon.moreComparisons', 'More comparisons') }}</h2>
    <div class="flex flex-wrap gap-4 justify-center">
      <NuxtLink :to="localePath('/kanka-vs-worldanvil')" class="btn">
        {{ $t('comparisonCommon.vsWorldAnvil', 'Kanka vs World Anvil') }}
      </NuxtLink>
      <NuxtLink :to="localePath('/kanka-vs-obsidian')" class="btn">
        {{ $t('comparisonCommon.vsObsidian', 'Kanka vs Obsidian') }}
      </NuxtLink>
      <NuxtLink :to="localePath('/kanka-vs-legendkeeper')" class="btn">
        {{ $t('comparisonCommon.vsLegendKeeper', 'Kanka vs LegendKeeper') }}
      </NuxtLink>
      <NuxtLink :to="localePath('/kanka-vs-notion')" class="btn">
        {{ $t('comparisonCommon.vsNotion', 'Kanka vs Notion') }}
      </NuxtLink>
    </div>
  </Section>
</template>

<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
const registerUrl = useRegisterUrl('vtt_companion')

const divisionRows = computed(() => [
  {
    job: t('vttCompanion.table.loreJob', 'World wiki, NPCs & interconnected lore'),
    kanka: t('vttCompanion.table.loreKanka', "20+ structured categories, {'@'}mentions, relationship webs, instant search"),
    vtt: t('vttCompanion.table.loreVtt', 'Basic flat journal folders; slows down with large worlds'),
  },
  {
    job: t('vttCompanion.table.betweenJob', 'Between-session player access'),
    kanka: t('vttCompanion.table.betweenKanka', 'Always online on desktop, tablet, and phone—even when your VTT is off'),
    vtt: t('vttCompanion.table.betweenVtt', 'Foundry requires server uptime; Roll20 journals are awkward on mobile'),
  },
  {
    job: t('vttCompanion.table.timeJob', 'Calendars, timelines & quests'),
    kanka: t('vttCompanion.table.timeKanka', 'Native fantasy calendars with moons, era timelines, and quest trackers'),
    vtt: t('vttCompanion.table.timeVtt', 'Requires extra modules or manual handout tracking'),
  },
  {
    job: t('vttCompanion.table.combatJob', 'Tactical combat, tokens & dice'),
    kanka: t('vttCompanion.table.combatKanka', 'Stores stats, abilities, and inventories as reference'),
    vtt: t('vttCompanion.table.combatVtt', 'Purpose-built for battlemaps, dynamic lighting, tokens, and rolls'),
  },
  {
    job: t('vttCompanion.table.syncJob', 'Integration'),
    kanka: t('vttCompanion.table.syncKanka', 'Free REST API + Kanka-Foundry module + MCP server for AI assistants'),
    vtt: t('vttCompanion.table.syncVtt', 'Foundry imports Kanka journals via Kanka-Foundry; Roll20 links out cleanly'),
  },
])

const faqs = computed(() => [
  {
    id: 'vtt-foundry-plugin',
    q: t('vttCompanion.faq.q1', 'Does Kanka integrate with Foundry VTT?'),
    a: t('vttCompanion.faq.a1', 'Yes. The popular community Kanka-Foundry module connects to your Kanka campaign using a Kanka API token and imports characters, locations, organizations, items, and notes into Foundry VTT as linked Journal Entries.'),
  },
  {
    id: 'vtt-foundry-free',
    q: t('vttCompanion.faq.q2', 'Do I need a paid Kanka plan to use Kanka with Foundry VTT or Roll20?'),
    a: t('vttCompanion.faq.a2', 'No. Kanka’s free Kobold plan includes unlimited campaigns, unlimited entries, unlimited players, and REST API access so you can use Kanka alongside Foundry VTT or Roll20 for free. Paid tiers increase API rate limits up to 90 requests/minute and unlock larger file uploads.'),
  },
  {
    id: 'vtt-roll20-workflow',
    q: t('vttCompanion.faq.q3', 'How do GMs use Kanka with Roll20?'),
    a: t('vttCompanion.faq.a3', 'Most Roll20 GMs use Roll20 for live battlemaps, tokens, and dice while keeping all NPCs, factions, regional maps, and session recaps in Kanka—linking directly to Kanka pages from Roll20 handouts so the tabletop stays fast and players can read lore on any device.'),
  },
  {
    id: 'vtt-replace',
    q: t('vttCompanion.faq.q4', 'Does Kanka replace Foundry VTT or Roll20?'),
    a: t('vttCompanion.faq.a4', 'No—they are companions. Foundry VTT and Roll20 handle tactical maps, tokens, and dice rolling; Kanka handles long-term worldbuilding, campaign memory, custom calendars, timelines, and player-safe lore.'),
  },
])

useSeo({
  title: 'Kanka + Foundry VTT & Roll20: Companion Campaign Manager',
  description: 'Pair Kanka with Foundry VTT (via Kanka-Foundry) or Roll20. Keep your VTT fast for combat while Kanka runs your always-online world wiki, maps, calendars, and secrets.',
  path: '/kanka-foundry-vtt-roll20',
  schemas: [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://kanka.io" },
        { "@type": "ListItem", "position": 2, "name": "Kanka + Foundry VTT & Roll20", "item": "https://kanka.io/kanka-foundry-vtt-roll20" },
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": faqs.value.map(item => ({
        "@type": "Question",
        "name": item.q,
        "acceptedAnswer": { "@type": "Answer", "text": item.a },
      })),
    },
  ],
})
</script>
