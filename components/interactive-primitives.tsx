'use client'

import React, { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import { cn } from '@/lib/utils'

/* Shared IntersectionObserver for zero-overhead scroll reveals */
let sharedObserver: IntersectionObserver | null = null
const callbacks = new WeakMap<Element, () => void>()

function getObserver() {
  if (typeof window === 'undefined') return null
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const cb = callbacks.get(entry.target)
            if (cb) {
              cb()
              callbacks.delete(entry.target)
            }
            sharedObserver?.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )
  }
  return sharedObserver
}

interface RevealProps {
  children: React.ReactNode
  className?: string
  delay?: number
}

export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = getObserver()
    if (!obs) {
      setVisible(true)
      return
    }
    callbacks.set(el, () => setVisible(true))
    obs.observe(el)
    return () => {
      callbacks.delete(el)
      obs.unobserve(el)
    }
  }, [])

  return (
    <div
      ref={ref}
      style={{ '--reveal-delay': `${delay}ms` } as React.CSSProperties}
      className={cn('reveal', visible && 'is-visible', className)}
    >
      {children}
    </div>
  )
}

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  className?: string
}

export function SpotlightCard({ children, className, onMouseMove, ...rest }: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null)

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current
    if (el) {
      const rect = el.getBoundingClientRect()
      el.style.setProperty('--mx', `${e.clientX - rect.left}px`)
      el.style.setProperty('--my', `${e.clientY - rect.top}px`)
    }
    onMouseMove?.(e)
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      className={cn('spot-card', className)}
      {...rest}
    >
      {children}
    </div>
  )
}

interface PhaseCardProps {
  phase: string
  period: string
  title: string
  body: string
  progress: number
  delay?: number
  onSelect: () => void
}

export function PhaseCard({
  phase,
  period,
  title,
  body,
  progress,
  delay = 0,
  onSelect,
}: PhaseCardProps) {
  const ref = useRef<HTMLButtonElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = getObserver()
    if (!obs) {
      setVisible(true)
      return
    }
    callbacks.set(el, () => setVisible(true))
    obs.observe(el)
    return () => {
      callbacks.delete(el)
      obs.unobserve(el)
    }
  }, [])

  return (
    <button
      ref={ref}
      type="button"
      onClick={onSelect}
      style={{ '--reveal-delay': `${delay}ms` } as React.CSSProperties}
      className={cn(
        'reveal spot-card group text-left rounded-[22px] sm:rounded-[26px] bg-[#0F0F10] text-[#F3F1EC] p-4 sm:p-7 flex flex-col justify-between gap-4 sm:gap-7 transition-all duration-200 hover:-translate-y-1 active:scale-[0.985] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C9CEFF]',
        visible && 'is-visible'
      )}
    >
      <div className="space-y-3 sm:space-y-4">
        <div className="flex items-center justify-between gap-2 font-mono text-[9.5px] sm:text-[11px] text-[#A9A7A1]">
          <span className="text-[#C9CEFF]">{phase}</span>
          <span className="truncate">{period}</span>
        </div>

        {/* Clean engineering milestone progress bar (no film stripes) */}
        <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/10">
          <div
            style={{ width: `${progress}%` }}
            className={cn(
              'phase-fill h-full rounded-full bg-gradient-to-r from-[#2236F0] to-[#C9CEFF]',
              visible && 'is-active'
            )}
          />
        </div>

        <h3 className="font-[family-name:var(--font-display)] text-[15.5px] sm:text-[22px] font-semibold leading-[1.16] tracking-[-0.02em] group-hover:text-[#C9CEFF] transition-colors">
          {title}
        </h3>
      </div>

      <div className="space-y-3 sm:space-y-4">
        <p className="text-[11.5px] sm:text-[14px] leading-[1.45] sm:leading-[1.55] text-[#A9A7A1] line-clamp-3 sm:line-clamp-none">
          {body}
        </p>
        <span className="inline-flex items-center gap-1 font-mono text-[9.5px] sm:text-[11px] uppercase tracking-[0.04em] text-[#C9CEFF]/80 group-hover:text-[#C9CEFF]">
          Details →
        </span>
      </div>
    </button>
  )
}

interface QuickViewModalProps {
  open: boolean
  onClose: () => void
  eyebrow?: string
  title: string
  children: React.ReactNode
  footer?: React.ReactNode
}

export function QuickViewModal({
  open,
  onClose,
  eyebrow,
  title,
  children,
  footer,
}: QuickViewModalProps) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!open) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  if (!open || !mounted) return null

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-[90] flex items-center justify-center bg-black/75 p-4 sm:p-6 animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[86svh] flex flex-col overflow-hidden rounded-[24px] sm:rounded-[28px] bg-white text-[#0F0F10] dark:bg-[#151518] dark:text-[#F3F1EC] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.75)] ring-1 ring-black/8 dark:ring-white/10 animate-modal-pop"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex shrink-0 items-start justify-between gap-4 border-b border-[#E5E1D8] dark:border-[#242429] px-5 sm:px-8 py-4 sm:py-5">
          <div className="space-y-1 min-w-0">
            {eyebrow && (
              <p className="font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.04em] text-[#2236F0] dark:text-[#C9CEFF]">
                {eyebrow}
              </p>
            )}
            <h3 className="font-[family-name:var(--font-display)] text-[clamp(20px,3vw,28px)] font-semibold leading-[1.15] tracking-[-0.025em]">
              {title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F3F1EC] text-[#0F0F10] hover:bg-[#2236F0] hover:text-white dark:bg-[#1E1E22] dark:text-[#F3F1EC] dark:hover:bg-[#C9CEFF] dark:hover:text-[#0F0F10] transition-colors cursor-pointer"
            aria-label="Close popup"
          >
            <X size={17} />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 min-h-0 overflow-y-auto px-5 sm:px-8 py-5 sm:py-6">
          {children}
        </div>

        {/* Optional Footer */}
        {footer && (
          <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-[#E5E1D8] dark:border-[#242429] px-5 sm:px-8 py-4 bg-[#FAF9F6] dark:bg-[#0F0F10]">
            {footer}
          </div>
        )}
      </div>
    </div>,
    document.body
  )
}
