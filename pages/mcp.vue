<template>
  <BaseHero
    :title="$t('mcpPage.heroTitle', 'Kanka MCP Server: Connect Your AI Assistant to Your World')"
    :lead="$t('mcpPage.heroLead', 'Give Claude, ChatGPT, Cursor, or any MCP-compatible assistant full read, create, edit, and delete access to your Kanka campaigns—so you can prep sessions, check lore consistency, and update your world in seconds.')"
    :trailing="$t('mcpPage.heroTrailing', 'Included with Wyvern and Elemental subscriptions. Zero AI training on your lore—strictly opt-in.')"
  >
    <div class="flex flex-wrap items-center justify-center gap-4">
      <a
        :href="heroRegisterUrl"
        rel="nofollow"
        class="btn-round rounded-full"
        @click="trackRegisterClick('mcp_hero', { plan: 'wyvern', billing: 'yearly' })"
      >
        {{ $t('mcpPage.heroCta', 'Start free — unlock MCP with Wyvern') }}
      </a>
      <a
        :href="appMcpUrl"
        rel="nofollow"
        class="btn rounded-full bg-white/10 text-white border border-white/40 hover:bg-white/20 px-6 py-3 transition-colors"
      >
        {{ $t('mcpPage.appSetupCta', 'Already subscribed? Configure MCP in app') }} &rarr;
      </a>
    </div>
  </BaseHero>

  <Section id="capabilities">
    <div class="mx-auto lg:max-w-4xl flex flex-col gap-4">
      <h2 class="text-purple">{{ $t('mcpPage.capabilitiesTitle', 'A full read & write powerhouse for your campaign') }}</h2>
      <p>{{ $t('mcpPage.capabilitiesLead', 'Unlike read-only integrations, Kanka’s MCP server lets your assistant read, create, edit, and delete campaign entries—respecting your permissions and keeping your world structured.') }}</p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto w-full text-left">
      <div class="rounded-xl border border-light/40 bg-purple/5 p-6 flex flex-col gap-3">
        <span class="text-xs font-semibold uppercase tracking-wide text-purple">{{ $t('mcpPage.c1Badge', 'Read & Search') }}</span>
        <h3 class="text-purple font-bold text-xl">{{ $t('mcpPage.c1Title', 'Live Lore & Canon Checks') }}</h3>
        <p class="text-dark text-sm sm:text-base">{{ $t('mcpPage.c1Body', 'Ask your assistant who rules a city, what happened three sessions ago, or which factions have conflicting goals—pulled straight from your canonical Kanka entries.') }}</p>
      </div>

      <div class="rounded-xl border border-light/40 bg-purple/5 p-6 flex flex-col gap-3">
        <span class="text-xs font-semibold uppercase tracking-wide text-purple">{{ $t('mcpPage.c2Badge', 'Create') }}</span>
        <h3 class="text-purple font-bold text-xl">{{ $t('mcpPage.c2Title', 'Draft & Save Entries in One Step') }}</h3>
        <p class="text-dark text-sm sm:text-base">{{ $t('mcpPage.c2Body', 'Brainstorm NPCs, taverns, quests, or session recaps in your preferred assistant and save them straight into the right Kanka categories—no copy-paste busywork.') }}</p>
      </div>

      <div class="rounded-xl border border-light/40 bg-purple/5 p-6 flex flex-col gap-3">
        <span class="text-xs font-semibold uppercase tracking-wide text-purple">{{ $t('mcpPage.c3Badge', 'Edit') }}</span>
        <h3 class="text-purple font-bold text-xl">{{ $t('mcpPage.c3Title', 'Post-Session Updates in Seconds') }}</h3>
        <p class="text-dark text-sm sm:text-base">{{ $t('mcpPage.c3Body', 'Feed your rough session notes to your assistant to update NPC attitudes, quest objectives, party loot, and faction clocks directly in Kanka.') }}</p>
      </div>

      <div class="rounded-xl border border-light/40 bg-purple/5 p-6 flex flex-col gap-3">
        <span class="text-xs font-semibold uppercase tracking-wide text-purple">{{ $t('mcpPage.c4Badge', 'Delete & Organize') }}</span>
        <h3 class="text-purple font-bold text-xl">{{ $t('mcpPage.c4Title', 'Clean Up & Restructure Worlds') }}</h3>
        <p class="text-dark text-sm sm:text-base">{{ $t('mcpPage.c4Body', 'Prune scratchpad drafts, clean up duplicate entries, standardize descriptions, and reorganize sprawling multi-year campaigns without tedious manual clicking.') }}</p>
      </div>
    </div>
  </Section>

  <Section id="how-it-works">
    <div class="mx-auto lg:max-w-4xl flex flex-col gap-4">
      <h2 class="text-purple">{{ $t('mcpPage.howTitle', 'Connect in under 2 minutes') }}</h2>
      <p>{{ $t('mcpPage.howLead', 'Kanka’s official MCP server works out of the box with Claude Desktop, Claude Code, ChatGPT, Cursor, and any standard Model Context Protocol client.') }}</p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto w-full text-left">
      <div class="rounded-xl border border-light/40 p-6 flex flex-col gap-2">
        <span class="font-bold text-purple text-2xl">1</span>
        <h3 class="text-dark font-bold text-lg">{{ $t('mcpPage.step1Title', 'Open MCP settings in Kanka') }}</h3>
        <p class="text-dark text-sm">{{ $t('mcpPage.step1Body', 'Sign in with a Wyvern or Elemental plan and visit your in-app MCP configuration page.') }}</p>
      </div>

      <div class="rounded-xl border border-light/40 p-6 flex flex-col gap-2">
        <span class="font-bold text-purple text-2xl">2</span>
        <h3 class="text-dark font-bold text-lg">{{ $t('mcpPage.step2Title', 'Connect your MCP client') }}</h3>
        <p class="text-dark text-sm">{{ $t('mcpPage.step2Body', 'Copy your Kanka MCP server URL and authenticate cleanly from Claude, ChatGPT, Cursor, or your custom agent.') }}</p>
      </div>

      <div class="rounded-xl border border-light/40 p-6 flex flex-col gap-2">
        <span class="font-bold text-purple text-2xl">3</span>
        <h3 class="text-dark font-bold text-lg">{{ $t('mcpPage.step3Title', 'Read, edit & build together') }}</h3>
        <p class="text-dark text-sm">{{ $t('mcpPage.step3Body', 'Query lore, create characters, update quests after sessions, or clean up old notes directly from chat.') }}</p>
      </div>
    </div>
  </Section>

  <Section id="privacy">
    <div class="mx-auto lg:max-w-4xl flex flex-col gap-4">
      <h2 class="text-purple">{{ $t('mcpPage.ethicsTitle', 'Bring your own assistant. Zero forced AI.') }}</h2>
      <p>{{ $t('mcpPage.ethicsBody', 'Kanka has been independent and 100% subscriber-funded since 2017. We never train AI models on your campaigns, never inject AI-generated clutter into your workspace, and keep MCP strictly opt-in—so your world stays human-owned, private, and exportable anytime.') }}</p>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-4xl mx-auto w-full">
      <div class="rounded-xl border border-light/40 bg-purple/5 p-5 text-center flex flex-col gap-1.5">
        <div class="font-bold text-purple text-lg">{{ $t('mcpPage.trust1Title', '100% Opt-In') }}</div>
        <div class="text-sm text-dark">{{ $t('mcpPage.trust1Body', 'Only active if you explicitly connect a client') }}</div>
      </div>
      <div class="rounded-xl border border-light/40 bg-purple/5 p-5 text-center flex flex-col gap-1.5">
        <div class="font-bold text-purple text-lg">{{ $t('mcpPage.trust2Title', 'No AI Training') }}</div>
        <div class="text-sm text-dark">{{ $t('mcpPage.trust2Body', 'Kanka never trains models on your world or lore') }}</div>
      </div>
      <div class="rounded-xl border border-light/40 bg-purple/5 p-5 text-center flex flex-col gap-1.5">
        <div class="font-bold text-purple text-lg">{{ $t('mcpPage.trust3Title', 'Wyvern & Elemental') }}</div>
        <div class="text-sm text-dark">{{ $t('mcpPage.trust3Body', 'Included alongside 3+ premium campaigns & ad-free UX') }}</div>
      </div>
    </div>
  </Section>

  <Section id="faq">
    <h2 class="text-purple">{{ $t('mcpPage.faqTitle', 'Frequently asked questions') }}</h2>
    <PricingFaq :faqs="faqs" />
  </Section>

  <Section id="cta">
    <h2 class="text-purple">{{ $t('mcpPage.ctaTitle', 'Ready to connect your world to MCP?') }}</h2>
    <p class="lg:max-w-xl lg:mx-auto">{{ $t('mcpPage.ctaBody', 'Start your campaign free on Kobold, or jump straight into Wyvern to unlock the full read/write MCP server, 3 premium campaigns, and 25 MiB uploads.') }}</p>
    <div class="flex flex-wrap items-center justify-center gap-4">
      <a
        :href="bottomRegisterUrl"
        rel="nofollow"
        class="btn-round rounded-full"
        @click="trackRegisterClick('mcp_bottom', { plan: 'wyvern', billing: 'yearly' })"
      >
        {{ $t('mcpPage.heroCta', 'Start free — unlock MCP with Wyvern') }}
      </a>
      <NuxtLink :to="localePath('/pricing')" class="btn rounded-full">
        {{ $t('mcpPage.seePricing', 'View all plans & pricing') }}
      </NuxtLink>
    </div>
  </Section>
