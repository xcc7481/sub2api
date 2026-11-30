import { beforeEach, describe, expect, it, vi } from 'vitest'
import { mount, RouterLinkStub } from '@vue/test-utils'

import HomeView from '../HomeView.vue'

const { appStore, authStore } = vi.hoisted(() => ({
  appStore: {
    cachedPublicSettings: {} as Record<string, unknown>,
    siteName: 'Fallback site',
    siteLogo: '',
    docUrl: '',
    publicSettingsLoaded: true,
    fetchPublicSettings: vi.fn(),
  },
  authStore: {
    isAuthenticated: false,
    isAdmin: false,
    user: null as { email?: string } | null,
    checkAuth: vi.fn(),
  },
}))

vi.mock('@/stores', () => ({
  useAppStore: () => appStore,
  useAuthStore: () => authStore,
}))

vi.mock('@/stores/app', () => ({
  useAppStore: () => appStore,
}))

vi.mock('vue-i18n', async (importOriginal) => {
  const actual = await importOriginal<typeof import('vue-i18n')>()
  return {
    ...actual,
    useI18n: () => ({ t: (key: string) => key }),
  }
})

function mountHome(settings: Record<string, unknown> = {}) {
  appStore.cachedPublicSettings = {
    site_name: 'Test site',
    site_subtitle: 'Test subtitle',
    ...settings,
  }

  return mount(HomeView, {
    global: {
      stubs: {
        RouterLink: RouterLinkStub,
        LocaleSwitcher: { template: '<div data-testid="locale-switcher" />' },
        Icon: { template: '<span data-testid="icon" />' },
      },
    },
  })
}

function compactDestination(wrapper: ReturnType<typeof mountHome>) {
  return wrapper.get('[data-testid="compact-home"] main').findComponent(RouterLinkStub).props('to')
}

function modelPlazaDestination(wrapper: ReturnType<typeof mountHome>) {
  return wrapper
    .findAllComponents(RouterLinkStub)
    .find((link) => link.props('to') === '/model-plaza')
    ?.props('to')
}

