'use client'

import React, { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, Maximize2, X } from 'lucide-react'
import { cn } from '@/lib/utils'

export type MockupVariant = 'dashboard' | 'cohort' | 'map'

interface WebShowcaseMockupProps {
  variant: MockupVariant
  title: string
  urlLabel: string
  previewImage?: string
  compact?: boolean
  interactiveZoom?: boolean
}

function DashboardWireframe({ compact }: { compact?: boolean }) {
  return (
    <div className="flex h-full w-full gap-2.5 sm:gap-3.5 p-2.5 sm:p-4 bg-[#F6F5F1] dark:bg-[#101116]">
      {/* Slim sidebar rail */}
      <div className="hidden sm:flex w-10 lg:w-14 shrink-0 flex-col gap-2 rounded-[10px] bg-white/85 dark:bg-[#181A22] p-2 ring-1 ring-black/5 dark:ring-white/6">
        <div className="h-3.5 w-full rounded bg-[#D4A017]/75 dark:bg-[#E9C46A]/65" />
        <div className="mt-1.5 space-y-1.5">
          <div className="h-2 w-full rounded bg-black/10 dark:bg-white/15" />
          <div className="h-2 w-4/5 rounded bg-black/8 dark:bg-white/10" />
          <div className="h-2 w-full rounded bg-black/8 dark:bg-white/10" />
          <div className="h-2 w-3/4 rounded bg-black/8 dark:bg-white/10" />
        </div>
      </div>

      {/* Main dashboard pane */}
      <div className="flex flex-1 min-w-0 flex-col gap-2 sm:gap-3">
        {/* Top KPI row */}
        <div className="grid grid-cols-3 gap-2">
          {[
            { accent: 'bg-[#D4A017]/80 dark:bg-[#E9C46A]/75', w: 'w-2/3' },
            { accent: 'bg-[#2236F0]/70 dark:bg-[#C9CEFF]/70', w: 'w-1/2' },
            { accent: 'bg-[#247A68]/70 dark:bg-[#4CC9AA]/70', w: 'w-3/5' },
          ].map((k, i) => (
            <div
              key={i}
              className="rounded-[9px] bg-white/90 dark:bg-[#181A22] p-2 sm:p-2.5 ring-1 ring-black/5 dark:ring-white/6 space-y-1.5"
            >
              <div className="flex items-center gap-1.5">
                <span className={cn('h-1.5 w-1.5 rounded-full', k.accent)} />
                <span className="h-1.5 w-1/2 rounded bg-black/10 dark:bg-white/12" />
              </div>
              <div className={cn('h-2.5 sm:h-3 rounded bg-black/16 dark:bg-white/22', k.w)} />
            </div>
          ))}
        </div>

        {/* Chart + ledger row */}
        <div className={cn('grid flex-1 min-h-0 gap-2', compact ? 'grid-cols-1' : 'grid-cols-12')}>
          <div
            className={cn(
              'rounded-[10px] bg-white/90 dark:bg-[#181A22] p-2.5 sm:p-3 ring-1 ring-black/5 dark:ring-white/6 flex flex-col justify-between gap-2',
              !compact && 'col-span-7'
            )}
          >
            <div className="flex items-center justify-between">
              <div className="h-2 w-24 rounded bg-black/14 dark:bg-white/18" />
              <div className="h-2 w-10 rounded-full bg-[#D4A017]/50 dark:bg-[#E9C46A]/45" />
            </div>
            <div className="flex flex-1 items-end gap-1.5 pt-1">
              {[34, 52, 44, 68, 60, 82, 74, 94].map((h, i) => (
                <div
                  key={i}
                  className={cn(
                    'flex-1 rounded-t-[4px]',
                    i >= 6
                      ? 'bg-[#D4A017]/70 dark:bg-[#E9C46A]/65'
                      : 'bg-[#2236F0]/22 dark:bg-[#C9CEFF]/22'
                  )}
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>

          {!compact && (
            <div className="col-span-5 rounded-[10px] bg-white/90 dark:bg-[#181A22] p-2.5 sm:p-3 ring-1 ring-black/5 dark:ring-white/6 flex flex-col gap-2">
              <div className="h-2 w-20 rounded bg-black/14 dark:bg-white/18" />
              <div className="space-y-1.5 flex-1">
                {[0, 1, 2, 3].map((r) => (
                  <div
                    key={r}
                    className="flex items-center justify-between gap-2 rounded-[6px] bg-black/[0.03] dark:bg-white/[0.04] px-2 py-1.5"
                  >
                    <span className="h-1.5 w-3/5 rounded bg-black/12 dark:bg-white/15" />
                    <span className="h-1.5 w-7 rounded-full bg-[#247A68]/55 dark:bg-[#4CC9AA]/55" />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function CohortWireframe({ compact }: { compact?: boolean }) {
  return (
    <div className="flex h-full w-full flex-col gap-2 sm:gap-3 p-2.5 sm:p-4 bg-[#F5F6FA] dark:bg-[#101118]">
      {/* Cohort header banner */}
      <div className="flex items-center justify-between rounded-[10px] bg-white/90 dark:bg-[#181A24] px-3 py-2 ring-1 ring-black/5 dark:ring-white/6">
        <div className="flex items-center gap-2">
          <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#2236F0]/85 dark:bg-[#C9CEFF] font-mono text-[8px] font-bold text-white dark:text-[#0F0F10]">
            345
          </span>
          <div className="space-y-1">
            <div className="h-2 w-24 rounded bg-black/18 dark:bg-white/22" />
            <div className="h-1.5 w-16 rounded bg-black/10 dark:bg-white/12" />
          </div>
        </div>
        <div className="flex -space-x-1.5">
          {[0, 1, 2, 3].map((a) => (
            <span
              key={a}
              className="h-4 w-4 rounded-full bg-[#2236F0]/25 dark:bg-[#C9CEFF]/28 ring-2 ring-white dark:ring-[#181A24]"
            />
          ))}
        </div>
      </div>

      {/* Progress tiles + cohort table */}
      <div className={cn('grid flex-1 min-h-0 gap-2', compact ? 'grid-cols-1' : 'grid-cols-12')}>
        <div className={cn('grid grid-cols-2 gap-2', !compact && 'col-span-5')}>
          {[
            { pct: 'w-4/5', col: 'bg-[#2236F0]/75 dark:bg-[#C9CEFF]/75' },
            { pct: 'w-3/5', col: 'bg-[#247A68]/75 dark:bg-[#4CC9AA]/75' },
            { pct: 'w-full', col: 'bg-[#D4A017]/75 dark:bg-[#E9C46A]/75' },
            { pct: 'w-2/3', col: 'bg-[#6B4E9B]/70 dark:bg-[#C5A8F5]/70' },
          ].map((tile, i) => (
            <div
              key={i}
              className="rounded-[9px] bg-white/90 dark:bg-[#181A24] p-2 ring-1 ring-black/5 dark:ring-white/6 flex flex-col justify-between gap-2"
            >
              <div className="h-1.5 w-2/3 rounded bg-black/12 dark:bg-white/14" />
              <div className="h-1.5 w-full rounded-full bg-black/6 dark:bg-white/8 overflow-hidden">
                <div className={cn('h-full rounded-full', tile.pct, tile.col)} />
              </div>
            </div>
          ))}
        </div>

        {!compact && (
          <div className="col-span-7 rounded-[10px] bg-white/90 dark:bg-[#181A24] p-2.5 sm:p-3 ring-1 ring-black/5 dark:ring-white/6 flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <div className="h-2 w-28 rounded bg-black/15 dark:bg-white/20" />
              <div className="h-2 w-12 rounded-full bg-[#2236F0]/35 dark:bg-[#C9CEFF]/35" />
            </div>
            <div className="space-y-1.5 flex-1">
              {[0, 1, 2, 3].map((row) => (
                <div
                  key={row}
                  className="flex items-center gap-2 rounded-[6px] bg-black/[0.03] dark:bg-white/[0.04] px-2 py-1.5"
                >
                  <span className="h-3 w-3 rounded-full bg-[#2236F0]/22 dark:bg-[#C9CEFF]/25 shrink-0" />
                  <span className="h-1.5 flex-1 rounded bg-black/12 dark:bg-white/14" />
                  <span className="h-1.5 w-10 rounded-full bg-[#247A68]/50 dark:bg-[#4CC9AA]/55" />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function MapWireframe({ compact }: { compact?: boolean }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#EEF3F2] dark:bg-[#0E1416]">
      {/* Stylized street / coordinate grid */}
      <svg viewBox="0 0 600 320" fill="none" className="absolute inset-0 h-full w-full text-[#247A68]/20 dark:text-[#4CC9AA]/18">
        <path d="M0 70 H600 M0 150 H600 M0 230 H600 M100 0 V320 M220 0 V320 M360 0 V320 M490 0 V320" stroke="currentColor" strokeWidth="1" />
        <path d="M40 260 Q 170 180, 290 190 T 560 90" stroke="currentColor" strokeWidth="2.4" strokeDasharray="6 6" opacity="0.8" />
        <path d="M120 40 C 210 110, 310 90, 440 240" stroke="currentColor" strokeWidth="1.6" opacity="0.65" />
        {/* Pulsing UMKM cluster rings */}
        {[
          { cx: 185, cy: 132, r: 22 },
          { cx: 342, cy: 182, r: 28 },
          { cx: 458, cy: 112, r: 18 },
          { cx: 264, cy: 238, r: 16 },
        ].map((p, i) => (
          <g key={i}>
            <circle cx={p.cx} cy={p.cy} r={p.r} fill="currentColor" fillOpacity="0.22" />
            <circle cx={p.cx} cy={p.cy} r="6.5" className="fill-[#247A68] dark:fill-[#4CC9AA]" />
            <circle cx={p.cx} cy={p.cy} r="3" fill="#ffffff" />
          </g>
        ))}
      </svg>

      {/* Floating filter chips */}
      <div className="relative z-10 flex items-center gap-1.5 p-2.5 sm:p-3">
        <span className="h-4 w-14 rounded-full bg-white/90 dark:bg-[#181B20]/90 ring-1 ring-black/6 dark:ring-white/10" />
        <span className="h-4 w-12 rounded-full bg-[#247A68]/80 dark:bg-[#4CC9AA]/75" />
        <span className="h-4 w-16 rounded-full bg-white/80 dark:bg-[#181B20]/80 ring-1 ring-black/6 dark:ring-white/10" />
      </div>

      {/* Floating side stats card */}
      {!compact && (
        <div className="absolute right-3 bottom-3 z-10 w-36 sm:w-44 rounded-[11px] bg-white/92 dark:bg-[#181B20]/92 p-2.5 ring-1 ring-black/6 dark:ring-white/10 space-y-1.5 shadow-sm">
          <div className="h-2 w-20 rounded bg-black/15 dark:bg-white/20" />
          <div className="grid grid-cols-2 gap-1.5 pt-0.5">
            <div className="rounded-[6px] bg-black/[0.04] dark:bg-white/[0.05] p-1.5 space-y-1">
              <div className="h-1.5 w-8 rounded bg-black/12 dark:bg-white/14" />
              <div className="h-2.5 w-10 rounded bg-[#247A68]/60 dark:bg-[#4CC9AA]/60" />
            </div>
            <div className="rounded-[6px] bg-black/[0.04] dark:bg-white/[0.05] p-1.5 space-y-1">
              <div className="h-1.5 w-8 rounded bg-black/12 dark:bg-white/14" />
              <div className="h-2.5 w-10 rounded bg-[#2236F0]/55 dark:bg-[#C9CEFF]/55" />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export function WebShowcaseMockup({
  variant,
  title,
  urlLabel,
  previewImage,
  compact = false,
  interactiveZoom = true,
}: WebShowcaseMockupProps) {
  const [zoomOpen, setZoomOpen] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!zoomOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [zoomOpen])

  const canZoom = Boolean(previewImage && interactiveZoom)

  return (
    <>
      <div className="group/frame overflow-hidden rounded-[16px] sm:rounded-[20px] bg-[#ECEAE4] dark:bg-[#141418] ring-1 ring-black/8 dark:ring-white/10 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.35)] dark:shadow-[0_22px_50px_-24px_rgba(0,0,0,0.85)]">
        {/* Browser Chrome Bar */}
        <div className="flex items-center gap-2 border-b border-black/6 dark:border-white/8 bg-white/75 dark:bg-[#1B1B20] px-3 py-2">
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="h-2.5 w-2.5 rounded-full bg-black/15 dark:bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-black/15 dark:bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-black/15 dark:bg-white/20" />
          </div>
          <div className="mx-auto flex max-w-[70%] min-w-0 items-center justify-center rounded-full bg-black/[0.045] dark:bg-white/[0.06] px-3 py-0.5 font-mono text-[9.5px] sm:text-[10px] text-[#5E5B55] dark:text-[#A9A7A1] truncate">
            {urlLabel}
          </div>
          {canZoom ? (
            <button
              type="button"
              onClick={() => setZoomOpen(true)}
              aria-label={`Zoom ${title} screenshot`}
              className="flex h-5 w-5 shrink-0 items-center justify-center rounded text-[#5E5B55] hover:text-foreground dark:text-[#A9A7A1] cursor-pointer"
            >
              <Maximize2 size={11} />
            </button>
          ) : (
            <span className="w-5 shrink-0" />
          )}
        </div>

        {/* Viewport */}
        <div
          className={cn(
            'relative w-full overflow-hidden',
            compact ? 'aspect-[16/9]' : 'aspect-[16/9] sm:aspect-[16/9.5]'
          )}
        >
          {previewImage ? (
            <button
              type="button"
              onClick={() => canZoom && setZoomOpen(true)}
              className={cn('relative block h-full w-full', canZoom && 'cursor-zoom-in')}
              aria-label={`Open ${title} live snapshot`}
            >
              <Image
                src={previewImage}
                alt={`${title} interface preview`}
                fill
                sizes={compact ? '(max-width: 768px) 92vw, 480px' : '(max-width: 1024px) 94vw, 960px'}
                className="object-cover object-top transition-transform duration-500 ease-out group-hover/frame:scale-[1.02]"
              />
            </button>
          ) : (
            <>
              {variant === 'dashboard' && <DashboardWireframe compact={compact} />}
              {variant === 'cohort' && <CohortWireframe compact={compact} />}
              {variant === 'map' && <MapWireframe compact={compact} />}

              <div className="pointer-events-none absolute inset-x-0 bottom-2.5 flex justify-center px-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0F0F10]/82 px-3 py-1 font-mono text-[9px] sm:text-[10px] tracking-[0.05em] text-[#F3F1EC] ring-1 ring-white/12">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#E9C46A]" />
                  <span>UI PREVIEW · SNAPSHOT READY</span>
                </span>
              </div>
            </>
          )}
        </div>
      </div>

      {mounted &&
        zoomOpen &&
        previewImage &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={title}
            onClick={() => setZoomOpen(false)}
            className="fixed inset-0 z-[120] flex flex-col bg-black/92 p-4 sm:p-8 animate-fade-in"
          >
            <div className="flex items-center justify-between gap-3 pb-3" onClick={(e) => e.stopPropagation()}>
              <div className="min-w-0">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.05em] text-[#C9CEFF]">{urlLabel}</p>
                <p className="text-[14px] font-medium text-[#F3F1EC] truncate">{title}</p>
              </div>
              <button
                type="button"
                onClick={() => setZoomOpen(false)}
                aria-label="Close preview"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/12 text-white hover:bg-white/22 cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>
            <div className="relative flex-1 min-h-0 flex items-center justify-center" onClick={(e) => e.stopPropagation()}>
              <img
                src={previewImage}
                alt={title}
                className="max-h-full max-w-full rounded-[14px] object-contain shadow-2xl"
              />
            </div>
          </div>,
          document.body
        )}
    </>
  )
}

export interface RelatedWebProduct {
  id: string
  title: string
  subtitle: string
  role: string
  status: string
  variant: MockupVariant
  urlLabel: string
  previewImage?: string
  href: string
}

export function RelatedWebProductCard({
  product,
  onOpen,
}: {
  product: RelatedWebProduct
  onOpen?: (href: string) => void
}) {
  return (
    <Link
      href={product.href}
      onClick={(e) => {
        if (onOpen) {
          e.preventDefault()
          onOpen(product.href)
        }
      }}
      className="group flex flex-col gap-3 rounded-[20px] bg-[#F3F1EC] dark:bg-[#151518] p-3 sm:p-3.5 ring-1 ring-black/6 dark:ring-white/8 hover:ring-[#2236F0]/45 dark:hover:ring-[#C9CEFF]/40 transition-all duration-200 hover:-translate-y-0.5"
    >
      <WebShowcaseMockup
        variant={product.variant}
        title={product.title}
        urlLabel={product.urlLabel}
        previewImage={product.previewImage}
        compact
        interactiveZoom={false}
      />
      <div className="flex items-start justify-between gap-2 px-1 pb-0.5">
        <div className="min-w-0 space-y-0.5">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-mono text-[9.5px] uppercase tracking-[0.05em] text-[#2236F0] dark:text-[#C9CEFF]">
              {product.status}
            </span>
          </div>
          <h4 className="font-[family-name:var(--font-display)] text-[15px] sm:text-[16px] font-semibold leading-snug text-foreground group-hover:text-[#2236F0] dark:group-hover:text-[#C9CEFF] transition-colors">
            {product.title}
          </h4>
          <p className="text-[12px] text-[#5E5B55] dark:text-[#A9A7A1] line-clamp-2 leading-relaxed">
            {product.subtitle}
          </p>
        </div>
        <ArrowUpRight
          size={15}
          className="mt-1 shrink-0 text-[#2236F0] dark:text-[#C9CEFF] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </div>
    </Link>
  )
}