</template>

<script setup lang="ts">
import { SOFTWARE_APP_SCHEMA } from '~/composables/useSeo'

const { t } = useI18n()
const localePath = useLocalePath()
const runtimeConfig = useRuntimeConfig().public

const appMcpUrl = computed(() => `${runtimeConfig.app}/mcp`)
const heroRegisterUrl = useRegisterUrl('mcp_hero', { plan: 'wyvern', billing: 'yearly' })
const bottomRegisterUrl = useRegisterUrl('mcp_bottom', { plan: 'wyvern', billing: 'yearly' })

const faqs = computed(() => [
  {
    id: 'mcp-what-actions',
    q: t('mcpPage.faq.q1', 'What can an AI assistant do with Kanka’s MCP server?'),
    a: t('mcpPage.faq.a1', 'Kanka’s MCP server supports full read, create, edit, and delete workflows—so your connected assistant can search your world, verify canon, draft and create new entries, update existing characters or quests after a session, and clean up or delete outdated notes.'),
  },
  {
    id: 'mcp-which-clients',
    q: t('mcpPage.faq.q2', 'Which AI assistants work with Kanka MCP?'),
    a: t('mcpPage.faq.a2', 'Any client supporting the open Model Context Protocol (MCP) works—including Claude Desktop, Claude Code, ChatGPT (MCP connectors), Cursor, Windsurf, and custom developer agents.'),
  },
  {
    id: 'mcp-pricing',
    q: t('mcpPage.faq.q3', 'Which Kanka plans include MCP server access?'),
    a: t('mcpPage.faq.a3', 'MCP server access is included with the Wyvern ($9.99/mo or $8.33/mo billed yearly) and Elemental ($24.99/mo) subscriptions, alongside multiple premium campaigns, larger uploads, campaign importer, and an ad-free experience.'),
  },
  {
    id: 'mcp-privacy',
    q: t('mcpPage.faq.q4', 'Does Kanka use my campaign data to train AI?'),
    a: t('mcpPage.faq.a4', 'No. Kanka never trains AI models on your content and does not force AI features into your campaigns. MCP is 100% opt-in and only connects to the assistant you personally authorize.'),
  },
])

useSeo({
  title: 'Kanka MCP Server — Connect Claude, ChatGPT & Cursor to Your RPG World',
  description: 'Connect your AI assistant to your Kanka campaigns with Kanka’s official read/write MCP server. Read, create, edit, and delete lore, NPCs, and quests seamlessly.',
  path: '/mcp',
  schemas: [
    SOFTWARE_APP_SCHEMA,
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://kanka.io" },
        { "@type": "ListItem", "position": 2, "name": "MCP Server", "item": "https://kanka.io/mcp" },
      ],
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
