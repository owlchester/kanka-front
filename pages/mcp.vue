<template>
  <BaseHero
    :title="$t('mcpPage.heroTitle', 'Kanka MCP Server: Connect Your AI Assistant to Your World')"
    :lead="$t('mcpPage.heroLead', 'Connect Claude, ChatGPT, Cursor, Codex, or any MCP client to your Kanka worlds. Search full-text lore, inspect relationships, and create, update, or delete entries with your Kanka permissions intact.')"
    :trailing="$t('mcpPage.heroTrailing', 'Included with Wyvern and Elemental subscriptions. Strictly opt-in, with zero AI training on your lore.')"
  >
    <div class="flex flex-wrap items-center justify-center gap-4">
      <a
        :href="heroRegisterUrl"
        rel="nofollow"
        class="btn-round rounded-full"
        @click="trackRegisterClick('mcp_hero', { plan: 'wyvern', billing: 'yearly' })"
      >
        {{ $t('mcpPage.heroCta', 'Start free with Wyvern') }}
      </a>
      <a
        :href="appMcpUrl"
        class="btn rounded-full bg-white/10 text-white border border-white/40 hover:bg-white/20 px-6 py-3 transition-colors"
      >
        {{ $t('mcpPage.appSetupCta', 'Already subscribed? View setup guide') }} &rarr;
      </a>
    </div>
  </BaseHero>

  <Section id="capabilities">
    <div class="mx-auto lg:max-w-4xl flex flex-col gap-4">
      <h2 class="text-purple">{{ $t('mcpPage.capabilitiesTitle', 'Full read and write access, built around Kanka permissions') }}</h2>
      <p>{{ $t('mcpPage.capabilitiesLead', 'Your assistant can only see and change what your Kanka account can access. Private entries stay hidden, and new drafts from admins default to private until you review them.') }}</p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto w-full text-left">
      <div class="rounded-xl border border-light/40 bg-purple/5 p-6 flex flex-col gap-3">
        <span class="text-xs font-semibold uppercase tracking-wide text-purple">{{ $t('mcpPage.c1Badge', 'Read & Search') }}</span>
        <h3 class="text-purple font-bold text-xl">{{ $t('mcpPage.c1Title', 'Search lore and canon') }}</h3>
        <p class="text-dark text-sm sm:text-base">{{ $t('mcpPage.c1Body', 'Run full-text searches across entity descriptions, articles, and properties, or pull full dossiers with linked locations, tags, and relationships.') }}</p>
      </div>

      <div class="rounded-xl border border-light/40 bg-purple/5 p-6 flex flex-col gap-3">
        <span class="text-xs font-semibold uppercase tracking-wide text-purple">{{ $t('mcpPage.c2Badge', 'Create') }}</span>
        <h3 class="text-purple font-bold text-xl">{{ $t('mcpPage.c2Title', 'Draft entries in one step') }}</h3>
        <p class="text-dark text-sm sm:text-base">{{ $t('mcpPage.c2Body', 'Draft NPCs, locations, session recaps, properties, and entity relations straight into Kanka. New items created by admins default to private for review.') }}</p>
      </div>

      <div class="rounded-xl border border-light/40 bg-purple/5 p-6 flex flex-col gap-3">
        <span class="text-xs font-semibold uppercase tracking-wide text-purple">{{ $t('mcpPage.c3Badge', 'Edit') }}</span>
        <h3 class="text-purple font-bold text-xl">{{ $t('mcpPage.c3Title', 'Update notes after a session') }}</h3>
        <p class="text-dark text-sm sm:text-base">{{ $t('mcpPage.c3Body', 'Turn rough session notes into updated entries, character details, articles, and properties without manual copy-pasting.') }}</p>
      </div>

      <div class="rounded-xl border border-light/40 bg-purple/5 p-6 flex flex-col gap-3">
        <span class="text-xs font-semibold uppercase tracking-wide text-purple">{{ $t('mcpPage.c4Badge', 'Delete') }}</span>
        <h3 class="text-purple font-bold text-xl">{{ $t('mcpPage.c4Title', 'Clean up outdated drafts') }}</h3>
        <p class="text-dark text-sm sm:text-base">{{ $t('mcpPage.c4Body', 'Remove old scratchpad entries, articles, and properties directly from chat. Delete actions are marked for client confirmation.') }}</p>
      </div>
    </div>
  </Section>

  <Section id="how-it-works" tinted>
    <div class="mx-auto lg:max-w-4xl flex flex-col gap-4">
      <h2 class="text-purple">{{ $t('mcpPage.howTitle', 'Connect in minutes') }}</h2>
      <p>{{ $t('mcpPage.howLead', 'Point your MCP client to Kanka’s remote MCP server and sign in with OAuth. No API tokens to copy and no separate MCP settings to configure.') }}</p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto w-full text-left">
      <div class="rounded-xl border border-light/40 p-6 flex flex-col gap-2">
        <span class="font-bold text-purple text-2xl">1</span>
        <h3 class="text-dark font-bold text-lg">{{ $t('mcpPage.step1Title', 'Add the MCP server URL') }}</h3>
        <p class="text-dark text-sm">{{ $t('mcpPage.step1Body', 'In Claude, ChatGPT, Cursor, Codex, or another MCP client, add this URL as a remote HTTP MCP server:') }}</p>
        <code class="text-xs sm:text-sm bg-purple/5 text-purple rounded px-2.5 py-1.5 w-fit font-mono select-all">{{ appMcpUrl }}</code>
      </div>

      <div class="rounded-xl border border-light/40 p-6 flex flex-col gap-2">
        <span class="font-bold text-purple text-2xl">2</span>
        <h3 class="text-dark font-bold text-lg">{{ $t('mcpPage.step2Title', 'Sign in and authorize') }}</h3>
        <p class="text-dark text-sm">{{ $t('mcpPage.step2Body', 'Complete the Kanka OAuth sign-in prompt using an account with a Wyvern or Elemental plan. You can revoke access anytime in your API settings.') }}</p>
      </div>

      <div class="rounded-xl border border-light/40 p-6 flex flex-col gap-2">
        <span class="font-bold text-purple text-2xl">3</span>
        <h3 class="text-dark font-bold text-lg">{{ $t('mcpPage.step3Title', 'Search, draft, and update') }}</h3>
        <p class="text-dark text-sm">{{ $t('mcpPage.step3Body', 'Ask your assistant to list your worlds, search your lore, inspect relationships, or draft new entries and session notes.') }}</p>
      </div>
    </div>

    <p class="text-sm sm:text-base text-dark max-w-3xl mx-auto">
      {{ $t('mcpPage.howMore', 'Need client-specific steps for Claude, ChatGPT, or Codex, plus example prompts?') }}
      <a :href="appMcpUrl" class="link font-semibold underline underline-offset-4 ml-1">
        {{ $t('mcpPage.howMoreLink', 'Read the full setup guide at app.kanka.io/mcp') }} &rarr;
      </a>
    </p>
  </Section>

  <Section id="privacy">
    <div class="mx-auto lg:max-w-4xl flex flex-col gap-4">
      <h2 class="text-purple">{{ $t('mcpPage.ethicsTitle', 'Bring your own assistant. Zero forced AI.') }}</h2>
      <p>{{ $t('mcpPage.ethicsBody', 'Kanka has been independent and 100% subscriber-funded since 2017. We never host or train AI models on your worlds, never push AI buttons into your workspace, and keep MCP strictly opt-in.') }}</p>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-4xl mx-auto w-full">
      <div class="rounded-xl border border-light/40 bg-purple/5 p-5 text-center flex flex-col gap-1.5">
        <div class="font-bold text-purple text-lg">{{ $t('mcpPage.trust1Title', '100% Opt-In') }}</div>
        <div class="text-sm text-dark">{{ $t('mcpPage.trust1Body', 'Only active if you connect a client. Revoke access anytime in API settings.') }}</div>
      </div>
      <div class="rounded-xl border border-light/40 bg-purple/5 p-5 text-center flex flex-col gap-1.5">
        <div class="font-bold text-purple text-lg">{{ $t('mcpPage.trust2Title', 'No AI Training') }}</div>
        <div class="text-sm text-dark">{{ $t('mcpPage.trust2Body', 'Kanka never hosts or trains AI models on your worlds or lore.') }}</div>
      </div>
      <div class="rounded-xl border border-light/40 bg-purple/5 p-5 text-center flex flex-col gap-1.5">
        <div class="font-bold text-purple text-lg">{{ $t('mcpPage.trust3Title', 'Wyvern & Elemental') }}</div>
        <div class="text-sm text-dark">{{ $t('mcpPage.trust3Body', 'Included alongside 3+ premium campaigns and an ad-free experience.') }}</div>
      </div>
    </div>
  </Section>

  <Section id="faq" tinted>
    <h2 class="text-purple">{{ $t('mcpPage.faqTitle', 'Frequently asked questions') }}</h2>
    <PricingFaq :faqs="faqs" />
  </Section>

  <RegistrationBanner id="cta">
    <h2>{{ $t('mcpPage.ctaTitle', 'Ready to connect your world to MCP?') }}</h2>
    <p class="lg:max-w-xl lg:mx-auto">{{ $t('mcpPage.ctaBody', 'Start free on Kobold, or choose Wyvern to unlock the MCP server, 3 premium campaigns, and 50 MiB uploads.') }}</p>
    <div class="flex flex-wrap items-center justify-center gap-4">
      <a
        :href="bottomRegisterUrl"
        rel="nofollow"
        class="btn-round rounded-full"
        @click="trackRegisterClick('mcp_bottom', { plan: 'wyvern', billing: 'yearly' })"
      >
        {{ $t('mcpPage.heroCta', 'Start free with Wyvern') }}
      </a>
      <NuxtLink :to="localePath('/pricing')" class="btn rounded-full">
        {{ $t('mcpPage.seePricing', 'View all plans & pricing') }}
      </NuxtLink>
    </div>
  </RegistrationBanner>
