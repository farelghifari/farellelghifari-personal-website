'use client'

import React, { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface CarouselPhoto {
  src: string
  caption?: string
}

interface PhotoCarouselProps {
  photos: CarouselPhoto[]
  title?: string
  compact?: boolean
}

export function PhotoCarousel({
  photos,
  title = 'Documentation Gallery',
  compact = false,
}: PhotoCarouselProps) {
  const [index, setIndex] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [touchStartX, setTouchStartX] = useState<number | null>(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (index >= photos.length) setIndex(0)
  }, [index, photos.length])

  useEffect(() => {
    if (!lightboxOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false)
      if (e.key === 'ArrowRight' && photos.length > 1) {
        setIndex((i) => (i + 1) % photos.length)
      }
      if (e.key === 'ArrowLeft' && photos.length > 1) {
        setIndex((i) => (i - 1 + photos.length) % photos.length)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [lightboxOpen, photos.length])

  if (!photos || photos.length === 0) return null

  const current = photos[index] || photos[0]
  const hasMultiple = photos.length > 1
  const goPrev = () => setIndex((i) => (i - 1 + photos.length) % photos.length)
  const goNext = () => setIndex((i) => (i + 1) % photos.length)

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0]?.clientX ?? null)
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null || !hasMultiple) return
    const dx = (e.changedTouches[0]?.clientX ?? touchStartX) - touchStartX
    if (dx < -42) goNext()
    if (dx > 42) goPrev()
    setTouchStartX(null)
  }

  return (
    <>
      <div className="space-y-3">
        {/* Carousel Viewport */}
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className={cn(
            'group relative overflow-hidden rounded-[18px] sm:rounded-[20px] bg-[#ECE8DF] dark:bg-[#0F0F10] ring-1 ring-black/6 dark:ring-white/8 select-none',
            compact ? 'aspect-[16/10]' : 'aspect-[16/10] sm:aspect-[16/9]'
          )}
        >
          <div
            className="flex h-full w-full transition-transform duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ transform: `translate3d(-${index * 100}%, 0, 0)` }}
          >
            {photos.map((photo, i) => (
              <button
                key={`${photo.src}-${i}`}
                type="button"
                onClick={() => {
                  setIndex(i)
                  setLightboxOpen(true)
                }}
                aria-label={`View photo ${i + 1}${photo.caption ? `: ${photo.caption}` : ''}`}
                className="relative h-full w-full shrink-0 cursor-zoom-in overflow-hidden focus:outline-none"
              >
                <Image
                  src={photo.src}
                  alt={photo.caption || `${title} ${i + 1}`}
                  fill
                  sizes={compact ? '(max-width: 768px) 90vw, 680px' : '(max-width: 1024px) 94vw, 820px'}
                  className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  priority={i === 0}
                />
              </button>
            ))}
          </div>

          {/* Subtle top/bottom vignette for control legibility */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-black/45 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/55 to-transparent"
          />

          {/* Top counter + zoom button */}
          <div className="pointer-events-none absolute inset-x-3 top-2.5 flex items-center justify-between gap-2">
            <span className="rounded-full bg-[#0F0F10]/76 px-2.5 py-1 font-mono text-[10px] font-medium tracking-[0.04em] text-[#F3F1EC] ring-1 ring-white/12">
              {index + 1} / {photos.length}
            </span>
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label="Open fullscreen photo"
              className="pointer-events-auto flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full bg-[#0F0F10]/76 text-[#F3F1EC] ring-1 ring-white/12 hover:bg-[#2236F0] dark:hover:bg-[#C9CEFF] dark:hover:text-[#0F0F10] transition-colors cursor-pointer"
            >
              <Maximize2 size={13} />
            </button>
          </div>

          {/* Prev / Next arrows */}
          {hasMultiple && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  goPrev()
                }}
                aria-label="Previous photo"
                className="absolute left-2.5 top-1/2 -translate-y-1/2 flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-[#0F0F10]/76 text-[#F3F1EC] ring-1 ring-white/15 hover:bg-[#2236F0] dark:hover:bg-[#C9CEFF] dark:hover:text-[#0F0F10] active:scale-95 transition-all cursor-pointer"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  goNext()
                }}
                aria-label="Next photo"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-[#0F0F10]/76 text-[#F3F1EC] ring-1 ring-white/15 hover:bg-[#2236F0] dark:hover:bg-[#C9CEFF] dark:hover:text-[#0F0F10] active:scale-95 transition-all cursor-pointer"
              >
                <ChevronRight size={16} />
              </button>
            </>
          )}

          {/* Bottom caption & pagination dots */}
          <div className="pointer-events-none absolute inset-x-3 bottom-2.5 flex items-end justify-between gap-3">
            <p className="min-w-0 flex-1 text-[11.5px] sm:text-[12.5px] font-medium text-[#F3F1EC] leading-snug line-clamp-1 drop-shadow-sm">
              {current?.caption || ''}
            </p>
            {hasMultiple && (
              <div className="pointer-events-auto flex shrink-0 items-center gap-1.5">
                {photos.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      setIndex(i)
                    }}
                    aria-label={`Go to photo ${i + 1}`}
                    className={cn(
                      'h-1.5 rounded-full transition-all duration-200 cursor-pointer',
                      i === index
                        ? 'w-5 bg-[#F3F1EC]'
                        : 'w-1.5 bg-[#F3F1EC]/45 hover:bg-[#F3F1EC]/75'
                    )}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Interactive Thumbnail Filmstrip */}
        {hasMultiple && (
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-0.5">
            {photos.map((photo, i) => (
              <button
                key={`thumb-${photo.src}-${i}`}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Select photo ${i + 1}`}
                className={cn(
                  'relative shrink-0 overflow-hidden rounded-[10px] transition-all duration-150 cursor-pointer',
                  compact ? 'h-11 w-16' : 'h-13 w-20 sm:h-14 sm:w-22',
                  i === index
                    ? 'ring-2 ring-[#2236F0] dark:ring-[#C9CEFF] opacity-100'
                    : 'opacity-55 hover:opacity-95 ring-1 ring-black/10 dark:ring-white/10'
                )}
              >
                <Image
                  src={photo.src}
                  alt={photo.caption || `${title} thumbnail ${i + 1}`}
                  fill
                  sizes="96px"
                  className="object-cover object-top"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Fullscreen Lightbox Portal */}
      {mounted &&
        lightboxOpen &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={current?.caption || title}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-[120] flex flex-col bg-black/92 p-3 sm:p-6 animate-fade-in"
          >
            <div
              className="flex items-center justify-between gap-3 pb-3"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="min-w-0">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.06em] text-[#C9CEFF]">
                  {index + 1} / {photos.length} · {title}
                </p>
                {current?.caption && (
                  <p className="text-[13px] sm:text-[14px] text-[#F3F1EC] truncate mt-0.5">
                    {current.caption}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close fullscreen gallery"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/12 text-white hover:bg-white/22 transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div
              className="relative flex-1 min-h-0 flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={current.src}
                alt={current?.caption || title}
                className="max-h-full max-w-full rounded-[14px] object-contain shadow-2xl"
              />
              {hasMultiple && (
                <>
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous photo"
                    className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-black/65 text-white ring-1 ring-white/15 hover:bg-[#2236F0] transition-colors cursor-pointer"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next photo"
                    className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-black/65 text-white ring-1 ring-white/15 hover:bg-[#2236F0] transition-colors cursor-pointer"
                  >
                    <ChevronRight size={20} />
                  </button>
                </>
              )}
            </div>
          </div>,
          document.body
        )}
    </>
  )
}
