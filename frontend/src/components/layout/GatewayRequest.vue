<template>
  <div class="gateway-examples min-w-0">
    <div class="gateway-examples-heading">
      <h2 :id="headingId" class="text-lg font-semibold tracking-tight text-ui-ink sm:text-xl">
        {{ t('home.apiExample') }}
      </h2>
      <div
        ref="protocolTabs"
        class="gateway-protocol-tabs"
        role="tablist"
        :aria-label="t('home.apiExample')"
        @keydown="handleProtocolKeys"
      >
        <button
          v-for="example in protocolExamples"
          :id="`${tabIdPrefix}${example.id}`"
          :key="example.id"
          type="button"
          role="tab"
          :aria-controls="panelId"
          :aria-selected="activeProtocolId === example.id"
          :tabindex="activeProtocolId === example.id ? 0 : -1"
          class="gateway-protocol-tab"
          :class="{ 'gateway-protocol-tab-active': activeProtocolId === example.id }"
          @click="selectProtocol(example.id)"
        >
          {{ example.label }}
        </button>
      </div>
    </div>

    <div
      :id="panelId"
      class="gateway-request"
      role="tabpanel"
      :aria-labelledby="`${tabIdPrefix}${activeProtocolId}`"
    >
      <div class="gateway-request-endpoint">
        <div class="min-w-0 text-sm [overflow-wrap:anywhere]">
          <span class="gateway-request-method">{{ activeProtocol.method }}</span>
          <code class="font-semibold text-ui-ink">{{ activeProtocol.endpoint }}</code>
        </div>
        <button type="button" class="gateway-copy" @click="copyRequest" aria-live="polite">
          <Icon :name="copySuccess ? 'check' : 'copy'" size="sm" aria-hidden="true" />
          {{ copyFailed ? t('common.copyFailed') : copySuccess ? t('common.copied') : t('home.copyRequest') }}
        </button>
      </div>
      <div class="gateway-request-body">
        <pre><code><span v-for="(part, index) in activeRequestParts" :key="index" :class="part.style">{{ part.text }}</span></code></pre>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, ref, useId } from 'vue'
import { useI18n } from 'vue-i18n'
import Icon from '@/components/icons/Icon.vue'
import { useClipboard } from '@/composables/useClipboard'

const props = defineProps<{
  headingId?: string
  panelId?: string
}>()

const fallbackId = useId()
const headingId = computed(() => props.headingId || `api-example-title-${fallbackId}`)
const panelId = computed(() => props.panelId || `api-example-panel-${fallbackId}`)

const { t } = useI18n()
const { copied, copyToClipboard } = useClipboard({ notify: false })
const copyFailed = ref(false)
const tabIdPrefix = 'protocol-tab-'

interface ProtocolExample {
  id: 'anthropic' | 'openai' | 'gemini'
  label: string
  method: string
  endpoint: string
  body: string
}

const protocolExamples: readonly ProtocolExample[] = [
  {
    id: 'anthropic',
    label: 'Anthropic',
    method: 'POST',
    endpoint: '/v1/messages',
    body: `{
  "model": "YOUR_MODEL",
  "max_tokens": 256,
  "messages": [
    { "role": "user", "content": "Hello!" }
  ]
}`
  },
  {
    id: 'openai',
    label: 'OpenAI',
    method: 'POST',
    endpoint: '/v1/responses',
    body: `{
  "model": "YOUR_MODEL",
  "input": "Hello!"
}`
  },
  {
    id: 'gemini',
    label: 'Gemini',
    method: 'POST',
    endpoint: '/v1beta/models/YOUR_MODEL:generateContent',
    body: `{
  "contents": [
    { "role": "user", "parts": [{ "text": "Hello!" }] }
  ]
}`
  }
]

const activeProtocolId = ref<ProtocolExample['id']>('anthropic')
const activeProtocol = computed(
  () => protocolExamples.find((item) => item.id === activeProtocolId.value) ?? protocolExamples[0]
)

const activeRequestParts = computed(() =>
  activeProtocol.value.body.split(/("[^"]*")/).map((text, index, parts) => ({
    text,
    style:
      index % 2 === 0
        ? undefined
        : parts[index + 1]?.startsWith(':')
          ? 'gateway-json-key font-medium'
          : 'gateway-json-string'
  }))
)

const protocolTabs = ref<HTMLElement>()
const copiedProtocolId = ref<ProtocolExample['id']>()
const copySuccess = computed(() => !copyFailed.value && copied.value && copiedProtocolId.value === activeProtocolId.value)
let copyRevision = 0

function selectProtocol(id: ProtocolExample['id']) {
  if (id === activeProtocolId.value) return
  activeProtocolId.value = id
  copyRevision++
  copiedProtocolId.value = undefined
  copyFailed.value = false
}

async function handleProtocolKeys(event: KeyboardEvent) {
  const length = protocolExamples.length
  const current = protocolExamples.findIndex((example) => example.id === activeProtocolId.value)
  let next: number
  switch (event.key) {
    case 'ArrowRight': next = (current + 1) % length; break
    case 'ArrowLeft': next = (current + length - 1) % length; break
    case 'Home': next = 0; break
    case 'End': next = length - 1; break
    default: return
  }
  event.preventDefault()
  selectProtocol(protocolExamples[next].id)
  await nextTick()
  protocolTabs.value?.querySelectorAll('button')[next]?.focus()
}

async function copyRequest() {
  const revision = ++copyRevision
  const protocol = activeProtocol.value
  const success = await copyToClipboard(protocol.body)
  if (revision !== copyRevision) return
  copiedProtocolId.value = success ? protocol.id : undefined
  copyFailed.value = !success
}
</script>
