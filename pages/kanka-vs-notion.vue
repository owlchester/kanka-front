<template>
  <BaseHero
      :title="$t('comparisonNotion.title', 'Kanka vs Notion for D&D & Worldbuilding')"
      :lead="$t('comparisonNotion.lead', 'Notion is a versatile all-in-one workspace for notes and databases. Kanka is a purpose-built worldbuilding and RPG campaign manager—giving you interactive maps, custom calendars, timelines, and granular player permissions out of the box, without spending hours building templates.')" />

  <article class="reading comparison">
    <h2 class="text-purple">{{ $t('comparisonNotion.tableTitle', 'At a glance: Kanka vs Notion') }}</h2>
    <ComparisonTable competitor="Notion" :rows="comparisonRows" />

    <SwitcherCallout
      :title="$t('comparisonNotion.switcherTitle', 'Export from Notion and import into Kanka for free')"
      :body="$t('comparisonNotion.switcherBody', 'Already built NPC databases or session notes in Notion? Export your Notion workspace as Markdown & CSV and import it straight into Kanka for free on the Kobold plan—zero block limits, zero manual copy-pasting.')"
      tracking="vs_notion_switcher"
    />

    <h2 class="text-purple">{{ $t('comparisonNotion.setupTitle', 'Ready in Minutes vs. DIY Template Engineering') }}</h2>
    <p>{{ $t('comparisonNotion.setupBody1', "Notion is a blank canvas. Running a D&D campaign or building a fictional world in Notion usually means hunting down community templates, wiring relational databases together, and maintaining rollups for NPCs, locations, sessions, and quests.") }}</p>
    <p>{{ $t('comparisonNotion.setupBody2', "Kanka is built specifically for worldbuilders and game masters from day one. Characters, locations, organizations, quests, items, and 20+ other categories are already connected with {'@'}mentions and relationship webs—so you spend your prep time creating lore, not debugging database formulas.") }}</p>

    <Preview
        url="images/screenshots/thaelia-dashboard.png"
        :width="2820"
        :height="1674"
        :alt="$t('comparisonNotion.preview1Alt', 'Kanka campaign dashboard with structured RPG categories and quick links')"
        asset
        >
        {{ $t('comparisonNotion.preview1Caption', "Structured categories, dashboards, and {'@'}mentions work together immediately—no template setup needed.") }}
    </Preview>

    <h2 class="text-purple">{{ $t('comparisonNotion.visualTitle', 'Native Interactive Maps, Calendars & Timelines') }}</h2>
    <p>{{ $t('comparisonNotion.visualBody1', 'Notion has no native interactive map viewer, fantasy calendar builder, or era-based timeline. Embedding third-party widgets or maintaining flat tables makes it hard to visualize geography and history.') }}</p>
    <p>{{ $t('comparisonNotion.visualBody2', 'Kanka includes multi-layer interactive maps with permission-aware pins and polygons, custom fantasy calendars (with moons, seasons, and automatic character ages), and interactive timelines linked directly to your world entries.') }}</p>

    <Preview
        url="images/screenshots/maps.png"
        :width="1341"
        :height="840"
        :alt="$t('comparisonNotion.preview2Alt', 'Kanka interactive map with layers, polygons, and custom pins')"
        asset
        >
        {{ $t('comparisonNotion.preview2Caption', 'Upload world or regional maps, draw territories, and pin locations with per-player visibility.') }}
    </Preview>

    <Preview
        url="images/screenshots/timelines.png"
        :width="1341"
        :height="840"
        :alt="$t('comparisonNotion.preview3Alt', 'Kanka interactive timeline organized by eras and linked entries')"
        asset
        >
        {{ $t('comparisonNotion.preview3Caption', 'Organize your world’s history across eras and link every event directly to characters and places.') }}
    </Preview>

    <h2 class="text-purple">{{ $t('comparisonNotion.permissionsTitle', 'Spoiler-Free Player Sharing & Role Permissions') }}</h2>
    <p>{{ $t('comparisonNotion.permissionsBody1', 'Sharing a Notion workspace with your players without leaking GM secrets requires splitting private and public databases or paying for per-member workspace seats as your group grows.') }}</p>
    <p>{{ $t('comparisonNotion.permissionsBody2', 'Kanka lets you invite unlimited players for free and control visibility per entity, attribute, relation, or map pin. You can even preview your campaign as a specific player to verify secrets stay hidden.') }}</p>

    <h2 class="text-purple">{{ $t('comparisonNotion.decisionTitle', 'Which one should you choose?') }}</h2>
    <div>
      <h3>{{ $t('comparisonNotion.chooseKankaTitle', 'Choose Kanka if...') }}</h3>
      <ul class="list-disc ml-4">
        <li>{{ $t('comparisonNotion.chooseKanka1', 'You want a free-forever worldbuilding and D&D campaign manager with unlimited entries and no block limits') }}</li>
        <li>{{ $t('comparisonNotion.chooseKanka2', 'You need interactive maps, custom fantasy calendars, and timelines linked to your lore') }}</li>
        <li>{{ $t('comparisonNotion.chooseKanka3', 'You want spoiler-free player permissions and unlimited free collaborators') }}</li>
        <li>{{ $t('comparisonNotion.chooseKanka4', 'You value an independent, source-available platform with full campaign export anytime') }}</li>
      </ul>
    </div>
    <div>
      <h3>{{ $t('comparisonNotion.chooseNotionTitle', 'Choose Notion if...') }}</h3>
      <ul class="list-disc ml-4">
        <li>{{ $t('comparisonNotion.chooseNotion1', 'You already live in Notion for work or study and want your campaign in the same workspace') }}</li>
        <li>{{ $t('comparisonNotion.chooseNotion2', 'You enjoy designing custom databases, Kanban boards, and workflows from scratch') }}</li>
        <li>{{ $t('comparisonNotion.chooseNotion3', 'You do not need native maps, fantasy calendars, or granular RPG player permissions') }}</li>
      </ul>
    </div>

  </article>

  <Section>
    <Testimonial
        user="Gaelyn"
        :title="$t('comparisonNotion.testimonialRole', '30+ year GM & subscriber')">
        {{ $t('comparisonNotion.testimonialQuote', '"After decades of scattered notebooks and general-purpose tools, Kanka gives me one place where every NPC, faction, and location connects naturally during a live session."') }}
    </Testimonial>
  </Section>

  <Section>
    <h2 class="text-purple">{{ $t('comparisonNotion.faqTitle', 'Frequently asked questions') }}</h2>
    <PricingFaq :faqs="faqs" />
  </Section>

  <Section tinted>
    <h2 class="text-purple text-2xl">{{ $t('comparisonCommon.moreComparisons', 'More comparisons') }}</h2>
    <div class="flex flex-wrap gap-4 justify-center">
      <NuxtLink :to="localePath('/kanka-vs-worldanvil')" class="link underline underline-offset-4">
        {{ $t('comparisonCommon.vsWorldAnvil', 'Kanka vs World Anvil') }}
      </NuxtLink>
      <NuxtLink :to="localePath('/kanka-vs-obsidian')" class="link underline underline-offset-4">
        {{ $t('comparisonCommon.vsObsidian', 'Kanka vs Obsidian') }}
      </NuxtLink>
      <NuxtLink :to="localePath('/kanka-vs-legendkeeper')" class="link underline underline-offset-4">
        {{ $t('comparisonCommon.vsLegendKeeper', 'Kanka vs LegendKeeper') }}
      </NuxtLink>
      <NuxtLink :to="localePath('/kanka-foundry-vtt-roll20')" class="link underline underline-offset-4">
        {{ $t('comparisonCommon.vttCompanion', 'Kanka + Foundry VTT & Roll20') }}
      </NuxtLink>
    </div>
  </Section>

  <RegistrationBanner id="register">
    <h2>{{ $t('index.register.title') }}</h2>
    <a :href="registerUrl" rel="nofollow" class="btn-round rounded-full" @click="trackRegisterClick('vs_notion')">
      {{ $t('comparisonNotion.ctaLink', 'Start your free campaign in Kanka') }}
    </a>
  </RegistrationBanner>
