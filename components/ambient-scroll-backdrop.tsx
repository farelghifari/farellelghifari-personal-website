'use client'

import React, { useEffect, useMemo, useRef } from 'react'
import { usePathname } from 'next/navigation'
import {
  getBackdropSpec,
  TINT_CLASSES,
  type BackdropTint,
  type PlaneAlign,
  type PlaneSize,
} from '@/lib/backdrop-theme'
import { CadMotif } from '@/components/cad-motifs'

// Monotonic drafting spine weaving smoothly top-to-bottom on viewport height (9x smaller than docH)
const SPINE_PATH =
  'M 28 32 C 28 118, 72 128, 72 205 C 72 288, 25 310, 25 395 C 25 488, 72 510, 72 595 C 72 685, 27 710, 27 790 C 27 875, 52 900, 52 980'

const clamp01 = (v: number) => Math.max(0, Math.min(1, v))

function setPlotterClip(el: SVGSVGElement | null, progress: number, bleedTop = 0) {
  if (!el) return
  const p = clamp01(progress)
  if (p >= 0.995) {
    el.style.clipPath = 'none'
    el.style.opacity = '1'
  } else {
    el.style.clipPath = `inset(${bleedTop}px ${((1 - p) * 100).toFixed(2)}% 0 0)`
    el.style.opacity = `${(0.32 + p * 0.68).toFixed(3)}`
  }
}

const SIZE_CLASSES: Record<PlaneSize, string> = {
  hero: 'w-[92vw] sm:w-[88vw] lg:w-[1140px] max-w-[96vw]',
  wide: 'w-[92vw] sm:w-[84vw] lg:w-[1040px] max-w-[95vw]',
  medium: 'w-[86vw] sm:w-[70vw] lg:w-[760px] max-w-[92vw]',
  compact: 'w-[210px] sm:w-[290px] lg:w-[360px]',
}

const ALIGN_CLASSES: Record<PlaneAlign, string> = {
  center: 'left-1/2',
  left: 'left-1/2 lg:left-10',
  right: 'left-1/2 lg:left-auto lg:right-10',
}

const GLOW_STYLES: Record<BackdropTint, { a: string; b: string }> = {
  blue: {
    a: 'rgba(34, 54, 240, 0.085)',
    b: 'rgba(36, 122, 104, 0.065)',
  },
  teal: {
    a: 'rgba(36, 122, 104, 0.09)',
    b: 'rgba(34, 54, 240, 0.055)',
  },
  gold: {
    a: 'rgba(196, 146, 38, 0.1)',
    b: 'rgba(36, 122, 104, 0.05)',
  },
  violet: {
    a: 'rgba(116, 82, 176, 0.095)',
    b: 'rgba(34, 54, 240, 0.05)',
  },
  copper: {
    a: 'rgba(166, 106, 52, 0.095)',
    b: 'rgba(110, 74, 48, 0.05)',
  },
  slate: {
    a: 'rgba(92, 106, 134, 0.085)',
    b: 'rgba(34, 54, 240, 0.045)',
  },
}

