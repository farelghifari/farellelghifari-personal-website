'use client'

import React, { useEffect, useRef } from 'react'

interface ParallaxBand {
  at: number
  restTop: number
  speed: number
  driftX: number
  drawStart: number
  drawSpan: number
  initialDraw?: number
}

// Swapped & expanded world-space CAD blueprint planes across [0..maxScroll].
// Each plane drifts slower than foreground content (`speed < 1`) and draws its strokes on scroll.
const BANDS = {
  compass: { at: 0.0, restTop: 96, speed: 0.34, driftX: -0.025, drawStart: -200, drawSpan: 420, initialDraw: 0.45 },
  tanker: { at: 0.16, restTop: 115, speed: 0.46, driftX: 0.03, drawStart: 120, drawSpan: 680, initialDraw: 0.12 },
  oilRig: { at: 0.36, restTop: 120, speed: 0.45, driftX: 0.025, drawStart: 0.18, drawSpan: 0.22 },
  finance: { at: 0.56, restTop: 120, speed: 0.48, driftX: -0.03, drawStart: 0.4, drawSpan: 0.22 },
  programming: { at: 0.76, restTop: 125, speed: 0.45, driftX: 0.025, drawStart: 0.61, drawSpan: 0.2 },
  wavesEnd: { at: 0.96, restTop: 220, speed: 0.42, driftX: -0.04, drawStart: 0.78, drawSpan: 0.2 },
} as const satisfies Record<string, ParallaxBand>

const FINANCE_BARS = [
  { x: 48, h: 44 },
  { x: 96, h: 72 },
  { x: 144, h: 58 },
  { x: 192, h: 98 },
  { x: 240, h: 118 },
  { x: 288, h: 144 },
  { x: 336, h: 128 },
]

const FINANCE_POINTS: Array<[number, number]> = [
  [62, 126],
  [110, 98],
  [158, 112],
  [206, 74],
  [254, 56],
  [302, 32],
  [350, 46],
]

// Single continuous drafting spine weaving smoothly through all 6 planes on the full document canvas
const SPINE_PATH =
  'M 28 32 C 28 118, 72 128, 72 205 C 72 288, 25 310, 25 395 C 25 488, 72 510, 72 595 C 72 685, 27 710, 27 790 C 27 875, 52 900, 52 980'

const clamp01 = (v: number) => Math.max(0, Math.min(1, v))

interface DrawableEntry {
  el: SVGGeometryElement
  len: number
  lastLocal: number
}

function collectDrawables(root: HTMLElement | null): DrawableEntry[] {
  if (!root) return []
  const els = root.querySelectorAll<SVGGeometryElement>('[data-draw]')
  const list: DrawableEntry[] = []
  els.forEach((el) => {
    try {
      const len = el.getTotalLength()
      if (Number.isFinite(len) && len > 0) {
        el.style.strokeDasharray = `${len}`
        list.push({ el, len, lastLocal: -1 })
      }
    } catch {
      // ignore unsupported geometry
    }
  })
  return list
}

function setGroupProgress(entries: DrawableEntry[], progress: number) {
  const n = entries.length
  if (n === 0) return
  for (let i = 0; i < n; i++) {
    const start = (i / Math.max(n, 1)) * 0.48
    const local = clamp01((progress - start) / 0.52)
    // Skip redundant SVG style writes when value barely changed
    if (Math.abs(local - entries[i].lastLocal) < 0.004) continue
    entries[i].lastLocal = local
    entries[i].el.style.strokeDashoffset = `${entries[i].len * (1 - local)}`
    entries[i].el.style.opacity = `${0.12 + local * 0.88}`
  }
}

