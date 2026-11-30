<template>
  <div
    class="entry-canvas entry-auth desk-entry desk-auth relative isolate flex min-h-svh flex-col text-ui-ink"
    :class="{ 'desk-auth-single': !scene }"
  >
    <EntryNavigation v-if="entryPage" :page="entryPage" :site-name="siteName" :site-logo="siteLogo" />
    <header v-else class="entry-header relative z-20">
      <div class="entry-nav justify-between">
        <router-link
          to="/home"
          class="entry-brand transition-colors hover:text-ui-action"
        >
          <img :src="siteLogo || '/logo.svg'" alt="" class="h-7 w-7 shrink-0 rounded-lg object-contain" />
          <span class="min-w-0 truncate">{{ siteName }}</span>
        </router-link>

        <div class="flex shrink-0 items-center gap-1">
          <LocaleSwitcher />
          <button
            type="button"
            class="btn btn-ghost btn-icon min-h-11 min-w-11"
            :title="isDark ? t('home.switchToLight') : t('home.switchToDark')"
            :aria-label="isDark ? t('home.switchToLight') : t('home.switchToDark')"
            @click="toggleTheme"
          >
            <Icon :name="isDark ? 'sun' : 'moon'" size="md" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>

    <main
      class="relative z-10"
      :class="entryPage ? 'entry-auth-main' : 'flex flex-1 flex-col items-center justify-center px-4 py-10 sm:px-8 sm:py-14'"
    >
      <div :class="entryPage ? 'entry-auth-content' : 'contents'">
        <div v-if="scene" class="auth-workbench" :class="'auth-workbench-' + scene">
          <div class="auth-hero-pair">
            <div class="auth-editorial">
              <p class="auth-editorial-title">
                {{ t('home.desk.lead') }}{{ locale === 'en' ? ' ' : '' }}<wbr /><span>{{ t('home.desk.toolsLine') }}</span>
              </p>
              <p class="auth-editorial-desc">
                {{ t('home.desk.description') }}
              </p>
              <router-link to="/home#api-examples" class="desk-link auth-editorial-link">
                {{ t('home.desk.viewExamples') }}
                <Icon name="arrowRight" size="sm" aria-hidden="true" />
              </router-link>
            </div>

            <EntryScene :scene="scene" class="desk-auth-art" />
          </div>

          <ul class="auth-highlights" :aria-label="scene === 'register' ? t('home.workflow.title') : t('home.features.title')">
            <li v-for="(item, index) in workbenchHighlights" :key="item.titleKey" class="auth-highlight-item">
              <span class="auth-highlight-index" aria-hidden="true">{{ String(index + 1).padStart(2, '0') }}</span>
              <strong class="auth-highlight-title">{{ t(item.titleKey) }}</strong>
              <p class="auth-highlight-desc">{{ t(item.descKey) }}</p>
            </li>
          </ul>
        </div>

        <div :class="entryPage ? 'entry-auth-form' : 'auth-panel'">
          <slot />
          <div v-if="$slots.footer" class="mt-6 border-t border-ui-line/80 pt-5 text-center text-sm text-ui-subdued">
            <slot name="footer" />
          </div>
        </div>
      </div>
      <p v-if="!entryPage" class="mt-6 max-w-md break-words text-center text-xs text-ui-subdued">
        &copy; {{ currentYear }} {{ siteName }}. {{ t('home.footer.allRightsReserved') }}
      </p>
    </main>
    <footer v-if="entryPage" class="gateway-footer relative z-10 border-t border-ui-line/80">
      <div class="gateway-container py-5 text-xs text-ui-subdued">
        <p class="break-words">&copy; {{ currentYear }} {{ siteName }}. {{ t('home.footer.allRightsReserved') }}</p>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useAppStore } from '@/stores'
import { useI18n } from 'vue-i18n'
import { sanitizeUrl } from '@/utils/url'
import LocaleSwitcher from '@/components/common/LocaleSwitcher.vue'
import EntryNavigation from './EntryNavigation.vue'
import EntryScene from './EntryScene.vue'
import Icon from '@/components/icons/Icon.vue'

const props = defineProps<{ entryPage?: 'login' | 'register' | 'account' }>()
const scene = computed(() => props.entryPage === 'login' || props.entryPage === 'register' ? props.entryPage : null)

const loginHighlights = [
  { titleKey: 'home.features.unifiedGateway', descKey: 'home.features.unifiedGatewayDesc' },
  { titleKey: 'home.features.multiAccount', descKey: 'home.features.multiAccountDesc' },
  { titleKey: 'home.features.balanceQuota', descKey: 'home.features.balanceQuotaDesc' },
] as const

const registerHighlights = [
  { titleKey: 'home.workflow.steps.createKey.title', descKey: 'home.workflow.steps.createKey.desc' },
  { titleKey: 'home.workflow.steps.configureClient.title', descKey: 'home.workflow.steps.configureClient.desc' },
  { titleKey: 'home.workflow.steps.observeUsage.title', descKey: 'home.workflow.steps.observeUsage.desc' },
] as const

const workbenchHighlights = computed(() =>
  scene.value === 'register' ? registerHighlights : loginHighlights
)

const appStore = useAppStore()
const { t, locale } = useI18n()

const siteName = computed(() => appStore.siteName || 'Sub2API')
const siteLogo = computed(() => sanitizeUrl(appStore.siteLogo || '', { allowRelative: true, allowDataUrl: true }))
const currentYear = computed(() => new Date().getFullYear())
const isDark = ref(document.documentElement.classList.contains('dark'))

function toggleTheme() {
  isDark.value = !isDark.value
  document.documentElement.classList.toggle('dark', isDark.value)
  localStorage.setItem('theme', isDark.value ? 'dark' : 'light')
}

onMounted(() => {
  appStore.fetchPublicSettings()
})
</script>

<style src="@/assets/entry/entry.css"></style>
