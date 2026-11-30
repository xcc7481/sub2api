// Coordinates use the 1536 × 1024 master artwork. Each atlas contains only
// the moving part so the desk, fur and reflections keep their registration.
type Rect = [number, number, number, number]
type Point = [number, number]
export type SceneName = 'home' | 'login' | 'register'
interface Rig {
  eyes: Rect; irises: [Rect, Rect]; paw: Rect; screen: Rect; face: Point; tilt: number; size: number; lamp: Point
}
const rigs: Record<SceneName, Rig> = {
  home: { eyes: [422,144,320,232], irises: [[522,263,27,25],[664,215,15,21]], paw: [272,554,368,296], screen: [987,422,254,174], face: [1118,502], tilt: .07, size: 1, lamp: [1222,721] },
  login: { eyes: [554,277,224,172], irises: [[632,381,18,18],[712,326,12,14]], paw: [444,514,290,208], screen: [920,390,140,97], face: [992,433], tilt: .27, size: .61, lamp: [1053,575] },
  register: { eyes: [486,136,312,220], irises: [[594,273,26,26],[719,204,13,21]], paw: [520,431,442,343], screen: [1134,409,225,169], face: [1247,485], tilt: -.09, size: 1, lamp: [1345,697] },
}
const files = import.meta.glob<string>('/src/assets/entry/*-*.webp', { eager: true, query: '?url', import: 'default' })
async function loadLayer(name: string) {
  const img = new Image()
  img.src = files['/src/assets/entry/' + name + '.webp']
  await img.decode()
  return img
}
export async function characterRenderer(canvas: HTMLCanvasElement, scene: SceneName) {
  const [eyes, key, screen, nod] = await Promise.all([
    loadLayer(scene + '-eyes'), loadLayer(scene + '-key'), loadLayer(scene + '-display'),
    scene === 'home' ? loadLayer('home-nod') : undefined,
  ])
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Canvas unavailable')
  const rig = rigs[scene]
  function sprite(atlas: HTMLImageElement, cols: number, rows: number, frame: number, bounds: Rect, alpha = 1) {
    const w = atlas.width / cols, h = atlas.height / rows
    ctx!.globalAlpha = alpha
    // Each frame has a four-pixel gutter to avoid sampling its neighbor when scaled.
    ctx!.drawImage(atlas, frame % cols * w + 4, Math.floor(frame / cols) * h + 4, w - 8, h - 8, ...bounds)
    ctx!.globalAlpha = 1
  }
  const headBounds: Rect = [216, 40, 648, 600]
  ctx.setTransform(canvas.width / 1536, 0, 0, canvas.height / 1024, 0, 0)
  let lastHead = 0, lastPaw = 0, lastWaiting: boolean | undefined

  function pose(atlas: HTMLImageElement, progress: number, bounds: Rect) {
    const frame = progress * 7
    const index = Math.floor(frame)
    sprite(atlas, 4, 2, index, bounds)
    if (index < 7) sprite(atlas, 4, 2, index + 1, bounds, frame - index)
  }

  // Stretch the texture around the iris. The catchlight travels with the pupil
  // while the outer edge stays attached to the photographed fur.
  const patches = rig.irises.map(([cx, cy, rx, ry]) => ({
    x: [-1.45, -.48, .48, 1.45].map(k => cx + k * rx),
    y: [-1.45, -.48, .48, 1.45].map(k => cy + k * ry),
    rx, ry,
  }))
  function drawEyes(gazeX: number, gazeY: number, lid: number, alpha: number) {
    const [left, top, width, height] = rig.eyes
    const tileW = eyes.width / 3, tileH = eyes.height / 4
    const scaleX = (tileW - 8) / width, scaleY = (tileH - 8) / height
    ctx!.globalAlpha = alpha
    for (const patch of patches) {
      const { x, y, rx, ry } = patch
      const ox = gazeX * rx * .42, oy = gazeY * ry * .36
      const destX = [x[0], x[1] + ox, x[2] + ox, x[3]]
      const destY = [y[0], y[1] + oy, y[2] + oy, y[3]]
      for (let j = 0; j < 3; j++) {
        for (let i = 0; i < 3; i++) {
          ctx!.drawImage(eyes, tileW + 4 + (x[i] - left) * scaleX,
            tileH + 4 + (y[j] - top) * scaleY, (x[i+1] - x[i]) * scaleX,
            (y[j+1] - y[j]) * scaleY, destX[i], destY[j],
            destX[i+1] - destX[i], destY[j+1] - destY[j])
        }
      }
    }
    ctx!.globalAlpha = 1
    if (lid > 0) sprite(eyes, 3, 4, 9, rig.eyes, lid * alpha)
  }

  return (gazeX: number, gazeY: number, gateway: number, elapsed: number, lid: number) => {
    const press = Math.max(0, Math.min(1, elapsed / 360, (1050 - elapsed) / 440))
    const head = nod ? Math.max(0, Math.min(1, elapsed / 470, (1680 - elapsed) / 600)) : 0
    const paw = scene === 'register' ? Math.max(0, 1 - elapsed / 850) : press
    // The head and paw atlases overlap. Clear both before painting them back in order.
    if (head || lastHead) ctx.clearRect(...headBounds)
    else ctx.clearRect(...rig.eyes)
    if (paw || lastPaw) ctx.clearRect(...rig.paw)
    if (head && nod) pose(nod, head, headBounds)
    const eyeOpacity = Math.max(0, 1 - head * 7)
    if (eyeOpacity > 0) drawEyes(gazeX, gazeY, lid, eyeOpacity)
    if (paw) pose(key, paw, rig.paw)
    lastHead = head
    lastPaw = paw
    ctx.drawImage(screen, ...rig.screen)
    ctx.save()
    ctx.translate(...rig.face)
    ctx.rotate(rig.tilt)
    ctx.scale(rig.size,rig.size)
    const waiting = elapsed < 1140
    ctx.fillStyle = waiting ? '#87b7a2' : '#98ffc7'
    ctx.shadowColor = '#4dfa99'
    ctx.shadowBlur = waiting ? 2 : 10
    const offset = -20 * gateway
    for (const x of [-58,58]) ctx.fillRect(x - 11 + offset, waiting ? 0 : -18, 22, waiting ? 8 : 34 - 26 * lid)
    ctx.fillRect(-25, waiting ? 42 : 49, 50, 10)
    if (!waiting) {
      ctx.fillRect(-37,37,12,13)
      ctx.fillRect(25,37,12,13)
    }
    ctx.restore()
    if (lastWaiting === waiting) return
    lastWaiting = waiting
    ctx.clearRect(rig.lamp[0] - 44, rig.lamp[1] - 44, 88, 88)
    ctx.save()
    ctx.translate(...rig.lamp)
    ctx.fillStyle = waiting ? '#355149' : '#91ffda'
    ctx.shadowColor = '#5cffe0'
    ctx.shadowBlur = waiting ? 0 : 18
    ctx.beginPath()
    ctx.arc(0,0,scene === 'login' ? 9 : 14,0,Math.PI*2)
    ctx.fill()
    ctx.restore()
  }
}