describe('HomeView compact mode', () => {
  beforeEach(() => {
    authStore.isAuthenticated = false
    authStore.isAdmin = false
    authStore.user = null
    authStore.checkAuth.mockClear()
    appStore.fetchPublicSettings.mockClear()
    localStorage.clear()
    vi.spyOn(window, 'matchMedia').mockReturnValue({
      matches: false,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    } as unknown as MediaQueryList)
  })

  it('renders custom HTML ahead of compact mode', () => {
    const wrapper = mountHome({
      compact_home_enabled: true,
      home_content: '<section id="custom-home">Custom home</section>',
    })

    expect(wrapper.get('#custom-home').text()).toBe('Custom home')
    expect(wrapper.find('[data-testid="compact-home"]').exists()).toBe(false)
  })

  it('renders custom URL content ahead of compact mode', () => {
    const wrapper = mountHome({
      compact_home_enabled: true,
      home_content: ' https://example.com/home ',
    })

    expect(wrapper.get('iframe').attributes('src')).toBe('https://example.com/home')
    expect(wrapper.find('[data-testid="compact-home"]').exists()).toBe(false)
  })

  it('treats whitespace-only custom content as empty and selects compact mode', () => {
    const wrapper = mountHome({ compact_home_enabled: true, home_content: ' \n\t ' })

    expect(wrapper.get('[data-testid="compact-home"]').text()).toContain('Test site')
  })

  it.each([undefined, false])('selects the default home when compact mode is %s', (enabled) => {
    const settings = enabled === undefined ? {} : { compact_home_enabled: enabled }
    const wrapper = mountHome(settings)

    expect(wrapper.find('[data-testid="compact-home"]').exists()).toBe(false)
    expect(wrapper.get('.desk-hero picture img').exists()).toBe(true)
    expect(wrapper.get('#api-examples').text()).toContain('Claude Code')
    expect(wrapper.get('#pricing').exists()).toBe(true)
    expect(wrapper.get('.desk-record-heading').text()).toContain('home.desk.sample')
    expect(wrapper.get('#quickstart').exists()).toBe(true)
    expect(wrapper.get('footer').text()).toContain('home.footer.allRightsReserved')
    expect(wrapper.get('footer').find('a').exists()).toBe(false)
  })

  it('links unauthenticated visitors to login', () => {
    expect(compactDestination(mountHome({ compact_home_enabled: true }))).toBe('/login')
  })

  it('links authenticated users to their dashboard', () => {
    authStore.isAuthenticated = true

    expect(compactDestination(mountHome({ compact_home_enabled: true }))).toBe('/dashboard')
  })

  it('links administrators to the admin dashboard', () => {
    authStore.isAuthenticated = true
    authStore.isAdmin = true

    const wrapper = mountHome({ compact_home_enabled: true })
    expect(compactDestination(wrapper)).toBe('/admin/dashboard')
    expect(authStore.checkAuth).toHaveBeenCalledOnce()
    expect(appStore.fetchPublicSettings).not.toHaveBeenCalled()
  })

  it('shows the model plaza link to anonymous visitors when public access is enabled', () => {
    const wrapper = mountHome({
      compact_home_enabled: true,
      model_plaza_enabled: true,
      model_plaza_require_auth: false,
    })

    expect(modelPlazaDestination(wrapper)).toBe('/model-plaza')
  })

  it('hides the model plaza link from anonymous visitors when sign-in is required', () => {
    const wrapper = mountHome({
      compact_home_enabled: true,
      model_plaza_enabled: true,
      model_plaza_require_auth: true,
    })

    expect(modelPlazaDestination(wrapper)).toBeUndefined()
  })

  it('shows the model plaza link to authenticated visitors when sign-in is required', () => {
    authStore.isAuthenticated = true

    const wrapper = mountHome({
      compact_home_enabled: true,
      model_plaza_enabled: true,
      model_plaza_require_auth: true,
    })

    expect(modelPlazaDestination(wrapper)).toBe('/model-plaza')
  })

  it('shows the model plaza link in the default home header', () => {
    const wrapper = mountHome({
      model_plaza_enabled: true,
      model_plaza_require_auth: false,
    })

    expect(modelPlazaDestination(wrapper)).toBe('/model-plaza')
  })

  it('hides the model plaza link when the feature is disabled', () => {
    const wrapper = mountHome({
      compact_home_enabled: true,
      model_plaza_enabled: false,
      model_plaza_require_auth: false,
    })

    expect(modelPlazaDestination(wrapper)).toBeUndefined()
  })

  it.each([
    [true, false, false, false, '/register'],
    [false, false, false, false, '/login'],
    [true, true, false, false, '/login'],
    [true, false, true, false, '/dashboard'],
    [true, false, true, true, '/admin/dashboard'],
  ] as const)('resolves both entry actions for register=%s backend=%s signedIn=%s admin=%s', (registration, backend, signedIn, admin, to) => {
    authStore.isAuthenticated = signedIn
    authStore.isAdmin = admin
    const wrapper = mountHome({ registration_enabled: registration, backend_mode_enabled: backend })
    for (const section of ['.desk-actions', '#quickstart .desk-finish']) {
      expect(wrapper.get(section).getComponent(RouterLinkStub).props('to')).toBe(to)
    }
  })

  it('carries all three tutorial quantities into the itemized receipt', async () => {
    const wrapper = mountHome({ model_plaza_enabled: false })
    expect(wrapper.get('.cost-total output').text()).toBe('$0.010400')
    await wrapper.get('#qty-generated').setValue(620)
    expect(wrapper.get('.cost-total output').text()).toBe('$0.010560')
    expect(wrapper.get('.receipt summary').text()).toContain('$0.010560')
    expect(wrapper.get('.bill-lines tbody').text()).toContain('$0.004960')
    for (const control of wrapper.findAll('.cost-control input')) {
      await control.setValue(0)
    }
    expect(wrapper.get('.receipt summary').text()).toContain('$0.000000')
  })

  it('retains independent sample quantities when changing the calculator model', async () => {
    const wrapper = mountHome()
    const receipts = wrapper.findAll('.receipt summary')
    expect(receipts).toHaveLength(3)
    for (const [index, model] of ['Claude Sonnet', 'GPT', 'Gemini Flash'].entries()) {
      await wrapper.get('input[value="' + model + '"]').setValue()
      const total = wrapper.get('.cost-total output').text()
      expect(receipts[index].text()).toContain(total)
      await wrapper.get('#qty-generated').setValue(800)
      expect(receipts[index].text()).toContain(wrapper.get('.cost-total output').text())
    }
    for (const model of ['Claude Sonnet', 'GPT', 'Gemini Flash']) {
      await wrapper.get('input[value="' + model + '"]').setValue()
      expect((wrapper.get('#qty-generated').element as HTMLInputElement).value).toBe('800')
    }
  })

  it('shows a localized gateway placeholder and the Codex protocol', async () => {
    const wrapper = mountHome({ api_base_url: 'https://gateway.example/custom/v1/' })
    expect(wrapper.get('.desk-guide').text()).toContain('ANTHROPIC_BASE_URL="home.desk.siteUrl"')
    await wrapper.get('input[value="Codex"]').setValue()
    expect(wrapper.get('.desk-guide').text()).toContain('base_url = "home.desk.siteUrl/v1"')
    expect(wrapper.get('.desk-guide').text()).toContain('responses')
    expect(wrapper.get('.desk-guide').text()).not.toContain('gateway.example')
    expect(wrapper.findAll('.faq-list details')).toHaveLength(6)
    expect(wrapper.findAll('.faq-list details[open]')).toHaveLength(1)
  })

  it('retains the intended pricing destination when sign-in is required', () => {
    const wrapper = mountHome({ model_plaza_enabled: true, model_plaza_require_auth: true })
    expect(wrapper.get('#pricing').getComponent(RouterLinkStub).props('to')).toEqual({
      path: '/login', query: { redirect: '/model-plaza' },
    })
  })

  it('uses configured documentation when the plaza is disabled', () => {
    const wrapper = mountHome({ model_plaza_enabled: false, doc_url: 'https://docs.example' })
    expect(wrapper.get('#pricing a').attributes('href')).toBe('https://docs.example/')
  })

  it('switches protocol request examples via accessible tabs', async () => {
    const wrapper = mountHome({ compact_home_enabled: false })
    await wrapper.get('input[value="api"]').setValue()
    const tabs = wrapper.findAll('[role="tab"]')

    expect(tabs).toHaveLength(3)
    expect(tabs[0].attributes('aria-selected')).toBe('true')
    expect(wrapper.get('#api-example-panel').text()).toContain('/v1/messages')

    await tabs[1].trigger('click')
    expect(tabs[1].attributes('aria-selected')).toBe('true')
    expect(wrapper.get('#api-example-panel').text()).toContain('/v1/responses')

    await tabs[2].trigger('click')
    expect(tabs[2].attributes('aria-selected')).toBe('true')
    expect(tabs[2].attributes('tabindex')).toBe('0')
    expect(tabs[0].attributes('tabindex')).toBe('-1')
    expect(wrapper.get('#api-example-panel').text()).toContain('/v1beta/models/YOUR_MODEL:generateContent')
    await tabs[2].trigger('keydown', { key: 'ArrowRight' })
    expect(tabs[0].attributes('aria-selected')).toBe('true')
    expect(wrapper.get('#api-example-panel').attributes('aria-labelledby')).toBe('protocol-tab-anthropic')
  })
})
