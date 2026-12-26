import { bucketOf, fnv1a } from './hash'
import { isMonogramCell, MONOGRAM_SIZE } from './monogram'

/**
 * BLOCK FIELD
 * -----------
 * Lapangan balok 3D di hero, digambar dengan Canvas 2D biasa (tanpa library 3D)
 * supaya ringan. Cara kerjanya sama seperti hash table:
 *
 *   teks -> fungsi hash -> nomor balok -> balok itu menyala
 *
 * Kalau dua teks jatuh di balok yang sama saat masih menyala, itulah yang
 * disebut "collision", dan baloknya berubah menjadi ungu.
 */

const GAP = 0.045 // celah antarbalok
const SLAB_DEPTH = 4.6 // tinggi sisi lapangan bagian depan
const DROP_HEIGHT = 11 // dari mana kunci dijatuhkan
const DROP_TIME = 0.42 // lama jatuh (detik)
const LETTER_HEIGHT = 1.75 // tinggi huruf IR
const COLOR_STEPS = 48

// Gradasi warna dari balok padam sampai paling terang.
const RAMPS = {
  blue: [
    [17, 27, 62],
    [26, 56, 168],
    [61, 125, 255],
    [176, 236, 255],
  ],
  lilac: [
    [17, 27, 62],
    [72, 54, 176],
    [146, 118, 255],
    [232, 225, 255],
  ],
}

// Seberapa terang tiap sisi balok (cahaya datang dari kiri atas).
const FACES = {
  top: { light: 1, dark: [0, 0, 0] },
  front: { light: 0.5, dark: [3, 5, 14] },
  side: { light: 0.3, dark: [3, 4, 12] },
}

const clamp = (value, min, max) => Math.min(max, Math.max(min, value))
const lerp = (a, b, t) => a + (b - a) * t
const rgb = (c, alpha = 1) => `rgba(${c.map(Math.round).join(',')},${alpha})`

function sampleRamp(ramp, t) {
  const position = clamp(t, 0, 1) * (ramp.length - 1)
  const index = Math.min(Math.floor(position), ramp.length - 2)
  return ramp[index].map((c, i) => lerp(c, ramp[index + 1][i], position - index))
}

/** Semua warna dihitung sekali di awal supaya tidak dihitung ulang tiap frame. */
function buildPalette() {
  const palette = {}
  for (const [name, ramp] of Object.entries(RAMPS)) {
    palette[name] = Array.from({ length: COLOR_STEPS }, (_, step) => {
      const color = sampleRamp(ramp, step / (COLOR_STEPS - 1))
      const shade = ({ light, dark }) => color.map((c, i) => c * light + dark[i])
      return {
        top: rgb(shade(FACES.top)),
        front: rgb(shade(FACES.front)),
        side: rgb(shade(FACES.side)),
        frontFade: rgb(shade(FACES.front), 0),
        sideFade: rgb(shade(FACES.side), 0),
        edge: rgb(color.map((c) => Math.min(255, c * 1.25 + 34)), 0.5),
      }
    })
  }
  return palette
}

/** Lingkaran cahaya lembut, digambar sekali lalu dipakai berulang. */
function buildGlow([r, g, b]) {
  const sprite = document.createElement('canvas')
  sprite.width = 128
  sprite.height = 128
  const context = sprite.getContext('2d')
  const gradient = context.createRadialGradient(64, 64, 0, 64, 64, 64)
  gradient.addColorStop(0, `rgba(${r},${g},${b},0.55)`)
  gradient.addColorStop(0.35, `rgba(${r},${g},${b},0.18)`)
  gradient.addColorStop(1, `rgba(${r},${g},${b},0)`)
  context.fillStyle = gradient
  context.fillRect(0, 0, 128, 128)
  return sprite
}