export function AmbientScrollBackdrop() {
  const pathname = usePathname()
  const spec = useMemo(() => getBackdropSpec(pathname), [pathname])

  const gridRef = useRef<HTMLDivElement>(null)
  const majorGridRef = useRef<HTMLDivElement>(null)
  const rulerLeftRef = useRef<HTMLDivElement>(null)
  const rulerRightRef = useRef<HTMLDivElement>(null)
  const spinCrossLeftRef = useRef<HTMLSpanElement[]>([])
  const spinCrossRightRef = useRef<HTMLSpanElement[]>([])

  const spineClipRef = useRef<SVGSVGElement>(null)
  const spineMeasureRef = useRef<SVGPathElement>(null)
  const spineDotRef = useRef<HTMLDivElement>(null)

  const planeRefs = useRef<Array<HTMLDivElement | null>>([])
  const svgRefs = useRef<Array<SVGSVGElement | null>>([])
  const wheelRefs = useRef<Array<SVGSVGElement | null>>([])
  const counterRefs = useRef<Array<HTMLSpanElement | null>>([])
  const barRefs = useRef<Array<SVGRectElement | null>>([])
  const trendRefs = useRef<Array<SVGPolylineElement | null>>([])
  const dotRefs = useRef<Array<SVGCircleElement | null>>([])

  // Clear stale refs when switching route themes
  planeRefs.current = []
  svgRefs.current = []
  wheelRefs.current = []
  counterRefs.current = []
  trendRefs.current = []

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const SPINE_SAMPLES = 96
    const spineLut: Array<[number, number]> = []
    if (spec.showSpine && spineMeasureRef.current) {
      const total = spineMeasureRef.current.getTotalLength() || 1400
      for (let i = 0; i <= SPINE_SAMPLES; i++) {
        const pt = spineMeasureRef.current.getPointAtLength((i / SPINE_SAMPLES) * total)
        spineLut.push([pt.x, pt.y])
      }
    }

    const trendLens = spec.planes.map((_, idx) => {
      const el = trendRefs.current[idx]
      if (!el) return 0
      try {
        const len = el.getTotalLength() || 460
        el.style.strokeDasharray = `${len}`
        return len
      } catch {
        return 0
      }
    })

    if (prefersReduced) {
      if (spineClipRef.current) spineClipRef.current.style.clipPath = 'none'
      spec.planes.forEach((pl, idx) => {
        setPlotterClip(svgRefs.current[idx], 1, pl.motif === 'offshore-rig' ? -48 : 0)
        if (trendRefs.current[idx]) trendRefs.current[idx]!.style.strokeDashoffset = '0'
      })
      return
    }

    let docH = Math.max(document.documentElement.scrollHeight, window.innerHeight)
    let winW = window.innerWidth
    let winH = window.innerHeight
    let maxScroll = Math.max(docH - winH, 1)
    let lastSpineBucket = -1
    const lastCounters = new Array<number>(spec.planes.length).fill(-1)
    const lastTrends = new Array<number>(spec.planes.length).fill(-1)
    let rafId: number | null = null

    const setPlaneVisibility = (
      el: HTMLDivElement | null,
      screenY: number,
      planeHeight: number,
      pauseSvg?: SVGSVGElement | null
    ) => {
      if (!el) return false
      const visible = screenY > -planeHeight - 160 && screenY < winH + 160
      el.style.visibility = visible ? 'visible' : 'hidden'
      el.classList.toggle('cad-plane-paused', !visible)
      if (pauseSvg && typeof pauseSvg.pauseAnimations === 'function') {
        if (visible) pauseSvg.unpauseAnimations()
        else pauseSvg.pauseAnimations()
      }
      return visible
    }

    const renderAt = (y: number) => {
      const p = clamp01(y / maxScroll)
      const isMobile = winW < 640
      const planeCount = spec.planes.length

      // 1. Subtle dual-depth background blueprint grids
      if (gridRef.current) {
        gridRef.current.style.transform = `translate3d(0, ${-((y * 0.22) % 64)}px, 0)`
      }
      if (majorGridRef.current) {
        majorGridRef.current.style.transform = `translate3d(0, ${-((y * 0.1) % 256)}px, 0)`
      }

      // 2. Margin drafting rulers (Home desktop only so archive/detail pages stay uncluttered)
      if (spec.showRulers && winW >= 1024) {
        if (rulerLeftRef.current) {
          rulerLeftRef.current.style.transform = `translate3d(0, ${-((y * 0.14) % 240)}px, 0)`
        }
        if (rulerRightRef.current) {
          rulerRightRef.current.style.transform = `translate3d(0, ${((y * 0.12) % 240) - 180}px, 0)`
        }
        const crossDeg = y * 0.12
        for (let i = 0; i < spinCrossLeftRef.current.length; i++) {
          const el = spinCrossLeftRef.current[i]
          if (el) el.style.transform = `rotate(${crossDeg}deg)`
        }
        for (let i = 0; i < spinCrossRightRef.current.length; i++) {
          const el = spinCrossRightRef.current[i]
          if (el) el.style.transform = `rotate(${-crossDeg}deg)`
        }
      }

      // 3. Lightweight viewport-sized drafting spine (locked 1:1 to pen-nib dot)
      if (spec.showSpine && winW >= 640 && spineLut.length > 0) {
        const spineP = clamp01(0.05 + p * 0.95)
        const bucket = Math.round(spineP * 500)
        if (bucket !== lastSpineBucket) {
          lastSpineBucket = bucket
          const fIdx = spineP * SPINE_SAMPLES
          const i0 = Math.min(Math.floor(fIdx), SPINE_SAMPLES)
          const i1 = Math.min(i0 + 1, SPINE_SAMPLES)
          const frac = fIdx - i0
          const xNorm = spineLut[i0][0] + (spineLut[i1][0] - spineLut[i0][0]) * frac
          const yNorm = spineLut[i0][1] + (spineLut[i1][1] - spineLut[i0][1]) * frac
          if (spineClipRef.current) {
            spineClipRef.current.style.clipPath = `inset(0 0 ${(100 - yNorm / 10).toFixed(2)}% 0)`
          }
          if (spineDotRef.current) {
            const px = (xNorm / 100) * winW
            const py = (yNorm / 1000) * winH
            spineDotRef.current.style.transform = `translate3d(${px}px, ${py}px, 0) translate(-50%, -50%)`
          }
        }
      }

      // 4. Exclusive route-aware CAD motif placement scaled naturally to actual page height
      const minSpan =
        planeCount > 1 ? (planeCount - 1) * (isMobile ? 460 : 680) : maxScroll
      const effectiveSpan = spec.isHome
        ? Math.max(maxScroll, 3800)
        : Math.max(maxScroll, minSpan)

      const maxDrift = isMobile ? 4 : 16
      const driftScale = isMobile ? 0.2 : 1

      for (let i = 0; i < planeCount; i++) {
        const pl = spec.planes[i]
        const el = planeRefs.current[i]
        const svg = svgRefs.current[i]
        const wheel = wheelRefs.current[i]
        const counter = counterRefs.current[i]

        const targetScrollY = pl.at * effectiveSpan
        const restTop = isMobile ? (pl.mobileRestTop ?? Math.min(pl.restTop, 130)) : pl.restTop
        const speed = spec.isHome ? pl.speed : Math.min(pl.speed + (isMobile ? 0.14 : 0.22), 0.44)
        const screenY = restTop + (targetScrollY - y) * speed
        const tx =
          Math.sin(y * 0.001 + restTop) * maxDrift +
          (y - targetScrollY) * pl.driftX * driftScale

        if (el) {
          const useCenterX = pl.align === 'center' || winW < 1024
          el.style.transform = useCenterX
            ? `translate3d(calc(-50% + ${tx}px), ${screenY}px, 0)`
            : `translate3d(${pl.align === 'right' ? -Math.abs(tx * 0.4) : Math.abs(tx * 0.4)}px, ${screenY}px, 0)`
        }

        const estH = isMobile ? pl.estHeight * 0.72 : pl.estHeight
        const pauseSvg = pl.motif === 'software-network' ? svg : null
        if (!setPlaneVisibility(el, screenY, estH, pauseSvg)) continue

        if (pl.motif === 'compass' && wheel) {
          wheel.style.transform = `rotate(${(y * 0.11).toFixed(1)}deg)`
          continue
        }

        const initDraw = pl.initialDraw ?? 0.25
        let drawP: number
        if (spec.isHome) {
          const lead = 960
          drawP = clamp01(initDraw + ((y - (targetScrollY - lead)) / lead) * (1 - initDraw))
        } else {
          // On curated/detail pages, motifs arrive crisp & legible right away, completing cleanly on scroll
          drawP = clamp01(initDraw + (1 - initDraw) * Math.min(1, p * 1.45 + 0.18))
        }

        const bleedTop = pl.motif === 'offshore-rig' ? -48 : 0
        setPlotterClip(svg, drawP, bleedTop)

        if (pl.hasCounter && counter) {
          const pct = Math.round(drawP * 100)
          if (pct !== lastCounters[i]) {
            lastCounters[i] = pct
            counter.textContent = `DRAFTING ${pct}%`
          }
        }

        if (pl.motif === 'finance-bullion') {
          const finP = spec.isHome
            ? clamp01((y - (targetScrollY - 1100)) / 980)
            : clamp01(0.45 + p * 0.55)
          for (let b = 0; b < barRefs.current.length; b++) {
            const rect = barRefs.current[b]
            if (!rect) continue
            const local = clamp01((finP - b * 0.075) / 0.45)
            rect.style.transform = `scaleY(${0.15 + local * 0.85})`
            rect.style.opacity = `${0.32 + local * 0.68}`
          }
          const tLen = trendLens[i]
          const lineP = clamp01((finP - 0.1) / 0.8)
          if (trendRefs.current[i] && tLen > 0 && Math.abs(lineP - lastTrends[i]) >= 0.008) {
            lastTrends[i] = lineP
            trendRefs.current[i]!.style.strokeDashoffset = `${tLen * (1 - lineP)}`
          }
          for (let d = 0; d < dotRefs.current.length; d++) {
            const dot = dotRefs.current[d]
            if (!dot) continue
            const dotP = clamp01((finP - 0.14 - d * 0.08) / 0.25)
            dot.style.opacity = `${dotP}`
            dot.style.transform = `scale(${0.4 + dotP * 0.6})`
          }
        }
      }
    }

    const scheduleFrame = () => {
      if (rafId !== null) return
      rafId = requestAnimationFrame(() => {
        rafId = null
        renderAt(window.scrollY)
      })
    }

    const updateMetrics = () => {
      winW = window.innerWidth
      winH = window.innerHeight
      docH = Math.max(document.documentElement.scrollHeight, winH)
      maxScroll = Math.max(docH - winH, 1)
      lastSpineBucket = -1
      scheduleFrame()
    }

    const ro = new ResizeObserver(updateMetrics)
    ro.observe(document.documentElement)

    updateMetrics()
    renderAt(window.scrollY)
    window.addEventListener('scroll', scheduleFrame, { passive: true })
    window.addEventListener('resize', updateMetrics, { passive: true })
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId)
      ro.disconnect()
      window.removeEventListener('scroll', scheduleFrame)
      window.removeEventListener('resize', updateMetrics)
    }
  }, [spec])

  const glow = GLOW_STYLES[spec.tint]

  return (
    <div
      key={spec.key}
      aria-hidden="true"
      style={{ contain: 'strict' }}
      className="animate-backdrop-fade pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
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

      {/* Soft static route-tinted horizon glows */}
      <div
        style={{
          background: `radial-gradient(circle at 50% 50%, ${glow.a} 0%, transparent 66%)`,
        }}
        className="absolute -top-[16vh] -left-[12vw] h-[54vmax] w-[54vmax] rounded-full opacity-95"
      />
      <div
        style={{
          background: `radial-gradient(circle at 50% 50%, ${glow.b} 0%, transparent 68%)`,
        }}
        className="absolute -bottom-[20vh] -right-[12vw] h-[50vmax] w-[50vmax] rounded-full opacity-90"
      />

      {/* Viewport-sized drafting spine (shown on Home, Experience & Certification desktop/tablet) */}
      {spec.showSpine && (
        <div className="hidden sm:block absolute inset-0 w-full h-full">
          <svg
            viewBox="0 0 100 1000"
            preserveAspectRatio="none"
            fill="none"
            className="absolute inset-0 h-full w-full text-[#2236F0] dark:text-[#C9CEFF]"
          >
            <path
              ref={spineMeasureRef}
              d={SPINE_PATH}
              stroke="currentColor"
              strokeWidth="1"
              strokeDasharray="6 8"
              vectorEffect="non-scaling-stroke"
              opacity="0.14"
            />
          </svg>
          <svg
            ref={spineClipRef}
            viewBox="0 0 100 1000"
            preserveAspectRatio="none"
            fill="none"
            className="absolute inset-0 h-full w-full text-[#2236F0] dark:text-[#C9CEFF]"
          >
            <path
              d={SPINE_PATH}
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              opacity="0.32"
            />
          </svg>
          <div
            ref={spineDotRef}
            className="absolute left-0 top-0 h-2.5 w-2.5 rounded-full bg-[#2236F0] dark:bg-[#C9CEFF] ring-4 ring-[#2236F0]/20 dark:ring-[#C9CEFF]/20 will-change-transform"
          />
        </div>
      )}

      {/* Margin Drafting Rulers (Home desktop only) */}
      {spec.showRulers && (
        <>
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
                  className="inline-flex h-3.5 w-3.5 items-center justify-center text-[14px] leading-none"
                >
                  +
                </span>
                <span className="inline-block w-1.5 h-px bg-current opacity-65" />
              </div>
            ))}
          </div>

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
                  className="inline-flex h-3.5 w-3.5 items-center justify-center text-[14px] leading-none"
                >
                  +
                </span>
                <span className="inline-block w-1.5 h-px bg-current opacity-65" />
              </div>
            ))}
          </div>
        </>
      )}

      {/* Exclusive Route-Aware CAD Motif Planes */}
      {spec.planes.map((pl, idx) => {
        const tintClass = TINT_CLASSES[pl.tintOverride ?? spec.tint]
        const mobileSoft = spec.isHome ? '' : 'opacity-65 sm:opacity-100'
        return (
          <div
            key={pl.id}
            ref={(el) => {
              planeRefs.current[idx] = el
            }}
            className={`absolute top-0 ${ALIGN_CLASSES[pl.align]} ${SIZE_CLASSES[pl.size]} ${tintClass} ${mobileSoft} will-change-transform`}
          >
            {(pl.title || pl.tag || pl.hasCounter) && (
              <div className="mb-1.5 flex items-center justify-between gap-2 font-mono text-[8.5px] sm:text-[10.5px] tracking-[0.13em] opacity-85">
                <span className="truncate">{pl.title}</span>
                {pl.hasCounter ? (
                  <span
                    ref={(el) => {
                      counterRefs.current[idx] = el
                    }}
                    className="shrink-0"
                  >
                    DRAFTING {Math.round((pl.initialDraw ?? 0.25) * 100)}%
                  </span>
                ) : (
                  pl.tag && <span className="shrink-0 hidden sm:inline">{pl.tag}</span>
                )}
              </div>
            )}
            <CadMotif
              motif={pl.motif}
              svgRef={(el) => {
                svgRefs.current[idx] = el
              }}
              wheelRef={(el) => {
                wheelRefs.current[idx] = el
              }}
              barRefs={pl.motif === 'finance-bullion' ? barRefs : undefined}
              trendRef={
                pl.motif === 'finance-bullion'
                  ? (el) => {
                      trendRefs.current[idx] = el
                    }
                  : undefined
              }
              dotRefs={pl.motif === 'finance-bullion' ? dotRefs : undefined}
            />
          </div>
        )
      })}
    </div>
  )
}
