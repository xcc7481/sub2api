<template>
  <div
    class="gateway-motion"
    :class="{
      'gateway-motion-auth': !showCaption && !backdrop,
      'gateway-motion-backdrop': backdrop
    }"
  >
    <div ref="stage" class="gateway-motion-stage" aria-hidden="true">
      <canvas ref="canvas"></canvas>
      <div ref="core" class="gateway-motion-core">
        <div class="gateway-motion-core-ring" aria-hidden="true"></div>
        <img :src="siteLogo || '/logo.svg'" alt="" width="36" height="36" />
        <span :title="siteName" class="gateway-motion-core-name">{{ siteName }}</span>
        <span v-if="backdrop" class="gateway-motion-core-meta">
          <i class="gateway-motion-core-dot" aria-hidden="true"></i>
          API Gateway
        </span>
      </div>
      <span
        v-for="source in activeSources"
        :key="source.label"
        class="gateway-motion-node gateway-motion-source"
        :class="{ 'gateway-motion-node-secondary': source.secondary }"
        :style="{ '--x': source.x, '--y': source.y, '--dot': source.color }"
      >
        <span class="gateway-motion-node-label">{{ source.label }}</span>
        <span v-if="backdrop && source.meta" class="gateway-motion-node-meta">{{ source.meta }}</span>
      </span>
      <span
        v-for="target in activeTargets"
        :key="target.provider"
        class="gateway-motion-node gateway-motion-target"
        :class="{ 'gateway-motion-node-secondary': target.secondary }"
        :style="{ '--x': target.x, '--y': target.y, '--dot': target.color }"
      >
        <span class="gateway-motion-node-label">{{ t(`home.providers.${target.provider}`) }}</span>
        <span v-if="backdrop && target.meta" class="gateway-motion-node-meta">{{ target.meta }}</span>
      </span>
    </div>
    <ol v-if="showCaption" class="gateway-motion-caption" :aria-label="t('home.connectionDiagram')">
      <li>
        <strong>{{ t('home.requestStep') }}</strong>
        <span>{{ t('home.requestStepDetail') }}</span>
      </li>
      <li>
        <strong>{{ t('home.gatewayStep') }}</strong>
        <span>{{ t('home.gatewayStepDetail', { siteName }) }}</span>
      </li>
      <li>
        <strong>{{ t('home.modelStep') }}</strong>
        <span>{{ t('home.modelStepDetail') }}</span>
        <span class="sr-only">{{ providerNames }}</span>
      </li>
    </ol>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'

const props = withDefaults(defineProps<{
  siteName: string
  siteLogo: string
  showCaption?: boolean
  backdrop?: boolean
}>(), {
  showCaption: true,
  backdrop: false
})

const { t } = useI18n()
const stage = ref<HTMLDivElement>()
const canvas = ref<HTMLCanvasElement>()
const core = ref<HTMLDivElement>()

interface SourceNode {
  label: string
  meta?: string
  x: string
  y: string
  color: string
  secondary?: boolean
}

interface TargetNode {
  provider: string
  meta?: string
  x: string
  y: string
  color: string
  secondary?: boolean
}

const inlineSources: SourceNode[] = [
  { label: 'POST', x: '20%', y: '25%', color: '#0071E3' },
  { label: 'JSON', x: '22%', y: '50%', color: '#248A3D' },
  { label: 'SDK', x: '19%', y: '75%', color: '#008B9A' }
]

const backdropSources: SourceNode[] = [
  { label: 'Claude Code', meta: 'Anthropic', x: '11%', y: '23%', color: '#0071E3' },
  { label: 'Cursor', meta: 'IDE', x: '9%', y: '40%', color: '#008B9A', secondary: true },
  { label: 'Codex CLI', meta: 'Responses', x: '8%', y: '57%', color: '#248A3D' },
  { label: 'REST API', meta: 'POST', x: '9%', y: '74%', color: '#5856D6' },
  { label: 'SDK · Agent', meta: 'Stream', x: '12%', y: '89%', color: '#0071E3', secondary: true }
]