</template>

<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
const registerUrl = useRegisterUrl('vs_notion')

const comparisonRows = computed(() => [
  {
    feature: t('comparisonNotion.table.freePlan', 'Free plan'),
    kanka: t('comparisonNotion.table.freePlanKanka', 'Free forever (unlimited campaigns, entries & players, no block limits)'),
    competitor: t('comparisonNotion.table.freePlanComp', 'Free personal plan has a 5,000-block cap (including deleted blocks in trash) plus guest/team limits'),
  },
  {
    feature: t('comparisonNotion.table.setup', 'Setup time & learning curve'),
    kanka: t('comparisonNotion.table.setupKanka', 'Ready out of the box in minutes'),
    competitor: t('comparisonNotion.table.setupComp', 'Requires building or importing custom templates & databases'),
  },
  {
    feature: t('comparisonNotion.table.structure', 'RPG & worldbuilding structure'),
    kanka: t('comparisonNotion.table.structureKanka', '20+ dedicated categories + custom categories & quests'),
    competitor: t('comparisonNotion.table.structureComp', 'Generic pages & databases you must structure yourself'),
  },
  {
    feature: t('comparisonNotion.table.maps', 'Interactive maps'),
    kanka: t('comparisonNotion.table.mapsKanka', 'Built-in multi-layer maps, pins, polygons & player visibility'),
    competitor: t('comparisonNotion.table.mapsComp', 'Not built in (requires external embeds)'),
  },
  {
    feature: t('comparisonNotion.table.calendars', 'Custom calendars & timelines'),
    kanka: t('comparisonNotion.table.calendarsKanka', 'Native fantasy calendars, moons, seasons & era timelines'),
    competitor: t('comparisonNotion.table.calendarsComp', 'Basic real-world date/timeline views only'),
  },
  {
    feature: t('comparisonNotion.table.permissions', 'Player permissions & secrets'),
    kanka: t('comparisonNotion.table.permissionsKanka', 'Granular per-entry, per-pin & per-attribute secrets free'),
    competitor: t('comparisonNotion.table.permissionsComp', 'Page-level sharing; hiding GM spoilers requires separate databases'),
  },
  {
    feature: t('comparisonNotion.table.mentions', "Search & {'@'}mentions"),
    kanka: t('comparisonNotion.table.mentionsKanka', "Instant {'@'}mentions, backlinks & relationship webs"),
    competitor: t('comparisonNotion.table.mentionsComp', "{'@'}mentions and page links across workspace"),
  },
  {
    feature: t('comparisonNotion.table.ownership', 'Data ownership & export'),
    kanka: t('comparisonNotion.table.ownershipKanka', 'Full campaign export anytime; source-available on GitHub'),
    competitor: t('comparisonNotion.table.ownershipComp', 'Markdown/CSV/HTML export; closed-source SaaS'),
  },
  {
    feature: t('comparisonCommon.table.importer', 'Import & migration'),
    kanka: t('comparisonCommon.table.importerKanka', 'Free built-in CSV & Markdown importer + full export anytime'),
    competitor: t('comparisonNotion.table.importerComp', 'Imports Markdown/CSV, but subject to 5,000-block free cap'),
  },
  {
    feature: t('comparisonCommon.table.mcp', 'AI assistant MCP server'),
    kanka: t('comparisonCommon.table.mcpKanka', 'Official read/write MCP server (Wyvern & Elemental)'),
    competitor: t('comparisonNotion.table.mcpComp', 'Notion MCP / paid Notion AI add-ons'),
  },
])

