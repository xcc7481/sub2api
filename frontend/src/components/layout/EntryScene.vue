<template>
  <div ref="root" class="entry-scene" :class="'scene-' + scene">
    <div class="scene-stage">
      <picture>
        <source :media="scene === 'home' ? '(max-width: 640px)' : '(max-width: 1023px)'" :srcset="images[scene].small" />
        <img :src="images[scene].large" alt="" width="1152" height="768" decoding="async" />
      </picture>
      <canvas ref="canvas" width="1152" height="768" aria-hidden="true"></canvas>
      <svg v-if="scene === 'home'" viewBox="0 0 1536 1024" aria-hidden="true" class="scene-wire">
        <path v-show="signal > 0 && signal < 1" pathLength="1" d="M790 862 C874 954 1142 940 1200 878 C1238 832 1143 804 1048 829 C899 862 971 928 1131 906 C1398 890 1560 806 1421 712" fill="none" stroke="#baffdf" stroke-width="10" stroke-linecap="round" stroke-dasharray=".075 1.1" :stroke-dashoffset="-signal" />
      </svg>
    </div>
    <div v-if="scene === 'home'" class="scene-controls">
      <button type="button" class="scene-send" @click="play"><span aria-hidden="true">↵</span> {{ t('home.desk.sendDemo') }}</button>
      <span role="status">{{ t('home.desk.' + status) }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useMediaQuery, useEventListener, useIntersectionObserver, useDocumentVisibility, useResizeObserver } from '@vueuse/core'
import { useI18n } from 'vue-i18n'
import { characterRenderer, type SceneName } from './entryCharacter'
import home from '@/assets/entry/home.webp'
import homeSmall from '@/assets/entry/home-mobile.webp'
import login from '@/assets/entry/login.webp'
import loginSmall from '@/assets/entry/login-small.webp'
import register from '@/assets/entry/register.webp'
import registerSmall from '@/assets/entry/register-small.webp'

const props = defineProps<{ scene: SceneName }>()
const images = { home: {large:home,small:homeSmall}, login:{large:login,small:loginSmall}, register:{large:register,small:registerSmall} }
const { t } = useI18n()
const root = ref<HTMLElement>()
const canvas = ref<HTMLCanvasElement>()
const zone = ref<HTMLElement>()
const reduced = useMediaQuery('(prefers-reduced-motion: reduce)')
const small = useMediaQuery('(max-width: 1023px)')
const visibility = useDocumentVisibility()
const visible = ref(false)
const status = ref<'demoHint' | 'demoSending' | 'demoDone'>('demoHint')
const signal = ref(0)
let elapsed = 0, x = 0, y = 0, attention = 0
let pointer: { x: number; y: number } | undefined
let bounds: DOMRect | undefined
let frame = 0, previous = 0, blinkTimer = 0, blinkTime = Infinity
let avert = false, disposed = false, loading = false
let draw: Awaited<ReturnType<typeof characterRenderer>> | undefined
const active = () => visible.value && visibility.value === 'visible' && (props.scene === 'home' || !small.value)

function sleep() {
  cancelAnimationFrame(frame)
  clearTimeout(blinkTimer)
  frame = previous = blinkTimer = 0
  blinkTime = Infinity
}

function wake() {
  if (!frame && draw && active()) frame = requestAnimationFrame(tick)
}

function gazeTarget() {
  if (avert) return { x: -1, y: -.95, attention: 0 }
  if (!pointer || !bounds?.width || reduced.value) return { x: 0, y: 0, attention: 0 }
  const u = (pointer.x - bounds.left) / bounds.width
  const v = (pointer.y - bounds.top) / bounds.height
  const distance = Math.hypot((u - .76) / .25, (v - .51) / .36)
  const near = Math.max(0, Math.min(1, 1.4 - distance))
  const weight = near * near * (3 - 2 * near)
  const px = Math.max(-1, Math.min(1, (u - .37) * 3))
  const py = Math.max(-1, Math.min(1, (v - .27) * 2.5))
  return { x: px + (1 - px) * weight, y: py + (.55 - py) * weight, attention: weight }
}

function tick(now: number) {
  frame = 0
  if (!draw || !active()) return
  bounds ??= canvas.value?.getBoundingClientRect()
  const dt = previous ? Math.min(now - previous, 64) : 16
  previous = now
  elapsed = reduced.value ? 2000 : Math.min(2000, elapsed + dt)
  const target = gazeTarget()
  const ease = reduced.value ? 1 : 1 - Math.exp(-dt / 45)
  x += (target.x - x) * ease
  y += (target.y - y) * ease
  attention += (target.attention - attention) * ease
  blinkTime += dt
  const blinking = !reduced.value && blinkTime < 180
  const lid = blinking ? Math.sin(Math.PI * blinkTime / 180) : 0
  draw(x, y, attention, elapsed, lid)
  signal.value = Math.max(0, Math.min(1, (elapsed - 540) / 610))
  if (elapsed >= 1190 && status.value === 'demoSending') status.value = 'demoDone'

  const settling = Math.abs(target.x - x) + Math.abs(target.y - y) + Math.abs(target.attention - attention) > .002
  if (elapsed < 2000 || settling || blinking) {
    wake()
  } else {
    previous = 0
    if (!reduced.value && !blinkTimer) blinkTimer = window.setTimeout(() => {
      blinkTimer = 0
      blinkTime = 0
      wake()
    }, 4500)
  }
}

function play() {
  elapsed = reduced.value ? 2000 : 0
  blinkTime = Infinity
  clearTimeout(blinkTimer)
  blinkTimer = 0
  status.value = !draw || reduced.value ? 'demoDone' : 'demoSending'
  wake()
}
function invalidateBounds() {
  bounds = undefined
  if (pointer) wake()
}
useResizeObserver(canvas, invalidateBounds)
useEventListener(window, 'resize', invalidateBounds)
useEventListener(window, 'scroll', invalidateBounds, { capture: true, passive: true })
useEventListener(zone, 'pointermove', (event: PointerEvent) => {
  if (reduced.value || event.pointerType === 'touch') return
  pointer = { x: event.clientX, y: event.clientY }
  wake()
})
useEventListener(zone, 'pointerleave', () => { pointer = undefined; wake() })
useEventListener(zone, 'focusin', (e: FocusEvent) => {
  avert = props.scene !== 'home' && e.target instanceof HTMLInputElement && (e.target.type === 'password' || /password/.test(e.target.autocomplete))
  wake()
})
useEventListener(zone, 'focusout', () => { avert = false; wake() })
useIntersectionObserver(root, ([entry]) => { visible.value = entry.isIntersecting })
watch([visible, visibility, small, reduced], () => {
  sleep()
  bounds = undefined
  if (active()) prepare()
})
async function prepare() {
  if (draw) return wake()
  if (loading || !canvas.value || !active()) return
  loading = true
  try {
    draw = await characterRenderer(canvas.value!, props.scene)
    if (!disposed) wake()
  } catch {
    if (!disposed) status.value = status.value === 'demoSending' ? 'demoDone' : status.value
  } finally {
    loading = false
  }
}
onMounted(() => {
  zone.value = root.value?.closest<HTMLElement>('.desk-hero, .entry-auth-content') || root.value
  prepare()
})
onBeforeUnmount(() => { disposed = true; sleep() })
</script>

<style src="@/assets/entry/entry.css"></style>