const inlineTargets: TargetNode[] = [
  { provider: 'claude', x: '76%', y: '20%', color: '#0071E3' },
  { provider: 'gpt', x: '79%', y: '40%', color: '#248A3D' },
  { provider: 'gemini', x: '78%', y: '60%', color: '#008B9A' },
  { provider: 'antigravity', x: '74%', y: '80%', color: '#5856D6' }
]

const backdropTargets: TargetNode[] = [
  { provider: 'claude', meta: '/v1/messages', x: '89%', y: '23%', color: '#0071E3' },
  { provider: 'gpt', meta: '/v1/responses', x: '91%', y: '40%', color: '#248A3D' },
  { provider: 'gemini', meta: '/v1beta', x: '92%', y: '57%', color: '#008B9A' },
  { provider: 'antigravity', meta: 'Unified', x: '90%', y: '74%', color: '#5856D6' },
  { provider: 'pool', meta: 'Failover', x: '88%', y: '89%', color: '#0A84FF', secondary: true }
]

const activeSources = computed(() => (props.backdrop ? backdropSources : inlineSources))
const activeTargets = computed(() => (props.backdrop ? backdropTargets : inlineTargets))

type Point = { x: number; y: number }
type Path = [Point, Point, Point, Point]
interface FiberRoute {
  main: Path
  harmonic: Path
  waypoint: Point
}

const providerNames = computed(() => activeTargets.value.map(target => t(`home.providers.${target.provider}`)).join(', '))
const lightColors = ['#0071E3', '#008B9A', '#248A3D', '#5856D6', '#0A84FF']
const darkColors = ['#389BFF', '#40C8E0', '#30D158', '#8B87FF', '#5AC8FA']
const cycleDuration = 3600
let dispose: (() => void) | undefined

function pointOnCurve([a, b, c, d]: Path, time: number): Point {
  const rest = 1 - time
  const sample = (axis: keyof Point) =>
    rest ** 3 * a[axis] + 3 * rest ** 2 * time * b[axis] + 3 * rest * time ** 2 * c[axis] + time ** 3 * d[axis]
  return { x: sample('x'), y: sample('y') }
}