export function createBlockField(canvas, { still = false, onLand } = {}) {
  const context = canvas.getContext('2d')
  const palette = buildPalette()
  const glow = {
    blue: buildGlow([61, 125, 255]),
    lilac: buildGlow([146, 118, 255]),
  }

  let size = 0 // jumlah balok per sisi
  let cells = [] // data setiap balok
  let drops = [] // kunci yang sedang jatuh
  let ripples = [] // gelombang setelah kunci mendarat

  let width = 0
  let height = 0
  let unit = 0 // ukuran satu balok dalam piksel
  let frameId = 0
  let lastTime = 0
  let clock = 0
  let running = false

  const pointer = { x: 0, y: 0, inside: false }
  const camera = { yaw: 0.62, pitch: 0.66, targetYaw: 0.62, targetPitch: 0.66 }

  /* ---------- Menyiapkan balok ---------- */

  function buildCells(letterScale, margin) {
    size = MONOGRAM_SIZE * letterScale + margin * 2
    cells = []
    drops = []
    ripples = []

    for (let y = 0; y < size; y += 1) {
      for (let x = 0; x < size; x += 1) {
        const letterX = Math.floor((x - margin) / letterScale)
        const letterY = Math.floor((y - margin) / letterScale)
        const isLetter = isMonogramCell(letterX, letterY)
        const random = fnv1a(`${x},${y}`)

        cells.push({
          x,
          y,
          isLetter,
          rest: isLetter ? LETTER_HEIGHT : ((random % 7) / 7) * 0.26,
          glow: isLetter ? 0.92 - ((x + y) / (size * 2)) * 0.42 : 0,
          introDelay: ((random >>> 8) % 100) / 100,
          heat: 0, // cahaya sementara dari kunci
          hover: 0, // cahaya sementara dari kursor
          lift: 0, // naik-turun sementara
          velocity: 0,
          tone: 'blue',
        })
      }
    }

    // Pantulan cahaya huruf ke balok di sekitarnya.
    const letters = cells.filter((cell) => cell.isLetter)
    for (const cell of cells) {
      if (cell.isLetter) continue
      let nearest = Infinity
      for (const letter of letters) {
        nearest = Math.min(nearest, (letter.x - cell.x) ** 2 + (letter.y - cell.y) ** 2)
      }
      cell.glow = 0.24 * Math.exp(-(nearest - 1) / 5)
    }
  }

  function resize() {
    const box = canvas.getBoundingClientRect()
    if (!box.width || !box.height) return

    const ratio = Math.min(window.devicePixelRatio || 1, 2)
    width = box.width
    height = box.height
    canvas.width = Math.round(width * ratio)
    canvas.height = Math.round(height * ratio)
    context.setTransform(ratio, 0, 0, ratio, 0, 0)

    const compact = width < 620
    const nextSize = MONOGRAM_SIZE * (compact ? 2 : 3) + (compact ? 3 : 4) * 2
    if (nextSize !== size) buildCells(compact ? 2 : 3, compact ? 3 : 4)

    // Ukuran balok dihitung agar lapangan selalu pas di dalam canvas.
    const spread = size * (Math.cos(camera.yaw) + Math.sin(camera.yaw))
    unit = Math.min(width / spread, height / (spread * Math.sin(camera.pitch) + 5.2))
    if (!running) draw()
  }

  /* ---------- Interaksi ---------- */

  /** Hitung nomor balok dari sebuah teks, lalu jatuhkan kunci ke sana. */
  function drop(text) {
    if (still || !cells.length || drops.length >= 12) return
    drops.push({ index: bucketOf(text, cells.length), text, age: 0 })
  }

  function land({ index, text }) {
    const cell = cells[index]
    if (!cell) return
    const collision = cell.heat > 0.3
    cell.tone = collision ? 'lilac' : 'blue'
    cell.heat = 1
    cell.velocity = -9
    ripples.push({ x: cell.x, y: cell.y, age: 0 })
    if (ripples.length > 6) ripples.shift()
    onLand?.({ text, cell: index, collision })
  }

  function setPointer(clientX, clientY) {
    const box = canvas.getBoundingClientRect()
    pointer.x = clientX - box.left
    pointer.y = clientY - box.top
    pointer.inside =
      pointer.x > 0 && pointer.y > 0 && pointer.x < box.width && pointer.y < box.height

    // Kamera sedikit mengikuti kursor sehingga terasa benar-benar 3D.
    const nx = clamp((clientX / window.innerWidth) * 2 - 1, -1, 1)
    const ny = clamp((clientY / window.innerHeight) * 2 - 1, -1, 1)
    camera.targetYaw = 0.62 + nx * 0.1
    camera.targetPitch = 0.66 - ny * 0.05
  }

  function clearPointer() {
    pointer.inside = false
  }

  /** Mengubah posisi kursor di layar menjadi koordinat balok. */
  function pointerToGrid() {
    const originY = height * 0.5 + 0.4 * unit
    const px = (pointer.x - width / 2) / unit
    const py = (pointer.y - originY) / (unit * Math.sin(camera.pitch))
    const cos = Math.cos(camera.yaw)
    const sin = Math.sin(camera.yaw)
    return {
      x: px * cos + py * sin + size / 2 - 0.5,
      y: -px * sin + py * cos + size / 2 - 0.5,
    }
  }

  /* ---------- Simulasi ---------- */

  function update(delta) {
    clock += delta
    camera.yaw = lerp(camera.yaw, camera.targetYaw + Math.sin(clock * 0.16) * 0.03, 0.04)
    camera.pitch = lerp(camera.pitch, camera.targetPitch, 0.04)

    for (const item of drops) item.age += delta
    drops.filter((item) => item.age >= DROP_TIME).forEach(land)
    drops = drops.filter((item) => item.age < DROP_TIME)

    for (const ripple of ripples) ripple.age += delta
    ripples = ripples.filter((ripple) => ripple.age < 1.6)

    const target = pointer.inside ? pointerToGrid() : null
    const follow = 1 - Math.exp(-delta * 9)

    for (const cell of cells) {
      cell.heat *= Math.exp(-delta / 3.2)
      cell.velocity += (-90 * cell.lift - 9 * cell.velocity) * delta
      cell.lift += cell.velocity * delta

      const distance = target ? (cell.x - target.x) ** 2 + (cell.y - target.y) ** 2 : Infinity
      cell.hover = lerp(cell.hover, Math.exp(-distance / 2.6), follow)
    }
  }

  function cellState(cell) {
    const intro = still ? 1 : clamp((clock - cell.introDelay * 0.75) / 0.65, 0, 1)
    const eased = 1 - (1 - intro) ** 4

    let wave = 0
    let shine = 0
    if (!still) {
      wave = Math.sin(cell.x * 0.55 + clock * 0.7) * 0.07 + Math.cos(cell.y * 0.5 - clock * 0.55) * 0.07
      for (const ripple of ripples) {
        const distance = Math.hypot(cell.x - ripple.x, cell.y - ripple.y)
        const phase = distance - ripple.age * 9
        const strength = Math.exp(-(phase * phase) / 1.4) * Math.exp(-ripple.age * 2.4)
        wave += strength * 0.55
        shine = Math.max(shine, strength * 0.5)
      }
    }

    return {
      height: cell.rest + wave + cell.lift + cell.hover * 0.85 - (1 - eased) * 7,
      light: clamp(Math.max(cell.glow, cell.heat, shine) + cell.hover * 0.42, 0, 1),
      alpha: clamp(intro * 2, 0, 1),
    }
  }

  /* ---------- Menggambar ---------- */

  function draw() {
    if (!unit) return
    context.clearRect(0, 0, width, height)

    const cos = Math.cos(camera.yaw)
    const sin = Math.sin(camera.yaw)
    const tilt = Math.sin(camera.pitch)
    const rise = Math.cos(camera.pitch) * unit

    // Arah sumbu X dan Y lapangan di layar.
    const xAxis = { x: cos * unit, y: sin * tilt * unit }
    const yAxis = { x: -sin * unit, y: cos * tilt * unit }
    const originX = width / 2
    const originY = height * 0.5 + 0.4 * unit
    const half = size / 2
    const span = 1 - GAP * 2

    const project = (x, y, z) => ({
      x: originX + (x - half) * xAxis.x + (y - half) * yAxis.x,
      y: originY + (x - half) * xAxis.y + (y - half) * yAxis.y - z * rise,
    })

    const states = cells.map(cellState)
    const glows = []

    // Dari belakang ke depan, supaya balok depan menutupi balok belakang.
    for (let index = 0; index < cells.length; index += 1) {
      const cell = cells[index]
      const { height: top, light, alpha } = states[index]
      if (alpha === 0) continue

      const tone = cell.heat > 0.12 ? cell.tone : 'blue'
      const colors = palette[tone][Math.round(light * (COLOR_STEPS - 1))]

      const a = project(cell.x + GAP, cell.y + GAP, top)
      const bx = a.x + xAxis.x * span
      const by = a.y + xAxis.y * span
      const cx = bx + yAxis.x * span
      const cy = by + yAxis.y * span
      const dx = a.x + yAxis.x * span
      const dy = a.y + yAxis.y * span

      context.globalAlpha = alpha

      // Sisi depan dan samping hanya digambar bila terlihat.
      const isFront = cell.y === size - 1
      const isSide = cell.x === size - 1
      const frontDrop = isFront ? SLAB_DEPTH : top - states[index + size].height + 0.12
      const sideDrop = isSide ? SLAB_DEPTH : top - states[index + 1].height + 0.12

      if (frontDrop > 0) {
        drawFace(dx, dy, cx, cy, frontDrop * rise, colors.front, colors.frontFade, isFront || cell.isLetter)
      }
      if (sideDrop > 0) {
        drawFace(cx, cy, bx, by, sideDrop * rise, colors.side, colors.sideFade, isSide || cell.isLetter)
      }

      context.fillStyle = colors.top
      context.beginPath()
      context.moveTo(a.x, a.y)
      context.lineTo(bx, by)
      context.lineTo(cx, cy)
      context.lineTo(dx, dy)
      context.closePath()
      context.fill()

      context.strokeStyle = colors.edge
      context.lineWidth = 1
      context.beginPath()
      context.moveTo(dx, dy)
      context.lineTo(cx, cy)
      context.lineTo(bx, by)
      context.stroke()

      const isHot = cell.heat > 0.15 || cell.hover > 0.2
      if (isHot || (cell.isLetter && (cell.x + cell.y) % 3 === 0)) {
        glows.push({
          x: (a.x + cx) / 2,
          y: (a.y + cy) / 2,
          tone,
          size: unit * (isHot ? 7 : 6),
          alpha: alpha * (isHot ? Math.max(cell.heat, cell.hover * 0.6) : light * 0.42),
        })
      }
    }

    context.globalCompositeOperation = 'lighter'
    for (const item of glows) {
      context.globalAlpha = item.alpha
      context.drawImage(
        glow[item.tone],
        item.x - item.size / 2,
        item.y - item.size / 2,
        item.size,
        item.size,
      )
    }

    for (const item of drops) drawDrop(item, project, states)

    context.globalCompositeOperation = 'source-over'
    context.globalAlpha = 1
  }

  function drawFace(x1, y1, x2, y2, depth, color, fade, useGradient) {
    if (useGradient) {
      const start = Math.min(y1, y2)
      const gradient = context.createLinearGradient(0, start, 0, Math.max(y1, y2) + depth)
      gradient.addColorStop(0, color)
      gradient.addColorStop(1, fade)
      context.fillStyle = gradient
    } else {
      context.fillStyle = color
    }
    context.beginPath()
    context.moveTo(x1, y1)
    context.lineTo(x2, y2)
    context.lineTo(x2, y2 + depth)
    context.lineTo(x1, y1 + depth)
    context.closePath()
    context.fill()
  }

  /** Kunci yang jatuh: garis cahaya tipis dengan kepala terang. */
  function drawDrop(item, project, states) {
    const cell = cells[item.index]
    const progress = item.age / DROP_TIME
    const z = states[item.index].height + DROP_HEIGHT * (1 - progress * progress)
    const head = project(cell.x + 0.5, cell.y + 0.5, z)
    const tail = project(cell.x + 0.5, cell.y + 0.5, z + 3.4 * progress + 0.4)

    const gradient = context.createLinearGradient(0, tail.y, 0, head.y)
    gradient.addColorStop(0, 'rgba(61,125,255,0)')
    gradient.addColorStop(1, 'rgba(176,236,255,0.95)')
    context.globalAlpha = clamp(progress * 3, 0, 1)
    context.strokeStyle = gradient
    context.lineWidth = Math.max(2, unit * 0.16)
    context.lineCap = 'round'
    context.beginPath()
    context.moveTo(tail.x, tail.y)
    context.lineTo(head.x, head.y)
    context.stroke()
    context.drawImage(glow.blue, head.x - unit * 1.5, head.y - unit * 1.5, unit * 3, unit * 3)
  }

  /* ---------- Menjalankan / menghentikan ---------- */

  function loop(time) {
    if (!running) return
    const delta = Math.min((time - lastTime) / 1000, 0.05)
    lastTime = time
    update(delta)
    draw()
    frameId = requestAnimationFrame(loop)
  }

  function start() {
    if (still) {
      draw()
      return
    }
    if (running) return
    running = true
    lastTime = performance.now()
    frameId = requestAnimationFrame(loop)
  }

  function stop() {
    running = false
    cancelAnimationFrame(frameId)
  }

  const observer = new ResizeObserver(resize)
  observer.observe(canvas)
  resize()

  return {
    drop,
    start,
    stop,
    setPointer,
    clearPointer,
    destroy() {
      stop()
      observer.disconnect()
    },
  }
}
