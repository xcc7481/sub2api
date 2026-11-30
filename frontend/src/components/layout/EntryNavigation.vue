<template>
  <header ref="header" class="entry-header" @keydown.esc="handleEscape">
    <nav class="entry-nav" :aria-label="t('home.mainNavigation')">
      <RouterLink to="/home" class="entry-brand" :aria-label="siteName" :title="siteName">
        <img :src="siteLogo || '/logo.svg'" alt="" width="29" height="29" />
        <span class="truncate">{{ siteName }}</span>
      </RouterLink>

      <div :id="menuId" ref="panel" class="entry-nav-panel" :class="{ 'entry-nav-panel-open': open }">
        <div class="entry-nav-links">
          <RouterLink
            to="/home"
            :class="{ 'entry-nav-link-active': page === 'home' && !activeHash }"
            @click="closeMenu()"
          >
            {{ t('home.navHome') }}
          </RouterLink>
          <template v-if="hasExamples">
            <RouterLink
              v-for="item in homeSectionLinks"
              :key="item.hash"
              :to="`/home${item.hash}`"
              aria-current-value="false"
              :class="{ 'entry-nav-link-active': page === 'home' && activeHash === item.hash }"
              @click="closeMenu()"
            >
              {{ t(item.labelKey) }}
            </RouterLink>
          </template>
          <RouterLink v-if="showModelPlaza" to="/model-plaza" @click="closeMenu()">
            {{ t('nav.modelPlaza') }}
          </RouterLink>
          <a v-if="docUrl" :href="docUrl" target="_blank" rel="noopener noreferrer" @click="closeMenu()">
            {{ t('home.docs') }}
          </a>
        </div>

        <div class="entry-preferences">
          <LocaleSwitcher />
          <button
            type="button"
            class="btn btn-ghost btn-icon min-h-11 min-w-11"
            :title="themeLabel"
            :aria-label="themeLabel"
            @click="toggleTheme"
          >
            <Icon :name="isDark ? 'sun' : 'moon'" size="md" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div class="entry-nav-actions">
        <RouterLink v-if="primary" :to="primary.to" class="btn btn-primary min-h-11 px-3" @click="closeMenu()">
          {{ primary.label }}
        </RouterLink>
        <button
          ref="menuButton"
          type="button"
          class="entry-menu-button btn btn-ghost btn-icon min-h-11 min-w-11"
          :aria-label="t('common.toggleMenu')"
          :aria-expanded="open"
          :aria-controls="menuId"
          @click="toggleMenu"
        >
          <Icon :name="open ? 'x' : 'menu'" size="md" aria-hidden="true" />
        </button>
      </div>
    </nav>
  </header>
</template>

<script setup lang="ts">
import { computed, inject, nextTick, ref, useId, watch } from 'vue'
import { routeLocationKey } from 'vue-router'
import { useEventListener, useMediaQuery } from '@vueuse/core'
import { useI18n } from 'vue-i18n'
import { useAuthStore, useAppStore } from '@/stores'
import Icon from '@/components/icons/Icon.vue'
import LocaleSwitcher from '@/components/common/LocaleSwitcher.vue'
import { FeatureFlags, isFeatureFlagEnabled } from '@/utils/featureFlags'
import { sanitizeUrl } from '@/utils/url'

const props = defineProps<{
  page: 'home' | 'login' | 'register' | 'account'
  siteName: string
  siteLogo: string
}>()

const { t } = useI18n()
const route = inject(routeLocationKey, null)
const appStore = useAppStore()
const authStore = useAuthStore()
const settings = computed(() => appStore.cachedPublicSettings)
const docUrl = computed(() => sanitizeUrl(settings.value?.doc_url || appStore.docUrl || ''))
const hasExamples = computed(() =>
  !settings.value?.compact_home_enabled && !settings.value?.home_content?.trim()
)
const activeHash = computed(() => route?.hash || '')

const homeSectionLinks = [
  { hash: '#tools', labelKey: 'home.desk.navTools' },
  { hash: '#how-it-works', labelKey: 'home.desk.navRoute' },
  { hash: '#pricing', labelKey: 'home.desk.navCosts' },
  { hash: '#api-examples', labelKey: 'home.desk.navSetup' }
] as const

const showModelPlaza = computed(() =>
  isFeatureFlagEnabled(FeatureFlags.modelPlaza) &&
  (authStore.isAuthenticated || settings.value?.model_plaza_require_auth !== true)
)
const primary = computed(() => {
  if (props.page === 'login') {
    return settings.value?.registration_enabled && !settings.value?.backend_mode_enabled
      ? { to: '/register', label: t('auth.signUp') }
      : null
  }
  return authStore.isAuthenticated
    ? { to: authStore.isAdmin ? '/admin/dashboard' : '/dashboard', label: t('home.dashboard') }
    : { to: '/login', label: t('home.login') }
})

const isDark = ref(document.documentElement.classList.contains('dark'))
const themeLabel = computed(() => t(isDark.value ? 'home.switchToLight' : 'home.switchToDark'))

function toggleTheme() {
  isDark.value = !isDark.value
  document.documentElement.classList.toggle('dark', isDark.value)
  localStorage.setItem('theme', isDark.value ? 'dark' : 'light')
}

const menuId = useId()
const open = ref(false)
const header = ref<HTMLElement>()
const panel = ref<HTMLElement>()
const menuButton = ref<HTMLButtonElement>()
const desktop = useMediaQuery('(min-width: 880px)')

function closeMenu(restoreFocus = false) {
  open.value = false
  if (restoreFocus) menuButton.value?.focus()
}

async function toggleMenu() {
  if (open.value) return closeMenu()
  open.value = true
  await nextTick()
  panel.value?.querySelector('a')?.focus()
}

function handleEscape(event: KeyboardEvent) {
  if (!open.value || event.defaultPrevented) return
  const nestedDropdown = (event.target as HTMLElement).closest(
    '[role="listbox"], [aria-haspopup="listbox"][aria-expanded="true"]'
  )
  if (nestedDropdown) return
  event.preventDefault()
  closeMenu(true)
}

watch(desktop, (matches) => {
  if (matches) closeMenu()
})

useEventListener(document, 'pointerdown', (event) => {
  if (open.value && !header.value?.contains(event.target as Node)) closeMenu()
})
</script>