function startAnimation(
  diagram: HTMLDivElement,
  layer: HTMLCanvasElement,
  gateway: HTMLDivElement,
  context: CanvasRenderingContext2D,
  isBackdrop: boolean
) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
  let isDark = document.documentElement.classList.contains('dark')
  let width = 0
  let height = 0
  let hubX = 0
  let hubY = 0
  let radius = 0
  let incoming: FiberRoute[] = []
  let outgoing: FiberRoute[] = []
  let visible = false
  let frame = 0
  let startTime = 0
  let elapsed = 0

  function drawLattice() {
    if (!isBackdrop) return
    const spacing = 34
    const maxDist = Math.min(width * 0.44, 520)
    const startX = Math.max(0, Math.floor((hubX - maxDist) / spacing) * spacing)
    const endX = Math.min(width, hubX + maxDist)
    const startY = Math.max(0, Math.floor((hubY - maxDist * 0.78) / spacing) * spacing)
    const endY = Math.min(height, hubY + maxDist * 0.78)

    for (let x = startX; x <= endX; x += spacing) {
      for (let y = startY; y <= endY; y += spacing) {
        const dx = (x - hubX) / maxDist
        const dy = (y - hubY) / (maxDist * 0.78)
        const dist = Math.hypot(dx, dy)
        if (dist > 1 || dist < 0.22) continue
        const alpha = (1 - dist) * (isDark ? 0.22 : 0.16)
        context.fillStyle = isDark ? `rgba(110, 178, 255, ${alpha.toFixed(3)})` : `rgba(0, 102, 204, ${alpha.toFixed(3)})`
        context.beginPath()
        context.arc(x, y, 1.15, 0, Math.PI * 2)
        context.fill()
      }
    }
  }

  function drawPulse(path: Path, color: string, time: number, thickness = 3.2, headRadius = 3.8) {
    if (time <= 0.01 || time >= 0.99) return
    const head = pointOnCurve(path, time)
    const tailTime = Math.max(time - 0.26, 0)
    const tail = pointOnCurve(path, tailTime)
    const light = context.createLinearGradient(tail.x, tail.y, head.x, head.y)
    light.addColorStop(0, color + '00')
    light.addColorStop(0.55, color + '88')
    light.addColorStop(1, color)

    context.save()
    context.shadowColor = color
    context.shadowBlur = isDark ? 12 : 9
    context.lineWidth = thickness
    context.lineCap = 'round'
    context.strokeStyle = light
    context.beginPath()
    context.moveTo(tail.x, tail.y)
    for (let i = 1; i <= 14; i++) {
      const point = pointOnCurve(path, tailTime + ((time - tailTime) * i) / 14)
      context.lineTo(point.x, point.y)
    }
    context.stroke()

    context.beginPath()
    context.fillStyle = color
    context.arc(head.x, head.y, headRadius, 0, Math.PI * 2)
    context.fill()

    context.beginPath()
    context.fillStyle = '#ffffff'
    context.arc(head.x, head.y, Math.max(1.4, headRadius * 0.44), 0, Math.PI * 2)
    context.fill()
    context.restore()
  }

  function drawFiberRoute(route: FiberRoute, color: string, primaryPhase: number, secondaryPhase: number) {
    const [start, first, second, end] = route.main
    const [hStart, hFirst, hSecond, hEnd] = route.harmonic

    // Subtle harmonic parallel fiber for optical depth
    if (isBackdrop) {
      context.beginPath()
      context.moveTo(hStart.x, hStart.y)
      context.bezierCurveTo(hFirst.x, hFirst.y, hSecond.x, hSecond.y, hEnd.x, hEnd.y)
      context.strokeStyle = isDark ? color + '26' : color + '1E'
      context.lineWidth = 1
      context.stroke()
    }

    // Main fiber strand
    context.beginPath()
    context.moveTo(start.x, start.y)
    context.bezierCurveTo(first.x, first.y, second.x, second.y, end.x, end.y)
    context.strokeStyle = isDark ? color + '66' : color + '4C'
    context.lineWidth = 1.65
    context.stroke()

    // Mid-route telemetry relay waypoint
    if (isBackdrop) {
      const { x, y } = route.waypoint
      const pulseNear =
        Math.abs(primaryPhase - 0.5) < 0.08 || Math.abs(secondaryPhase - 0.5) < 0.08
      context.beginPath()
      context.arc(x, y, pulseNear ? 4.4 : 3.1, 0, Math.PI * 2)
      context.fillStyle = isDark ? 'rgba(20, 22, 28, 0.92)' : 'rgba(255, 255, 255, 0.92)'
      context.fill()
      context.lineWidth = 1.4
      context.strokeStyle = pulseNear ? color : (isDark ? color + '88' : color + '72')
      context.stroke()

      context.beginPath()
      context.arc(x, y, 1.35, 0, Math.PI * 2)
      context.fillStyle = color
      context.fill()
    }

    // Staggered continuous light packets
    drawPulse(route.main, color, primaryPhase, 3.2, 3.8)
    if (isBackdrop) {
      drawPulse(route.harmonic, color, secondaryPhase, 2.0, 2.5)
    }
  }

  function render(nowElapsed: number, staticMode = false) {
    if (!width || !height) return
    context.clearRect(0, 0, width, height)
    const palette = isDark ? darkColors : lightColors
    const baseT = (nowElapsed % cycleDuration) / cycleDuration
    const activation = staticMode ? 0 : Math.sin(baseT * Math.PI * 2) * 0.5 + 0.5
    gateway.style.setProperty('--activation', String(1 + activation * 0.035))

    // Soft architectural ambient aura behind the central hub
    if (isBackdrop) {
      const aura = context.createRadialGradient(hubX, hubY, radius * 0.4, hubX, hubY, Math.max(radius * 4.4, 260))
      aura.addColorStop(0, isDark ? 'rgba(56, 155, 255, 0.22)' : 'rgba(0, 113, 227, 0.14)')
      aura.addColorStop(0.45, isDark ? 'rgba(64, 200, 224, 0.08)' : 'rgba(0, 139, 154, 0.06)')
      aura.addColorStop(1, 'rgba(0, 113, 227, 0)')
      context.fillStyle = aura
      context.beginPath()
      context.arc(hubX, hubY, Math.max(radius * 4.4, 260), 0, Math.PI * 2)
      context.fill()
    }

    // Subtle precision micro-dot field around the hub
    drawLattice()

    const ringBase = isDark ? '#389BFF' : '#0071E3'

    // Concentric radar rings + precision rotating dashed compass dial
    const ringAlphas = isDark ? ['48', '2E', '1C', '10'] : ['36', '24', '16', '0D']
    ringAlphas.forEach((alpha, index) => {
      const expansion = radius + 14 + index * 22 + activation * 4 * (index + 1)
      context.beginPath()
      context.arc(hubX, hubY, expansion, 0, Math.PI * 2)
      context.lineWidth = index === 0 ? 1.25 : 1
      context.strokeStyle = ringBase + alpha
      context.stroke()
    })

    if (isBackdrop) {
      // Precision dashed orbital dial rotating slowly around the gateway hub
      const angle = staticMode ? 0.35 : (nowElapsed / 28000) * Math.PI * 2
      const dialRadius = radius + 48
      context.save()
      context.translate(hubX, hubY)
      context.rotate(angle)
      context.setLineDash([4, 9])
      context.beginPath()
      context.arc(0, 0, dialRadius, 0, Math.PI * 2)
      context.lineWidth = 1.2
      context.strokeStyle = isDark ? 'rgba(56, 155, 255, 0.32)' : 'rgba(0, 113, 227, 0.24)'
      context.stroke()

      // Cardinal precision ticks on the outer orbital ring
      context.setLineDash([])
      for (let i = 0; i < 8; i++) {
        const tickAngle = (i * Math.PI) / 4
        const r1 = dialRadius - 3
        const r2 = dialRadius + 3
        context.beginPath()
        context.moveTo(Math.cos(tickAngle) * r1, Math.sin(tickAngle) * r1)
        context.lineTo(Math.cos(tickAngle) * r2, Math.sin(tickAngle) * r2)
        context.lineWidth = 1.2
        context.strokeStyle = isDark ? 'rgba(90, 200, 250, 0.45)' : 'rgba(0, 113, 227, 0.34)'
        context.stroke()
      }
      context.restore()

      // Expanding telemetry ripple waves synced with packet throughput
      if (!staticMode) {
        for (let r = 0; r < 2; r++) {
          const waveT = (baseT + r * 0.5) % 1
          const waveRadius = radius + 10 + waveT * 118
          const waveAlpha = (1 - waveT) * (isDark ? 0.28 : 0.20)
          context.beginPath()
          context.arc(hubX, hubY, waveRadius, 0, Math.PI * 2)
          context.lineWidth = 1.4
          context.strokeStyle = isDark
            ? `rgba(56, 155, 255, ${waveAlpha.toFixed(3)})`
            : `rgba(0, 113, 227, ${waveAlpha.toFixed(3)})`
          context.stroke()
        }
      }
    }

    // Continuous staggered light streams on all incoming & outgoing fiber routes
    incoming.forEach((route, index) => {
      const color = palette[index % palette.length]
      const offset = index * 0.19
      const primary = staticMode ? 0 : ((baseT + offset) % 1)
      const secondary = staticMode ? 0 : ((baseT + offset + 0.52) % 1)
      drawFiberRoute(route, color, primary, secondary)
    })

    outgoing.forEach((route, index) => {
      const color = palette[index % palette.length]
      const offset = 0.28 + index * 0.17
      const primary = staticMode ? 0 : ((baseT + offset) % 1)
      const secondary = staticMode ? 0 : ((baseT + offset + 0.48) % 1)
      drawFiberRoute(route, color, primary, secondary)
    })
  }

  function measure() {
    const box = diagram.getBoundingClientRect()
    width = box.width
    height = box.height
    if (!width || !height) return

    const scale = Math.min(window.devicePixelRatio || 1, 2)
    layer.width = Math.round(width * scale)
    layer.height = Math.round(height * scale)
    context.setTransform(scale, 0, 0, scale, 0, 0)

    const gatewayBox = gateway.getBoundingClientRect()
    radius = gateway.offsetWidth / 2
    hubX = gatewayBox.width ? gatewayBox.left + gatewayBox.width / 2 - box.left : width / 2
    hubY = gatewayBox.height ? gatewayBox.top + gatewayBox.height / 2 - box.top : height / 2

    function buildRoutes(selector: string, outbound: boolean): FiberRoute[] {
      return Array.from(diagram.querySelectorAll(selector))
        .filter((node) => node.getClientRects().length)
        .map((node, index, all) => {
          const rect = node.getBoundingClientRect()
          const point = { x: (outbound ? rect.left : rect.right) - box.left, y: rect.top + rect.height / 2 - box.top }
          const spread = all.length > 1 ? (index / (all.length - 1) - 0.5) * 2 : 0
          const center = {
            x: hubX + (outbound ? 0.86 : -0.86) * radius,
            y: hubY + spread * radius * 0.42
          }
          const [start, end] = outbound ? [center, point] : [point, center]
          const curve = (end.x - start.x) * 0.48
          const main: Path = [
            start,
            { x: start.x + curve, y: start.y },
            { x: end.x - curve, y: end.y },
            end
          ]
          const bend = (index % 2 === 0 ? -1 : 1) * 14
          const harmonic: Path = [
            start,
            { x: start.x + curve * 0.92, y: start.y + bend },
            { x: end.x - curve * 0.92, y: end.y - bend * 0.55 },
            end
          ]
          return {
            main,
            harmonic,
            waypoint: pointOnCurve(main, 0.5)
          }
        })
    }

    incoming = buildRoutes('.gateway-motion-source', false)
    outgoing = buildRoutes('.gateway-motion-target', true)
    render(elapsed, reducedMotion.matches)
  }

  function tick(now: number) {
    elapsed = now - startTime
    render(elapsed, false)
    frame = requestAnimationFrame(tick)
  }

  function syncPlayback() {
    cancelAnimationFrame(frame)
    if (!visible || reducedMotion.matches || document.hidden) {
      render(elapsed, true)
      return
    }
    startTime = performance.now() - elapsed
    frame = requestAnimationFrame(tick)
  }

  const themeObserver = new MutationObserver(() => {
    isDark = document.documentElement.classList.contains('dark')
    render(elapsed, reducedMotion.matches)
  })
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })

  const sizeObserver = new ResizeObserver(measure)
  const visibilityObserver = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting && entry.intersectionRatio > 0
    syncPlayback()
  })
  sizeObserver.observe(diagram)
  visibilityObserver.observe(diagram)
  reducedMotion.addEventListener('change', syncPlayback)
  document.addEventListener('visibilitychange', syncPlayback)
  measure()

  return () => {
    cancelAnimationFrame(frame)
    themeObserver.disconnect()
    sizeObserver.disconnect()
    visibilityObserver.disconnect()
    reducedMotion.removeEventListener('change', syncPlayback)
    document.removeEventListener('visibilitychange', syncPlayback)
  }
}

onMounted(() => {
  const diagram = stage.value
  const layer = canvas.value
  const gateway = core.value
  if (!diagram || !layer || !gateway || !window.IntersectionObserver || !window.ResizeObserver) return
  if (/jsdom/i.test(navigator.userAgent)) return
  const context = layer.getContext('2d')
  if (!context) return

  dispose = startAnimation(diagram, layer, gateway, context, props.backdrop)
})

onBeforeUnmount(() => dispose?.())
</script>
