<template>
  <div v-if="hasHomeContent" class="min-h-screen">
    <iframe
      v-if="isHomeContentUrl"
      :src="homeContent.trim()"
      class="h-screen w-full border-0"
      allowfullscreen
    ></iframe>
    <!-- Custom full-page HTML is supplied by an administrator. -->
    <div v-else v-html="homeContent"></div>
  </div>

  <div
    v-else
    :data-testid="compactHomeEnabled ? 'compact-home' : undefined"
    class="entry-canvas relative isolate flex min-h-svh flex-col text-ui-ink"
    :class="{ 'desk-entry desk-home': !compactHomeEnabled }"
  >
    <EntryNavigation page="home" :site-name="siteName" :site-logo="siteLogo" />

    <main v-if="compactHomeEnabled" class="relative z-10 flex min-w-0 flex-1 items-center justify-center px-5 py-16 sm:px-8">
      <div class="min-w-0 max-w-xl text-center">
        <div class="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-ui-line bg-ui-surface p-2 shadow-card">
          <img :src="siteLogo || '/logo.svg'" alt="" class="h-full w-full rounded-xl object-contain" />
        </div>
        <h1 class="break-words text-4xl font-semibold tracking-tight text-ui-ink sm:text-5xl">{{ siteName }}</h1>
        <p class="mx-auto mt-4 max-w-prose whitespace-pre-wrap break-words text-base leading-relaxed text-ui-subdued">
          {{ siteSubtitle }}
        </p>
        <router-link :to="isAuthenticated ? dashboardPath : '/login'" class="btn btn-primary btn-lg mt-8">
          {{ isAuthenticated ? t('home.goToDashboard') : t('home.login') }}
          <Icon name="arrowRight" size="sm" aria-hidden="true" />
        </router-link>
      </div>
    </main>

    <main v-else class="desk-main">
      <section class="desk-hero">
        <div class="desk-hero-copy">
          <h1>{{ t('home.desk.lead') }}{{ locale === 'en' ? ' ' : '' }}<wbr /><span>{{ t('home.desk.toolsLine') }}</span></h1>
          <p>{{ t('home.desk.description') }}</p>
          <p v-if="customSubtitle" class="desk-instance-note">{{ customSubtitle }}</p>
          <div class="desk-actions">
            <RouterLink :to="primary.to" class="btn btn-primary btn-lg">
              {{ primary.label }} <Icon name="arrowRight" size="sm" aria-hidden="true" />
            </RouterLink>
            <a href="#api-examples" class="desk-link">{{ t('home.desk.viewExamples') }}</a>
          </div>
        </div>
        <EntryScene scene="home" />
      </section>

      <GatewayWalkthrough :site-name="siteName" :site-logo="siteLogo" />
      <RequestCostDemo>
          <p>{{ t(plazaEnabled ? 'home.desk.pricingNote' : 'home.desk.groupNote') }}</p>
          <RouterLink v-if="plazaVisible" to="/model-plaza" class="desk-link">{{ t('nav.modelPlaza') }} <Icon name="arrowRight" size="sm" /></RouterLink>
          <RouterLink v-else-if="plazaEnabled" :to="{ path: '/login', query: { redirect: '/model-plaza' } }" class="desk-link">{{ t('home.desk.signInPricing') }}</RouterLink>
          <a v-else-if="docUrl" :href="docUrl" target="_blank" rel="noopener noreferrer" class="desk-link">{{ t('home.viewDocs') }} <Icon name="externalLink" size="sm" /></a>
          <RouterLink v-else :to="isAuthenticated ? '/keys' : '/login'" class="desk-link">{{ isAuthenticated ? t('home.desk.openKeys') : t('home.login') }}</RouterLink>
      </RequestCostDemo>
      <section id="api-examples" class="desk-section desk-setup" aria-labelledby="setup-title">
        <div class="desk-section-intro">
          <h2 id="setup-title">{{ t('home.desk.setupTitle') }}</h2>
          <p>{{ t('home.desk.setupNote') }}</p>
          <fieldset class="desk-picker">
            <legend class="sr-only">{{ t('home.desk.selectTool') }}</legend>
            <label v-for="tool in tools" :key="tool" :class="{ selected: selectedTool === tool }">
              <input v-model="selectedTool" type="radio" name="setup-tool" :value="tool" class="sr-only" />
              {{ tool === 'api' ? t('home.desk.native') : tool }}
            </label>
          </fieldset>
        </div>
        <GatewayRequest v-if="selectedTool === 'api'" heading-id="api-examples-title" panel-id="api-example-panel" />
        <div v-else class="desk-guide">
          <div class="guide-head"><h3>{{ selectedTool }}</h3><code>{{ selectedTool === 'Codex' ? '~/.codex/config.toml' : 'Terminal · sh' }}</code></div>
          <p>{{ t(selectedTool === 'Codex' ? 'home.desk.codexGuide' : 'home.desk.claudeGuide') }}</p>
          <pre class="guide-code"><code>{{ guideSnippet }}</code></pre>
          <p>{{ t('home.desk.urlHint') }}</p>
          <RouterLink to="/keys" class="desk-link">{{ t('home.desk.openKeys') }} <Icon name="arrowRight" size="sm" /></RouterLink>
        </div>
      </section>

      <section id="quickstart" class="desk-section faq-chapter" aria-labelledby="faq-title">
        <div class="chapter-head"><h2 id="faq-title">{{ t('home.desk.faqTitle') }}</h2></div>
        <div class="faq-list">
          <details v-for="(item, index) in questions" :key="item.key" :open="index === 0">
            <summary>{{ t('home.desk.' + item.key) }} <Icon name="chevronDown" size="sm" aria-hidden="true" /></summary>
            <p>{{ t('home.desk.' + item.key + 'Body') }}</p>
            <p>{{ t('home.desk.' + item.key + 'More') }}</p>
            <a v-if="item.to.startsWith('#')" :href="item.to" class="desk-link">{{ t(item.label) }}</a>
            <RouterLink v-else :to="item.to" class="desk-link">{{ t(item.label) }}</RouterLink>
          </details>
        </div>
        <div class="desk-finish"><h3>{{ t('home.desk.startTitle') }}</h3><RouterLink :to="primary.to" class="btn btn-primary btn-lg">{{ primary.label }} <Icon name="arrowRight" size="sm" /></RouterLink></div>
      </section>
    </main>

    <footer class="gateway-footer relative z-10 border-t border-ui-line/80">
      <div
        class="gateway-container py-5 text-xs text-ui-subdued"
        :class="{ 'text-center': compactHomeEnabled }"
      >
        <p class="break-words">
          &copy; {{ currentYear }} {{ siteName }}<template v-if="!compactHomeEnabled">. {{ t('home.footer.allRightsReserved') }}</template>
        </p>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useAuthStore, useAppStore } from '@/stores'