const faqs = computed(() => [
  {
    id: 'notion-better',
    q: t('comparisonNotion.faq.q1', 'Is Kanka better than Notion for D&D and worldbuilding?'),
    a: t('comparisonNotion.faq.a1', 'If you want to start playing or worldbuilding right away, yes. Kanka includes RPG-specific categories, interactive maps, custom fantasy calendars, timelines, and spoiler-free player permissions out of the box—whereas Notion requires hours of template and database setup.'),
  },
  {
    id: 'notion-free',
    q: t('comparisonNotion.faq.q2', 'Is Kanka free for my whole D&D group?'),
    a: t('comparisonNotion.faq.a2', 'Yes. Kanka’s free plan includes unlimited campaigns, unlimited entries, and unlimited players with role-based permissions—with no per-seat pricing or block caps (unlike Notion’s 5,000-block free-tier limit, which even counts deleted blocks in trash).'),
  },
  {
    id: 'notion-maps',
    q: t('comparisonNotion.faq.q3', 'Can Kanka replace Notion templates for maps and calendars?'),
    a: t('comparisonNotion.faq.a3', 'Yes. Kanka has native multi-layer maps with clickable pins and polygons, plus custom fantasy calendars with moons, seasons, and automatic character age tracking—features Notion does not support natively.'),
  },
  {
    id: 'notion-export',
    q: t('comparisonNotion.faq.q4', 'Can I export my worldbuilding data from Kanka?'),
    a: t('comparisonNotion.faq.a4', 'Yes. You can export your entire campaign anytime on any plan, including the free tier, with no paywall or lock-in.'),
  },
])

useSeo({
  title: 'Kanka vs Notion (2027): Purpose-Built RPG & Worldbuilding Alternative',
  description: 'Compare Kanka vs Notion for D&D campaigns and worldbuilding. Skip hours of template setup—get built-in maps, calendars, timelines, and player permissions free.',
  path: '/kanka-vs-notion',
  schemas: [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://kanka.io" },
        { "@type": "ListItem", "position": 2, "name": "Kanka vs Notion", "item": "https://kanka.io/kanka-vs-notion" },
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Is Kanka better than Notion for D&D and worldbuilding?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "If you want to start playing or worldbuilding right away, yes. Kanka includes RPG-specific categories, interactive maps, custom fantasy calendars, timelines, and spoiler-free player permissions out of the box—whereas Notion requires hours of template and database setup."
          }
        },
        {
          "@type": "Question",
          "name": "Is Kanka free for my whole D&D group?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Kanka's free plan includes unlimited campaigns, unlimited entries, and unlimited players with role-based permissions—with no per-seat pricing or block caps (unlike Notion's 5,000-block free-tier limit, which even counts deleted blocks in trash)."
          }
        },
        {
          "@type": "Question",
          "name": "Can Kanka replace Notion templates for maps and calendars?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Kanka has native multi-layer maps with clickable pins and polygons, plus custom fantasy calendars with moons, seasons, and automatic character age tracking—features Notion does not support natively."
          }
        },
        {
          "@type": "Question",
          "name": "Can I export my worldbuilding data from Kanka?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. You can export your entire campaign anytime on any plan, including the free tier, with no paywall or lock-in."
          }
        }
      ]
    }
  ],
})
</script>