export function AmbientScrollBackdrop() {
  const gridRef = useRef<HTMLDivElement>(null)
  const majorGridRef = useRef<HTMLDivElement>(null)
  const glowARef = useRef<HTMLDivElement>(null)
  const glowBRef = useRef<HTMLDivElement>(null)

  const rulerLeftRef = useRef<HTMLDivElement>(null)
  const rulerRightRef = useRef<HTMLDivElement>(null)
  const spinCrossLeftRef = useRef<HTMLSpanElement[]>([])
  const spinCrossRightRef = useRef<HTMLSpanElement[]>([])

  // Continuous world-space drafting connector line connecting every ornament down to the charts
  const spineWrapRef = useRef<HTMLDivElement>(null)
  const spinePathRef = useRef<SVGPathElement>(null)
  const spineDotRef = useRef<HTMLDivElement>(null)

  const compassRef = useRef<HTMLDivElement>(null)
  const compassWheelRef = useRef<SVGSVGElement>(null)
  const tankerRef = useRef<HTMLDivElement>(null)
  const tankerLabelRef = useRef<HTMLSpanElement>(null)
  const oilRigRef = useRef<HTMLDivElement>(null)
  const financeRef = useRef<HTMLDivElement>(null)
  const barRefs = useRef<Array<SVGRectElement | null>>([])
  const trendRef = useRef<SVGPolylineElement>(null)
  const dotRefs = useRef<Array<SVGCircleElement | null>>([])
  const programmingRef = useRef<HTMLDivElement>(null)
  const wavesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const compassDraw = collectDrawables(compassRef.current)
    const tankerDraw = collectDrawables(tankerRef.current)
    const oilDraw = collectDrawables(oilRigRef.current)
    const financeDraw = collectDrawables(financeRef.current)
    const codeDraw = collectDrawables(programmingRef.current)
    const waveDraw = collectDrawables(wavesEndRef.current)

    const spineLen = spinePathRef.current?.getTotalLength() || 1400
    if (spinePathRef.current) {
      spinePathRef.current.style.strokeDasharray = `${spineLen}`
    }
    // Pre-sample drafting spine coordinates once (eliminates getPointAtLength on every frame!)
    const SPINE_SAMPLES = 128
    const spineLut: Array<[number, number]> = []
    if (spinePathRef.current) {
      for (let i = 0; i <= SPINE_SAMPLES; i++) {
        const pt = spinePathRef.current.getPointAtLength((i / SPINE_SAMPLES) * spineLen)
        spineLut.push([pt.x, pt.y])
      }
    }
    const trendLen = trendRef.current?.getTotalLength() || 460
    if (trendRef.current) {
      trendRef.current.style.strokeDasharray = `${trendLen}`
    }

    if (prefersReduced) {
      [compassDraw, tankerDraw, oilDraw, financeDraw, codeDraw, waveDraw].forEach((g) =>
        setGroupProgress(g, 1)
      )
      if (spinePathRef.current) spinePathRef.current.style.strokeDashoffset = '0'
      if (trendRef.current) trendRef.current.style.strokeDashoffset = '0'
      return
    }

    // Cached layout metrics (ONLY read on mount/resize — zero layout thrashing while scrolling!)
    let docH = Math.max(document.documentElement.scrollHeight, window.innerHeight)
    let winW = window.innerWidth
    let winH = window.innerHeight
    let maxScroll = Math.max(docH - winH, 1)
    let lastTankerPct = -1
    let lastSpineP = -1
    let lastTrendP = -1

    const updateMetrics = () => {
      winW = window.innerWidth
      winH = window.innerHeight
      docH = Math.max(document.documentElement.scrollHeight, winH)
      maxScroll = Math.max(docH - winH, 1)
      if (spineWrapRef.current) {
        spineWrapRef.current.style.height = `${docH}px`
      }
      scheduleFrame()
    }

    // Smooth inertia lerp state (`smoothY` gently chases `targetY` at 60/120fps, stops when settled!)
    let targetY = window.scrollY
    let smoothY = window.scrollY
    let rafId: number | null = null

    const renderAt = (y: number) => {
      const p = clamp01(y / maxScroll)
      const effectiveSpan = Math.max(maxScroll, 3800)

      // 1. Dual-depth background blueprint grids
      if (gridRef.current) {
        gridRef.current.style.transform = `translate3d(0, ${-((y * 0.24) % 64)}px, 0)`
      }
      if (majorGridRef.current) {
        majorGridRef.current.style.transform = `translate3d(0, ${-((y * 0.11) % 256)}px, 0)`
      }

      // 2. Soft horizon glows
      if (glowARef.current) {
        glowARef.current.style.transform = `translate3d(${Math.sin(p * Math.PI * 2) * 18}vw, ${p * 36}vh, 0)`
      }
      if (glowBRef.current) {
        glowBRef.current.style.transform = `translate3d(${Math.cos(p * Math.PI * 1.5) * -16}vw, ${-p * 30}vh, 0)`
      }

      // 3. Margin drafting rulers + rotating + crosshairs
      if (rulerLeftRef.current) {
        rulerLeftRef.current.style.transform = `translate3d(0, ${-((y * 0.14) % 240)}px, 0)`
      }
      if (rulerRightRef.current) {
        rulerRightRef.current.style.transform = `translate3d(0, ${(y * 0.12) % 240 - 180}px, 0)`
      }
      const crossDeg = y * 0.14
      for (let i = 0; i < spinCrossLeftRef.current.length; i++) {
        const el = spinCrossLeftRef.current[i]
        if (el) el.style.transform = `rotate(${crossDeg}deg)`
      }
      for (let i = 0; i < spinCrossRightRef.current.length; i++) {
        const el = spinCrossRightRef.current[i]
        if (el) el.style.transform = `rotate(${-crossDeg}deg)`
      }

      // 4. Full-page connected CAD drafting line (pure GPU translate3d via pre-sampled LUT!)
      if (spineWrapRef.current) {
        spineWrapRef.current.style.transform = `translate3d(0, ${-y}px, 0)`
      }
      const spineP = clamp01(0.06 + p * 0.94)
      if (Math.abs(spineP - lastSpineP) >= 0.001) {
        lastSpineP = spineP
        if (spinePathRef.current) {
          spinePathRef.current.style.strokeDashoffset = `${spineLen * (1 - spineP)}`
        }
        if (spineDotRef.current && spineLut.length > 0) {
          const fIdx = spineP * SPINE_SAMPLES
          const i0 = Math.min(Math.floor(fIdx), SPINE_SAMPLES)
          const i1 = Math.min(i0 + 1, SPINE_SAMPLES)
          const frac = fIdx - i0
          const xNorm = spineLut[i0][0] + (spineLut[i1][0] - spineLut[i0][0]) * frac
          const yNorm = spineLut[i0][1] + (spineLut[i1][1] - spineLut[i0][1]) * frac
          const px = (xNorm / 100) * winW
          const py = (yNorm / 1000) * docH
          spineDotRef.current.style.transform = `translate3d(${px}px, ${py}px, 0) translate(-50%, -50%)`
        }
      }

      // 5. World-space depth parallax planes (centered horizontally on every screen size!)
      const isMobile = winW < 640
      const maxDrift = isMobile ? 8 : 20
      const driftScale = isMobile ? 0.25 : 1

      const placePlane = (el: HTMLDivElement | null, cfg: ParallaxBand) => {
        if (!el) return 0
        const targetScrollY = cfg.at * effectiveSpan
        const screenY = cfg.restTop + (targetScrollY - y) * cfg.speed
        const tx =
          Math.sin(y * 0.0012 + cfg.restTop) * maxDrift +
          (y - targetScrollY) * cfg.driftX * driftScale
        el.style.transform = `translate3d(calc(-50% + ${tx}px), ${screenY}px, 0)`
        return targetScrollY
      }

      placePlane(compassRef.current, BANDS.compass)
      const tankerTarget = placePlane(tankerRef.current, BANDS.tanker)
      const oilTarget = placePlane(oilRigRef.current, BANDS.oilRig)
      const financeTarget = placePlane(financeRef.current, BANDS.finance)
      const codeTarget = placePlane(programmingRef.current, BANDS.programming)
      const waveTarget = placePlane(wavesEndRef.current, BANDS.wavesEnd)

      // 6. Scroll-drawn CAD stroke progression (dirty-checked for butter-smooth frames)
      const compassP = clamp01(0.45 + (y / 380) * 0.55)
      setGroupProgress(compassDraw, compassP)
      if (compassWheelRef.current) {
        compassWheelRef.current.style.transform = `rotate(${y * 0.12}deg)`
      }

      const tankerP = clamp01(0.18 + ((y - (tankerTarget - 920)) / 920) * 0.82)
      setGroupProgress(tankerDraw, tankerP)
      const pct = Math.round(tankerP * 100)
      if (tankerLabelRef.current && pct !== lastTankerPct) {
        lastTankerPct = pct
        tankerLabelRef.current.textContent = `DRAFTING ${pct}%`
      }

      const oilP = clamp01((y - (oilTarget - 1050)) / 950)
      setGroupProgress(oilDraw, oilP)

      const financeP = clamp01((y - (financeTarget - 1100)) / 980)
      setGroupProgress(financeDraw, financeP)
      for (let i = 0; i < barRefs.current.length; i++) {
        const rect = barRefs.current[i]
        if (!rect) continue
        const local = clamp01((financeP - i * 0.075) / 0.45)
        rect.style.transform = `scaleY(${0.15 + local * 0.85})`
        rect.style.opacity = `${0.3 + local * 0.7}`
      }
      const lineP = clamp01((financeP - 0.14) / 0.76)
      if (trendRef.current && Math.abs(lineP - lastTrendP) >= 0.003) {
        lastTrendP = lineP
        trendRef.current.style.strokeDashoffset = `${trendLen * (1 - lineP)}`
      }
      for (let i = 0; i < dotRefs.current.length; i++) {
        const dot = dotRefs.current[i]
        if (!dot) continue
        const dotP = clamp01((financeP - 0.16 - i * 0.09) / 0.25)
        dot.style.opacity = `${dotP}`
        dot.style.transform = `scale(${0.4 + dotP * 0.6})`
      }

      const codeP = clamp01((y - (codeTarget - 1050)) / 920)
      setGroupProgress(codeDraw, codeP)

      const waveP = clamp01((y - (waveTarget - 1100)) / 920)
      setGroupProgress(waveDraw, waveP)
    }

    const tick = () => {
      const diff = targetY - smoothY
      // Soft exponential damping for silky motion even with notched mouse wheels
      if (Math.abs(diff) < 0.2) {
        smoothY = targetY
        renderAt(smoothY)
        rafId = null
        return
      }
      smoothY += diff * 0.12
      renderAt(smoothY)
      rafId = requestAnimationFrame(tick)
    }

    const scheduleFrame = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(tick)
      }
    }

    const onScroll = () => {
      targetY = window.scrollY
      scheduleFrame()
    }

    const ro = new ResizeObserver(updateMetrics)
    ro.observe(document.documentElement)

    updateMetrics()
    renderAt(smoothY)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', updateMetrics, { passive: true })
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId)
      ro.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', updateMetrics)
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Dual-depth parallax blueprint grids */}
      <div
        ref={gridRef}
        className="backdrop-grid absolute -inset-y-16 inset-x-0 will-change-transform"
      />
      <div
        ref={majorGridRef}
        className="backdrop-grid-major absolute -inset-y-64 inset-x-0 will-change-transform"
      />

      {/* Soft horizon glows (pure radial gradients) */}
      <div
        ref={glowARef}
        className="backdrop-glow-a absolute -top-[16vh] -left-[12vw] h-[72vmax] w-[72vmax] rounded-full will-change-transform"
      />
      <div
        ref={glowBRef}
        className="backdrop-glow-b absolute -bottom-[20vh] -right-[12vw] h-[66vmax] w-[66vmax] rounded-full will-change-transform"
      />

      {/* CONTINUOUS FULL-PAGE ENGINEER'S DRAFTING CONNECTOR LINE */}
      <div
        ref={spineWrapRef}
        className="hidden sm:block absolute inset-x-0 top-0 w-full will-change-transform"
      >
        <svg
          viewBox="0 0 100 1000"
          preserveAspectRatio="none"
          fill="none"
          className="h-full w-full text-[#2236F0] dark:text-[#C9CEFF]"
        >
          {/* Faint dashed blueprint guide path */}
          <path
            d={SPINE_PATH}
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="6 8"
            vectorEffect="non-scaling-stroke"
            opacity="0.14"
          />
          {/* Live growing ink path synced to scroll */}
          <path
            ref={spinePathRef}
            d={SPINE_PATH}
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            opacity="0.34"
          />
        </svg>
        {/* Crisp non-stretched drafting pen-nib dot riding the growing line tip via pure GPU transform */}
        <div
          ref={spineDotRef}
          className="absolute left-0 top-0 h-2.5 w-2.5 rounded-full bg-[#2236F0] dark:bg-[#C9CEFF] ring-4 ring-[#2236F0]/20 dark:ring-[#C9CEFF]/20 will-change-transform"
        />
      </div>

      {/* Left Margin Drafting Ruler & Rotating Crosshairs */}
      <div
        ref={rulerLeftRef}
        className="hidden lg:flex flex-col absolute left-4 top-0 font-mono text-[9.5px] text-[#2236F0]/28 dark:text-[#C9CEFF]/24 will-change-transform"
      >
        {['00', '20', '40', '60', '80', '100', '120'].map((mark, idx) => (
          <div key={`rl-${mark}`} className="flex flex-col h-[240px] justify-between py-2">
            <span className="flex items-center gap-1.5">
              <span className="inline-block w-3 h-px bg-current" />
              <span>{mark}</span>
            </span>
            <span className="inline-block w-1.5 h-px bg-current opacity-65" />
            <span
              ref={(el) => {
                if (el) spinCrossLeftRef.current[idx] = el
              }}
              className="inline-flex h-3.5 w-3.5 items-center justify-center text-[14px] leading-none will-change-transform"
            >
              +
            </span>
            <span className="inline-block w-1.5 h-px bg-current opacity-65" />
          </div>
        ))}
      </div>

      {/* Right Margin Coordinate Ruler & Counter-Rotating Crosshairs */}
      <div
        ref={rulerRightRef}
        className="hidden lg:flex flex-col items-end absolute right-4 top-0 font-mono text-[9.5px] text-[#247A68]/28 dark:text-[#4CC9AA]/24 will-change-transform"
      >
        {['06°S', '12°S', '18°S', '24°S', '30°S', '36°S', '42°S'].map((mark, idx) => (
          <div key={`rr-${mark}`} className="flex flex-col items-end h-[240px] justify-between py-2">
            <span className="flex items-center gap-1.5">
              <span>{mark}</span>
              <span className="inline-block w-3 h-px bg-current" />
            </span>
            <span className="inline-block w-1.5 h-px bg-current opacity-65" />
            <span
              ref={(el) => {
                if (el) spinCrossRightRef.current[idx] = el
              }}
              className="inline-flex h-3.5 w-3.5 items-center justify-center text-[14px] leading-none will-change-transform"
            >
              +
            </span>
            <span className="inline-block w-1.5 h-px bg-current opacity-65" />
          </div>
        ))}
      </div>

      {/* PLANE 1 (TOP) — Refined Compact Maritime Compass Rose */}
      <div
        ref={compassRef}
        className="absolute left-1/2 sm:left-[28%] lg:left-[22%] top-0 w-[230px] sm:w-[320px] lg:w-[400px] text-[#2236F0]/22 dark:text-[#C9CEFF]/21 will-change-transform"
      >
        <div className="mb-1 flex items-center justify-center font-mono text-[9.5px] sm:text-[10.5px] tracking-[0.16em] opacity-80">
          <span>COMPASS · 360°</span>
        </div>
        <svg
          ref={compassWheelRef}
          viewBox="0 0 420 420"
          fill="none"
          className="w-full h-auto will-change-transform"
        >
          <circle data-draw cx="210" cy="210" r="190" stroke="currentColor" strokeWidth="1.5" />
          <circle data-draw cx="210" cy="210" r="170" stroke="currentColor" strokeWidth="1" opacity="0.7" />
          <circle data-draw cx="210" cy="210" r="122" stroke="currentColor" strokeWidth="0.9" opacity="0.75" />
          <circle data-draw cx="210" cy="210" r="68" stroke="currentColor" strokeWidth="0.75" opacity="0.6" />
          <circle data-draw cx="210" cy="210" r="14" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="210" cy="210" r="3.5" fill="currentColor" />
          {Array.from({ length: 24 }, (_, i) => i * 15).map((deg) => (
            <line
              key={deg}
              data-draw
              x1="210"
              y1="20"
              x2="210"
              y2={deg % 90 === 0 ? '44' : deg % 30 === 0 ? '34' : '27'}
              stroke="currentColor"
              strokeWidth={deg % 90 === 0 ? '2' : '1'}
              transform={`rotate(${deg} 210 210)`}
            />
          ))}
          <polygon data-draw points="210,58 224,210 210,188 196,210" stroke="currentColor" strokeWidth="1.4" fill="currentColor" fillOpacity="0.22" />
          <polygon data-draw points="210,362 224,210 210,232 196,210" stroke="currentColor" strokeWidth="1.2" fill="none" />
          <polygon data-draw points="58,210 210,196 188,210 210,224" stroke="currentColor" strokeWidth="1.1" fill="none" />
          <polygon data-draw points="362,210 210,196 232,210 210,224" stroke="currentColor" strokeWidth="1.1" fill="none" />
          <text x="203" y="51" fill="currentColor" fontSize="15" fontFamily="monospace" fontWeight="600">N</text>
          <text x="204" y="381" fill="currentColor" fontSize="13" fontFamily="monospace">S</text>
          <text x="372" y="215" fill="currentColor" fontSize="13" fontFamily="monospace">E</text>
          <text x="34" y="215" fill="currentColor" fontSize="13" fontFamily="monospace">W</text>
        </svg>
      </div>

      {/* PLANE 2 — EXTRA-LARGE VLCC OIL TANKER SHIP (Side Profile + Front Body Plan!) */}
      <div
        ref={tankerRef}
        className="absolute left-1/2 top-0 w-[94vw] sm:w-[88vw] lg:w-[1180px] max-w-[96vw] text-[#2236F0]/22 dark:text-[#C9CEFF]/21 will-change-transform"
      >
        <div className="mb-1.5 flex items-center justify-between font-mono text-[9.5px] sm:text-[10.5px] tracking-[0.14em] opacity-85">
          <span>VLCC TANKER · PROFILE &amp; BODY PLAN</span>
          <span ref={tankerLabelRef}>DRAFTING 18%</span>
        </div>
        <svg viewBox="0 0 820 220" fill="none" className="w-full h-auto">
          {/* Baseline & waterline across profile */}
          <line data-draw x1="12" y1="148" x2="590" y2="148" stroke="currentColor" strokeWidth="1" opacity="0.55" />
          <line data-draw x1="12" y1="186" x2="590" y2="186" stroke="currentColor" strokeWidth="1.1" opacity="0.65" />

          {/* Cargo Tanker Side Profile (Left 2/3) */}
          {/* Hull outer shell + bulbous bow */}
          <path
            data-draw
            d="M36 122 L38 164 C38 176, 52 184, 70 184 L506 184 C534 184, 548 170, 548 158 C548 150, 540 144, 530 142 L538 122 L568 106 L574 96 L512 108 L148 108 L138 122 Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Main flat cargo deck & forecastle */}
          <line data-draw x1="148" y1="108" x2="512" y2="108" stroke="currentColor" strokeWidth="1.4" />
          <line data-draw x1="38" y1="138" x2="544" y2="138" stroke="currentColor" strokeWidth="0.9" opacity="0.7" />
          {/* Cargo tank vertical bulkheads */}
          {[190, 244, 298, 352, 406, 460].map((x) => (
            <line key={x} data-draw x1={x} y1="108" x2={x} y2="184" stroke="currentColor" strokeWidth="0.9" opacity="0.6" />
          ))}
          {/* Deck cargo manifold piping & catwalk */}
          <line data-draw x1="158" y1="100" x2="498" y2="100" stroke="currentColor" strokeWidth="1.2" />
          <rect data-draw x="316" y="88" width="44" height="12" rx="1" stroke="currentColor" strokeWidth="1.2" />
          <line data-draw x1="328" y1="88" x2="328" y2="108" stroke="currentColor" strokeWidth="1" />
          <line data-draw x1="348" y1="88" x2="348" y2="108" stroke="currentColor" strokeWidth="1" />
          {/* Fore mast */}
          <line data-draw x1="528" y1="105" x2="528" y2="68" stroke="currentColor" strokeWidth="1.2" />
          <line data-draw x1="520" y1="78" x2="536" y2="78" stroke="currentColor" strokeWidth="0.9" />
          {/* Tall Aft Bridge Superstructure */}
          <path
            data-draw
            d="M52 122 L52 72 L134 72 L134 122 M64 72 L64 48 L120 48 L120 72 M78 48 L78 30 L108 30 L108 48"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Bridge windows row */}
          <line data-draw x1="82" y1="38" x2="106" y2="38" stroke="currentColor" strokeWidth="1.5" />
          <line data-draw x1="68" y1="58" x2="116" y2="58" stroke="currentColor" strokeWidth="1.2" />
          {/* Radar mast & Funnel */}
          <path data-draw d="M92 30 V12 M84 18 H100" stroke="currentColor" strokeWidth="1.2" />
          <path data-draw d="M56 72 L60 40 L74 40 L74 72" stroke="currentColor" strokeWidth="1.4" />
          {/* Stern rudder & propeller */}
          <rect data-draw x="42" y="168" width="10" height="16" stroke="currentColor" strokeWidth="1.2" />
          <circle data-draw cx="60" cy="176" r="5" stroke="currentColor" strokeWidth="1.2" />
          <text x="16" y="143" fill="currentColor" fontSize="9.5" fontFamily="monospace">WL</text>
          <text x="16" y="200" fill="currentColor" fontSize="9.5" fontFamily="monospace">BL</text>
          <text x="275" y="204" fill="currentColor" fontSize="9" fontFamily="monospace" letterSpacing="1.4">PROFILE VIEW</text>

          {/* Divider line between Profile & Front View */}
          <line data-draw x1="610" y1="18" x2="610" y2="206" stroke="currentColor" strokeWidth="0.9" opacity="0.45" />

          {/* FRONT VIEW / BODY PLAN (TAMPAK DEPAN) — Right 1/3 */}
          {/* Vertical Centerline CL */}
          <line data-draw x1="716" y1="12" x2="716" y2="196" stroke="currentColor" strokeWidth="0.9" opacity="0.55" />
          <line data-draw x1="628" y1="148" x2="804" y2="148" stroke="currentColor" strokeWidth="0.9" opacity="0.55" />
          {/* Symmetrical tanker hull bow cross-section */}
          <path
            data-draw
            d="M642 108 C646 146, 654 182, 692 184 L740 184 C778 182, 786 146, 790 108 Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* Inner midship rib frames */}
          <path
            data-draw
            d="M656 108 C660 144, 668 172, 698 174 L734 174 C764 172, 772 144, 776 108"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.65"
          />
          <path
            data-draw
            d="M674 108 C678 138, 684 162, 704 164 L728 164 C748 162, 754 138, 758 108"
            stroke="currentColor"
            strokeWidth="0.85"
            opacity="0.5"
          />
          {/* Deck camber & cargo pipe rails */}
          <path data-draw d="M642 108 Q716 100 790 108" stroke="currentColor" strokeWidth="1.4" />
          <circle data-draw cx="716" cy="176" r="8" stroke="currentColor" strokeWidth="1.1" />
          {/* Bridge cabin & wide bridge wings */}
          <path
            data-draw
            d="M672 106 L672 68 L760 68 L760 106 M652 46 L780 46 L776 58 L656 58 Z M686 68 L686 58 M746 68 L746 58 M696 46 L696 28 L736 28 L736 46"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <line data-draw x1="700" y1="36" x2="732" y2="36" stroke="currentColor" strokeWidth="1.4" />
          {/* Mast & radar scanner */}
          <path data-draw d="M716 28 V10 M704 16 H728" stroke="currentColor" strokeWidth="1.2" />
          <text x="708" y="210" fill="currentColor" fontSize="9" fontFamily="monospace">CL</text>
          <text x="664" y="204" fill="currentColor" fontSize="9" fontFamily="monospace" letterSpacing="1.2">FRONT VIEW</text>
        </svg>
      </div>

      {/* PLANE 3 — EXTRA-LARGE Oil & Gas Offshore Platform + Shuttle Tanker + MONOCHROME Flickering Flame */}
      <div
        ref={oilRigRef}
        className="absolute left-1/2 top-0 w-[94vw] sm:w-[86vw] lg:w-[1120px] max-w-[96vw] text-[#2236F0]/22 dark:text-[#C9CEFF]/21 will-change-transform"
      >
        <div className="mb-1.5 flex items-center justify-between font-mono text-[9.5px] sm:text-[10.5px] tracking-[0.14em] opacity-85">
          <span>ENERGY · OFFSHORE &amp; SHUTTLE TANKER</span>
          <span>OIL &amp; GAS</span>
        </div>
        <svg viewBox="0 0 640 230" fill="none" className="w-full h-auto overflow-visible">
          {/* Offshore Jacket Platform (Left half) */}
          <path data-draw d="M98 114 L112 30 L126 30 L140 114" stroke="currentColor" strokeWidth="1.8" />
          <line data-draw x1="103" y1="88" x2="135" y2="88" stroke="currentColor" strokeWidth="1" />
          <line data-draw x1="107" y1="60" x2="131" y2="60" stroke="currentColor" strokeWidth="1" />
          <line data-draw x1="98" y1="114" x2="135" y2="88" stroke="currentColor" strokeWidth="0.9" />
          <line data-draw x1="140" y1="114" x2="103" y2="88" stroke="currentColor" strokeWidth="0.9" />

          {/* Flare Boom + MONOCHROME FLICKERING FLAME (zero color!) */}
          <line data-draw x1="204" y1="114" x2="262" y2="54" stroke="currentColor" strokeWidth="1.6" />
          <g className="text-current">
            <circle
              cx="266"
              cy="36"
              r="16"
              stroke="currentColor"
              strokeWidth="1"
              fill="currentColor"
              fillOpacity="0.08"
              className="animate-flare-halo"
            />
            <path
              d="M266 51 C254 43, 255 26, 266 11 C277 26, 278 43, 266 51 Z"
              stroke="currentColor"
              strokeWidth="1.4"
              fill="currentColor"
              fillOpacity="0.28"
              className="animate-flare-outer"
            />
            <path
              d="M266 49 C260 43, 261 32, 266 24 C271 32, 272 43, 266 49 Z"
              fill="currentColor"
              fillOpacity="0.52"
              className="animate-flare-inner"
            />
          </g>

          {/* Platform deck & modules */}
          <rect data-draw x="48" y="114" width="176" height="20" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
          <rect data-draw x="158" y="86" width="50" height="28" rx="2" stroke="currentColor" strokeWidth="1.3" />
          <rect data-draw x="60" y="92" width="28" height="22" rx="2" stroke="currentColor" strokeWidth="1.2" />
          {/* Jacket legs & bracing */}
          <line data-draw x1="72" y1="134" x2="58" y2="206" stroke="currentColor" strokeWidth="1.7" />
          <line data-draw x1="202" y1="134" x2="216" y2="206" stroke="currentColor" strokeWidth="1.7" />
          <line data-draw x1="66" y1="170" x2="208" y2="170" stroke="currentColor" strokeWidth="1" />
          <line data-draw x1="72" y1="134" x2="208" y2="170" stroke="currentColor" strokeWidth="0.9" />
          <line data-draw x1="202" y1="134" x2="66" y2="170" stroke="currentColor" strokeWidth="0.9" />

          {/* Sea surface wave */}
          <path
            data-draw
            d="M12 168 Q 42 158, 72 168 T 132 168 T 192 168 T 252 168 T 312 168 T 372 168 T 432 168 T 492 168 T 552 168 T 612 168"
            stroke="currentColor"
            strokeWidth="1.1"
          />

          {/* Subsea Export Pipeline & Flexible Riser connecting Rig -> Shuttle Tanker */}
          <path
            data-draw
            d="M142 134 V202 Q142 214 156 214 H308 Q328 214 334 196 L354 152"
            stroke="currentColor"
            strokeWidth="1.6"
          />

          {/* Moored Shuttle Tanker Loading Crude (Right half) */}
          <path
            data-draw
            d="M348 140 L356 172 C360 182, 376 186, 396 186 L576 186 C596 186, 608 178, 610 166 L614 134 L548 134 L544 140 Z"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          {/* Tanker bulkheads & deck manifold */}
          <line data-draw x1="364" y1="156" x2="606" y2="156" stroke="currentColor" strokeWidth="0.9" opacity="0.6" />
          {[418, 464, 510].map((x) => (
            <line key={x} data-draw x1={x} y1="140" x2={x} y2="186" stroke="currentColor" strokeWidth="0.85" opacity="0.55" />
          ))}
          <rect data-draw x="448" y="128" width="28" height="12" rx="1" stroke="currentColor" strokeWidth="1.1" />
          {/* Aft bridge & funnel */}
          <path
            data-draw
            d="M556 134 L556 102 L598 102 L598 134 M564 102 L564 84 L590 84 L590 102 M576 84 V68"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <text x="86" y="224" fill="currentColor" fontSize="9" fontFamily="monospace">PLATFORM</text>
          <text x="442" y="206" fill="currentColor" fontSize="9" fontFamily="monospace">SHUTTLE TANKER</text>
        </svg>
      </div>

      {/* PLANE 4 — Finance / Banking, Operations & BULLION Gold Ingots Chart */}
      <div
        ref={financeRef}
        className="absolute left-1/2 top-0 w-[94vw] sm:w-[84vw] lg:w-[960px] max-w-[96vw] text-[#247A68]/26 dark:text-[#4CC9AA]/24 will-change-transform"
      >
        <div className="mb-1.5 flex items-center justify-between font-mono text-[9px] sm:text-[10.5px] tracking-[0.14em] opacity-85">
          <span>FINANCE · BANKING, OPS &amp; BULLION</span>
          <span>KPI · 999.9 FINE GOLD</span>
        </div>
        <svg viewBox="0 0 640 220" fill="none" className="w-full h-auto">
          {/* KPI Bar & Trendline Chart (Left 2/3) */}
          <line data-draw x1="30" y1="20" x2="30" y2="188" stroke="currentColor" strokeWidth="1.4" />
          <line data-draw x1="30" y1="188" x2="402" y2="188" stroke="currentColor" strokeWidth="1.4" />
          {[58, 102, 146].map((yLine) => (
            <line key={yLine} data-draw x1="30" y1={yLine} x2="402" y2={yLine} stroke="currentColor" strokeWidth="0.8" opacity="0.55" />
          ))}
          {FINANCE_BARS.map((b, i) => (
            <rect
              key={b.x}
              ref={(el) => {
                barRefs.current[i] = el
              }}
              x={b.x}
              y={188 - b.h}
              width="28"
              height={b.h}
              rx="3"
              stroke="currentColor"
              strokeWidth="1.2"
              fill="currentColor"
              fillOpacity="0.22"
              style={{ transformOrigin: `${b.x + 14}px 188px` }}
            />
          ))}
          <polyline
            ref={trendRef}
            points={FINANCE_POINTS.map(([x, y]) => `${x},${y}`).join(' ')}
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {FINANCE_POINTS.map(([cx, cy], i) => (
            <circle
              key={cx}
              ref={(el) => {
                dotRefs.current[i] = el
              }}
              cx={cx}
              cy={cy}
              r="4.5"
              fill="currentColor"
              style={{ transformOrigin: `${cx}px ${cy}px` }}
            />
          ))}
          <text x="52" y="206" fill="currentColor" fontSize="10" fontFamily="monospace">Q1</text>
          <text x="196" y="206" fill="currentColor" fontSize="10" fontFamily="monospace">Q2</text>
          <text x="292" y="206" fill="currentColor" fontSize="10" fontFamily="monospace">Q3</text>
          <text x="340" y="206" fill="currentColor" fontSize="10" fontFamily="monospace">Q4</text>

          {/* Subtle Divider */}
          <line data-draw x1="422" y1="24" x2="422" y2="196" stroke="currentColor" strokeWidth="0.9" opacity="0.45" />

          {/* Stacked Isometric GOLD BULLION BARS (Right 1/3 — Bank Mandiri Bullion motif) */}
          <g>
            {/* Bottom Left Bar */}
            <path data-draw d="M442 182 L456 154 L518 154 L530 182 Z" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.14" strokeLinejoin="round" />
            <path data-draw d="M456 154 L468 142 L512 142 L518 154" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
            {/* Bottom Right Bar */}
            <path data-draw d="M538 182 L552 154 L614 154 L626 182 Z" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.14" strokeLinejoin="round" />
            <path data-draw d="M552 154 L564 142 L608 142 L614 154" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
            {/* Top Stacked Center Bar */}
            <path data-draw d="M490 144 L504 114 L566 114 L578 144 Z" stroke="currentColor" strokeWidth="1.7" fill="currentColor" fillOpacity="0.2" strokeLinejoin="round" />
            <path data-draw d="M504 114 L516 102 L560 102 L566 114" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
            {/* Stamped Purity Text */}
            <text x="515" y="133" fill="currentColor" fontSize="9" fontFamily="monospace" fontWeight="600">999.9</text>
            <text x="466" y="172" fill="currentColor" fontSize="8" fontFamily="monospace">AU</text>
            <text x="562" y="172" fill="currentColor" fontSize="8" fontFamily="monospace">AU</text>
            {/* Circular Vault / Bullion Seal Above */}
            <circle data-draw cx="534" cy="58" r="26" stroke="currentColor" strokeWidth="1.3" />
            <circle data-draw cx="534" cy="58" r="19" stroke="currentColor" strokeWidth="0.9" opacity="0.7" />
            <text x="520" y="61" fill="currentColor" fontSize="9.5" fontFamily="monospace" fontWeight="600">BULLION</text>
            <text x="498" y="206" fill="currentColor" fontSize="9" fontFamily="monospace" letterSpacing="1.2">GOLD RESERVE</text>
          </g>
        </svg>
      </div>

      {/* PLANE 5 — Programming / Software Systems Graph WITH LIVE ANIMATED FILE/DATA PACKETS! */}
      <div
        ref={programmingRef}
        className="absolute left-1/2 top-0 w-[94vw] sm:w-[76vw] lg:w-[860px] max-w-[96vw] text-[#6B4E9B]/26 dark:text-[#C5A8F5]/22 will-change-transform"
      >
        <div className="mb-1.5 flex items-center justify-between font-mono text-[9px] sm:text-[10.5px] tracking-[0.14em] opacity-85">
          <span>ENGINEERING · SOFTWARE</span>
          <span>&lt;SYSTEMS · LIVE PACKETS /&gt;</span>
        </div>
        <svg viewBox="0 0 460 206" fill="none" className="w-full h-auto">
          <rect data-draw x="10" y="14" width="248" height="172" rx="14" stroke="currentColor" strokeWidth="1.6" />
          <line data-draw x1="10" y1="46" x2="258" y2="46" stroke="currentColor" strokeWidth="1.1" />
          <circle data-draw cx="34" cy="30" r="4" stroke="currentColor" strokeWidth="1.2" />
          <circle data-draw cx="50" cy="30" r="4" stroke="currentColor" strokeWidth="1.2" />
          <circle data-draw cx="66" cy="30" r="4" stroke="currentColor" strokeWidth="1.2" />
          <text x="30" y="84" fill="currentColor" fontSize="19" fontFamily="monospace" fontWeight="500">&lt;App /&gt;</text>
          {/* Blinking terminal cursor */}
          <rect x="128" y="68" width="9" height="20" fill="currentColor" className="animate-cursor-blink" />
          <line data-draw x1="30" y1="108" x2="176" y2="108" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <line data-draw x1="48" y1="130" x2="218" y2="130" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <line data-draw x1="48" y1="152" x2="146" y2="152" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />

          {/* Network Links */}
          <path id="net-link-1" data-draw d="M258 98 L340 44" stroke="currentColor" strokeWidth="1.4" />
          <path id="net-link-2" data-draw d="M258 98 L382 104" stroke="currentColor" strokeWidth="1.4" />
          <path id="net-link-3" data-draw d="M258 98 L342 164" stroke="currentColor" strokeWidth="1.4" />

          {/* LIVE Animated Data / File Transfer Packets traveling along links! */}
          <rect width="8" height="6" rx="1" x="-4" y="-3" fill="currentColor" opacity="0.88">
            <animateMotion dur="2.6s" repeatCount="indefinite" path="M258 98 L340 44" />
          </rect>
          <circle r="4" fill="currentColor" opacity="0.85">
            <animateMotion dur="2.2s" repeatCount="indefinite" begin="0.4s" path="M382 104 L258 98" />
          </circle>
          <rect width="8" height="6" rx="1" x="-4" y="-3" fill="currentColor" opacity="0.82">
            <animateMotion dur="2.9s" repeatCount="indefinite" begin="0.9s" path="M258 98 L342 164" />
          </rect>
          <circle r="3.5" fill="currentColor" opacity="0.72">
            <animateMotion dur="2.5s" repeatCount="indefinite" begin="1.2s" path="M340 44 L258 98" />
          </circle>

          {/* Server / API / DB Nodes */}
          <circle data-draw cx="352" cy="44" r="18" stroke="currentColor" strokeWidth="1.5" />
          <text x="342" y="48" fill="currentColor" fontSize="9" fontFamily="monospace">API</text>
          <circle data-draw cx="400" cy="104" r="21" stroke="currentColor" strokeWidth="1.7" />
          <text x="387" y="108" fill="currentColor" fontSize="9" fontFamily="monospace">CORE</text>
          <circle data-draw cx="352" cy="164" r="16" stroke="currentColor" strokeWidth="1.5" />
          <text x="345" y="168" fill="currentColor" fontSize="9" fontFamily="monospace">DB</text>
        </svg>
      </div>

      {/* PLANE 6 — GRAND Horizon Wave Lines drawing cleanly into the Footer */}
      <div
        ref={wavesEndRef}
        className="absolute left-1/2 top-0 w-[96vw] sm:w-[820px] lg:w-[1040px] max-w-[98vw] text-[#2236F0]/19 dark:text-[#C9CEFF]/18 will-change-transform"
      >
        <svg viewBox="0 0 700 180" fill="none" className="w-full h-auto">
          <path data-draw d="M0 112 C 180 42, 360 172, 540 104 S 660 64, 700 88" stroke="currentColor" strokeWidth="1.5" />
          <path data-draw d="M0 140 C 190 70, 370 190, 560 128 S 670 88, 700 112" stroke="currentColor" strokeWidth="1.1" />
          <path data-draw d="M120 80 C 210 86, 360 88, 490 66 C 474 102, 444 126, 396 130 L 180 130 C 148 122, 130 102, 120 80 Z" stroke="currentColor" strokeWidth="1.3" opacity="0.8" />
        </svg>
      </div>
    </div>
  )
}