import EntryNavigation from '@/components/layout/EntryNavigation.vue'
import GatewayWalkthrough from '@/components/layout/GatewayWalkthrough.vue'
import RequestCostDemo from '@/components/layout/RequestCostDemo.vue'
import EntryScene from '@/components/layout/EntryScene.vue'
import { FeatureFlags, isFeatureFlagEnabled } from '@/utils/featureFlags'
import GatewayRequest from '@/components/layout/GatewayRequest.vue'
import Icon from '@/components/icons/Icon.vue'
import { sanitizeUrl } from '@/utils/url'

const { t, locale } = useI18n()

const authStore = useAuthStore()
const appStore = useAppStore()

// Site settings - directly from appStore (already initialized from injected config)
const siteName = computed(() => appStore.cachedPublicSettings?.site_name || appStore.siteName || 'Sub2API')
const siteLogo = computed(() => sanitizeUrl(appStore.cachedPublicSettings?.site_logo || appStore.siteLogo || '', { allowRelative: true, allowDataUrl: true }))
const customSubtitle = computed(() => {
  const subtitle = appStore.cachedPublicSettings?.site_subtitle?.trim()
  return subtitle && subtitle !== 'Subscription to API Conversion Platform'
    ? subtitle
    : ''
})
const siteSubtitle = computed(() => customSubtitle.value || t('home.heroDescription'))
const docUrl = computed(() => sanitizeUrl(appStore.cachedPublicSettings?.doc_url || appStore.docUrl || ''))
const homeContent = computed(() => appStore.cachedPublicSettings?.home_content || '')
const hasHomeContent = computed(() => homeContent.value.trim().length > 0)
const compactHomeEnabled = computed(() => appStore.cachedPublicSettings?.compact_home_enabled === true)

// Check if homeContent is a URL (for iframe display)
const isHomeContentUrl = computed(() => {
  const content = homeContent.value.trim()
  return content.startsWith('http://') || content.startsWith('https://')
})

// Auth state
const isAuthenticated = computed(() => authStore.isAuthenticated)
const isAdmin = computed(() => authStore.isAdmin)
const dashboardPath = computed(() => isAdmin.value ? '/admin/dashboard' : '/dashboard')

const canRegister = computed(() => appStore.cachedPublicSettings?.registration_enabled === true &&
  appStore.cachedPublicSettings?.backend_mode_enabled !== true)
const primary = computed(() => {
  if (isAuthenticated.value) return { to: dashboardPath.value, label: t('home.goToDashboard') }
  if (canRegister.value) return { to: '/register', label: t('home.desk.register') }
  return { to: '/login', label: t('home.login') }
})
const plazaEnabled = computed(() => isFeatureFlagEnabled(FeatureFlags.modelPlaza))
const plazaVisible = computed(() => plazaEnabled.value &&
  (isAuthenticated.value || appStore.cachedPublicSettings?.model_plaza_require_auth !== true))
const tools = ['Claude Code', 'Codex', 'api'] as const
const selectedTool = ref<typeof tools[number]>('Claude Code')
const guideSnippet = computed(() => {
  const root = t('home.desk.siteUrl')
  const base = selectedTool.value === 'Codex' ? root + '/v1' : root
  if (selectedTool.value === 'Codex') {
    return '[model_providers.OpenAI]\nname = "OpenAI"\nbase_url = ' + JSON.stringify(base) + '\nwire_api = "responses"'
  }
  return 'export ANTHROPIC_BASE_URL=' + JSON.stringify(base) + '\nexport ANTHROPIC_AUTH_TOKEN="YOUR_API_KEY"\nclaude'
})
const questions = [
  { key: 'faqClient', to: '#api-examples', label: 'home.desk.viewExamples' },
  { key: 'faqGroup', to: '/keys', label: 'home.desk.openKeys' },
  { key: 'faqPrice', to: '#pricing', label: 'home.desk.pricing' },
  { key: 'faqUsage', to: '/usage', label: 'home.desk.usageLink' },
  { key: 'faqFailure', to: '#api-examples', label: 'home.desk.viewExamples' },
  { key: 'faqCache', to: '#usage', label: 'home.desk.billDetail' },
] as const

const currentYear = computed(() => new Date().getFullYear())

onMounted(() => {
  // Check auth state
  authStore.checkAuth()

  // Ensure public settings are loaded (will use cache if already loaded from injected config)
  if (!appStore.publicSettingsLoaded) {
    appStore.fetchPublicSettings()
  }
})
</script>

<style src="@/assets/entry/chapters.css"></style>
