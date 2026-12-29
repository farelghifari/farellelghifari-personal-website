'use client'

import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useRouter } from 'next/navigation'
import { Maximize2, X } from 'lucide-react'
import { DetailArticle } from '@/components/detail-article'
import { buildDetailPropsForRoute } from '@/lib/detail-article-builder'

interface DetailPopupContextValue {
  openDetail: (href: string) => void
  closeDetail: () => void
}

const DetailPopupContext = createContext<DetailPopupContextValue | null>(null)

export function useDetailPopup() {
  const ctx = useContext(DetailPopupContext)
  if (!ctx) {
    throw new Error('useDetailPopup must be used inside DetailPopupProvider')
  }
  return ctx
}

export function DetailPopupProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const [activeHref, setActiveHref] = useState<string | null>(null)
  const [mounted, setMounted] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  const openDetail = useCallback((href: string) => {
    const props = buildDetailPropsForRoute(href)
    if (!props) {
      router.push(href)
      return
    }
    setActiveHref(href)
    window.setTimeout(() => {
      scrollRef.current?.scrollTo({ top: 0, behavior: 'auto' })
    }, 10)
  }, [router])

  const closeDetail = useCallback(() => {
    setActiveHref(null)
  }, [])

  const handleExpand = useCallback(() => {
    if (!activeHref) return
    const target = activeHref
    setActiveHref(null)
    router.push(target)
  }, [activeHref, router])

  useEffect(() => {
    if (!activeHref) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        // Let nested modals (contact / pdf / lightbox) handle Escape first if open
        const dialogs = document.querySelectorAll('[role="dialog"]')
        if (dialogs.length <= 1) {
          setActiveHref(null)
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [activeHref])

  const articleProps = useMemo(
    () => (activeHref ? buildDetailPropsForRoute(activeHref) : null),
    [activeHref]
  )

  return (
    <DetailPopupContext.Provider value={{ openDetail, closeDetail }}>
      {children}

      {mounted &&
        activeHref &&
        articleProps &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={articleProps.title}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/74 p-2.5 sm:p-5 lg:p-6 animate-fade-in"
            onClick={closeDetail}
          >
            <div
              className="flex h-[92svh] w-full max-w-[1160px] flex-col overflow-hidden rounded-[22px] sm:rounded-[28px] bg-[#F3F1EC] text-[#0F0F10] dark:bg-[#0F0F10] dark:text-[#F3F1EC] shadow-[0_40px_120px_-20px_rgba(0,0,0,0.85)] ring-1 ring-black/10 dark:ring-white/10 animate-modal-pop"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Popup Top Bar with Expand to page + Close */}
              <div className="flex shrink-0 items-center justify-between gap-3 border-b border-[#E0DCD2] dark:border-[#1E1E22] bg-white/90 dark:bg-[#151518]/92 px-4 sm:px-6 py-3">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-[#2236F0] dark:bg-[#C9CEFF]" />
                  <span className="truncate font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.05em] text-[#5E5B55] dark:text-[#A9A7A1]">
                    {articleProps.categoryEyebrow} · {articleProps.title}
                  </span>
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handleExpand}
                    className="inline-flex h-8 sm:h-9 items-center gap-1.5 rounded-full bg-[#F3F1EC] hover:bg-[#E8EBFF] hover:text-[#2236F0] dark:bg-[#1E1E22] dark:hover:bg-[#25252C] dark:hover:text-[#C9CEFF] px-3 sm:px-3.5 text-[12px] font-medium transition-colors cursor-pointer"
                    title="Expand to full page"
                  >
                    <Maximize2 size={13} />
                    <span className="hidden sm:inline">Expand to page</span>
                  </button>
                  <button
                    type="button"
                    onClick={closeDetail}
                    className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-[#F3F1EC] hover:bg-[#2236F0] hover:text-white dark:bg-[#1E1E22] dark:hover:bg-[#C9CEFF] dark:hover:text-[#0F0F10] transition-colors cursor-pointer"
                    aria-label="Close detail popup"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>

              {/* Scrollable Article Content */}
              <div
                ref={scrollRef}
                className="flex-1 min-h-0 overflow-y-auto overscroll-contain"
              >
                <DetailArticle
                  key={activeHref}
                  {...articleProps}
                  embedded
                  onNavigateHref={openDetail}
                />
              </div>
            </div>
          </div>,
          document.body
        )}
    </DetailPopupContext.Provider>
  )
}
