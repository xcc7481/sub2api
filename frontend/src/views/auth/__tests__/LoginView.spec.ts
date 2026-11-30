import { enableAutoUnmount, flushPromises, mount } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import LoginView from '@/views/auth/LoginView.vue'

const { getPublicSettingsMock, pushMock, route, authStore } = vi.hoisted(() => ({
  getPublicSettingsMock: vi.fn(),
  pushMock: vi.fn(),
  route: { query: {} as Record<string, unknown> },
  authStore: {
    isAdmin: false,
    login: vi.fn(),
    loginWithPasskey: vi.fn(),
    login2FA: vi.fn()
  }
}))

enableAutoUnmount(afterEach)
afterEach(() => vi.unstubAllGlobals())

const publicSettings = {
  registration_enabled: true,
  turnstile_enabled: false,
  turnstile_site_key: '',
  tencent_captcha_enabled: false,
  tencent_captcha_app_id: '',
  aliyun_captcha_enabled: false,
  aliyun_captcha_scene_id: '',
  aliyun_captcha_prefix: '',
  linuxdo_oauth_enabled: false,
  dingtalk_oauth_enabled: false,
  wechat_oauth_enabled: false,
  backend_mode_enabled: false,
  oidc_oauth_enabled: false,
  oidc_oauth_provider_name: 'OIDC',
  github_oauth_enabled: false,
  google_oauth_enabled: false,
  password_reset_enabled: false,
  passkey_enabled: false,
  login_agreement_enabled: false,
  login_agreement_documents: []
}

vi.mock('vue-router', () => ({
  useRouter: () => ({
    push: pushMock,
    currentRoute: { value: route }
  })
}))

vi.mock('vue-i18n', () => ({
  createI18n: () => ({
    global: {
      t: (key: string) => key
    }
  }),
  useI18n: () => ({
    t: (key: string) => key
  })
}))

vi.mock('@/stores', () => ({
  useAuthStore: () => authStore,
  useAppStore: () => ({
    showError: vi.fn(),
    showSuccess: vi.fn(),
    showWarning: vi.fn()
  })
}))

vi.mock('@/api/auth', () => ({
  buildOAuthLoginStartURL: vi.fn(),
  getPublicSettings: (...args: unknown[]) => getPublicSettingsMock(...args),
  isTotp2FARequired: (response: { totp_required?: boolean }) => response.totp_required === true,
  isWeChatWebOAuthEnabled: vi.fn(() => false),
  startOAuthLogin: vi.fn()
}))

function mountLogin() {
  return mount(LoginView, {
    global: {
      stubs: {
        AuthLayout: { template: '<div><slot /><slot name="footer" /></div>' },
        DingTalkOAuthSection: true,
        EmailOAuthButtons: true,
        Icon: true,
        LinuxDoOAuthSection: true,
        LoginAgreementPrompt: true,
        OidcOAuthSection: true,
        RouterLink: { template: '<a><slot /></a>' },
        TotpLoginModal: {
          emits: ['verify'],
          template: `<button data-testid="verify-totp" @click="$emit('verify', '123456')">Verify</button>`,
          methods: {
            setVerifying: vi.fn(),
            setError: vi.fn()
          }
        },
        TurnstileWidget: true,
        WechatOAuthSection: true,
        transition: false
      }
    }
  })
}

beforeEach(() => {
  getPublicSettingsMock.mockReset().mockResolvedValue(publicSettings)
  pushMock.mockReset()
  route.query = {}
  authStore.isAdmin = false
  authStore.login.mockReset()
  authStore.loginWithPasskey.mockReset()
  authStore.login2FA.mockReset()
})

describe('LoginView registration entry', () => {
  it('shows the registration entry when registration is enabled', async () => {
    const wrapper = mountLogin()
    await flushPromises()

    expect(wrapper.text()).toContain('auth.signUp')
  })

  it('hides the registration entry when registration is disabled', async () => {
    getPublicSettingsMock.mockResolvedValueOnce({
      ...publicSettings,
      registration_enabled: false
    })

    const wrapper = mountLogin()
    await flushPromises()

    expect(wrapper.text()).not.toContain('auth.signUp')
  })
})

async function submitPassword(wrapper: ReturnType<typeof mountLogin>) {
  await flushPromises()
  await wrapper.get('#email').setValue('user@example.test')
  await wrapper.get('#password').setValue('local-test-password')
  await wrapper.get('form').trigger('submit')
  await flushPromises()
}

function authenticateAs(isAdmin: boolean) {
  return async () => {
    authStore.isAdmin = isAdmin
    return {}
  }
}

describe('LoginView redirects after successful authentication', () => {
  const roles = [
    ['administrator', true, '/admin/dashboard'],
    ['regular user', false, '/dashboard']
  ] as const

  it.each(roles)('opens the correct dashboard for a %s after password login', async (_role, isAdmin, path) => {
    authStore.login.mockImplementationOnce(authenticateAs(isAdmin))
    await submitPassword(mountLogin())
    expect(pushMock).toHaveBeenCalledWith(path)
  })

  it.each(roles)('opens the correct dashboard for a %s after Passkey login', async (_role, isAdmin, path) => {
    vi.stubGlobal('PublicKeyCredential', class {})
    getPublicSettingsMock.mockResolvedValueOnce({ ...publicSettings, passkey_enabled: true })
    authStore.loginWithPasskey.mockImplementationOnce(authenticateAs(isAdmin))
    const wrapper = mountLogin()
    await flushPromises()
    const passkeyButton = wrapper.findAll('button').find(button => button.text() === 'auth.passkeySignIn')
    await passkeyButton!.trigger('click')
    await flushPromises()
    expect(authStore.loginWithPasskey).toHaveBeenCalledTimes(1)
    expect(pushMock).toHaveBeenCalledWith(path)
  })

  it.each(roles)('waits for successful two-factor verification before sending a %s to the dashboard', async (_role, isAdmin, path) => {
    authStore.login.mockResolvedValueOnce({ totp_required: true, temp_token: 'test-temp-token' })
    authStore.login2FA
      .mockRejectedValueOnce(new Error('Invalid code'))
      .mockImplementationOnce(authenticateAs(isAdmin))
    const wrapper = mountLogin()
    await submitPassword(wrapper)
    expect(pushMock).not.toHaveBeenCalled()
    await wrapper.get('[data-testid="verify-totp"]').trigger('click')
    await flushPromises()
    expect(pushMock).not.toHaveBeenCalled()
    await wrapper.get('[data-testid="verify-totp"]').trigger('click')
    await flushPromises()
    expect(authStore.login2FA).toHaveBeenLastCalledWith('test-temp-token', '123456')
    expect(pushMock).toHaveBeenCalledWith(path)
  })

  it.each(['/dashboard', '/keys?group_id=2#api-keys'])('returns an administrator to %s after login', async redirect => {
    route.query.redirect = redirect
    authStore.login.mockImplementationOnce(authenticateAs(true))
    await submitPassword(mountLogin())
    expect(pushMock).toHaveBeenCalledWith(redirect)
  })

  it.each([
    ['empty', ''],
    ['external absolute URL', 'https://example.com/dashboard'],
    ['external protocol-relative URL', '//example.com/dashboard'],
    ['repeated parameter', ['/dashboard', '/keys']]
  ] as const)('uses the default dashboard when the redirect is an invalid %s', async (_case, redirect) => {
    route.query.redirect = redirect
    authStore.login.mockImplementationOnce(authenticateAs(true))
    await submitPassword(mountLogin())
    expect(pushMock).toHaveBeenCalledWith('/admin/dashboard')
  })
})