</template>

<script setup lang="ts">
import { SOFTWARE_APP_SCHEMA } from '~/composables/useSeo'

const { t } = useI18n()
const localePath = useLocalePath()
const runtimeConfig = useRuntimeConfig().public

const appMcpUrl = computed(() => `${runtimeConfig.app || 'https://app.kanka.io'}/mcp`)
const heroRegisterUrl = useRegisterUrl('mcp_hero', { plan: 'wyvern', billing: 'yearly' })
const bottomRegisterUrl = useRegisterUrl('mcp_bottom', { plan: 'wyvern', billing: 'yearly' })

const faqs = computed(() => [
  {
    id: 'mcp-what-actions',
    q: t('mcpPage.faq.q1', 'What can an AI assistant do with Kanka’s MCP server?'),
    a: t('mcpPage.faq.a1', 'It can list your worlds, run full-text searches, read entity dossiers and relationships, and create, update, or delete entries, articles, properties, and relations within your Kanka permissions. New drafts from campaign admins default to private.'),
  },
  {
    id: 'mcp-setup',
    q: t('mcpPage.faq.q2', 'How do I set up Kanka MCP?'),
    a: t('mcpPage.faq.a2', 'There are no separate MCP settings in your Kanka account. Add https://app.kanka.io/mcp as a remote HTTP MCP server in Claude, ChatGPT, Cursor, Codex, or another MCP client, then sign in with your Kanka account to authorize access.'),
  },
  {
    id: 'mcp-pricing',
    q: t('mcpPage.faq.q3', 'Which Kanka plans include MCP server access?'),
    a: t('mcpPage.faq.a3', 'MCP server access is included with Wyvern and Elemental subscriptions, alongside multiple premium campaigns, larger uploads, the campaign importer, and an ad-free experience.'),
  },
  {
    id: 'mcp-privacy',
    q: t('mcpPage.faq.q4', 'Does Kanka use my campaign data to train AI?'),
    a: t('mcpPage.faq.a4', 'No. Kanka never hosts or trains AI models on your content and does not add AI features to your workspace. Data returned to your client is handled by the assistant and model provider you choose, and you can revoke access anytime from your account’s API settings.'),
  },
])

useSeo({
  title: 'Kanka MCP Server: Connect Claude, ChatGPT & Cursor to Your World',
  description: 'Connect Claude, ChatGPT, Cursor, or other MCP clients to your Kanka worlds. Search lore, draft private entries, and update notes with your Kanka permissions intact.',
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
