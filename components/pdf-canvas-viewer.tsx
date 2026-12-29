'use client'

import React, { useCallback, useEffect, useRef, useState } from 'react'
import {
  ChevronLeft,
  ChevronRight,
  Loader2,
  Minus,
  Plus,
  RotateCcw,
  AlertCircle,
} from 'lucide-react'

interface PdfCanvasViewerProps {
  url: string
  title: string
}

interface RenderedPageSize {
  width: number
  height: number
}

export function PdfCanvasViewer({ url, title }: PdfCanvasViewerProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const canvasRefs = useRef<Array<HTMLCanvasElement | null>>([])
  const pdfDocRef = useRef<any>(null)

  const [numPages, setNumPages] = useState(0)
  const [currentPage, setCurrentPage] = useState(1)
  const [zoom, setZoom] = useState(1)
  const [loading, setLoading] = useState(true)
  const [rendering, setRendering] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [baseWidth, setBaseWidth] = useState(760)
  const [pageSizes, setPageSizes] = useState<RenderedPageSize[]>([])

  /* Measure container width for responsive fit-to-width rendering */
  useEffect(() => {
    const el = scrollContainerRef.current
    if (!el) return
    const update = () => {
      const avail = Math.max(el.clientWidth - 36, 260)
      setBaseWidth(Math.min(avail, 1020))
    }
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  /* Load PDF document with pdfjs-dist into memory (never invokes browser PDF plugin / Adobe) */
  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)
    setNumPages(0)
    setCurrentPage(1)
    setPageSizes([])
    canvasRefs.current = []

    const load = async () => {
      try {
        const pdfjsLib: any = await import('pdfjs-dist')
        pdfjsLib.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs'

        const res = await fetch(url, { cache: 'force-cache' })
        if (!res.ok) {
          throw new Error(`Document unavailable (${res.status})`)
        }
        const buffer = await res.arrayBuffer()
        const loadingTask = pdfjsLib.getDocument({
          data: new Uint8Array(buffer),
          disableAutoFetch: false,
          disableStream: false,
        })
        const doc = await loadingTask.promise
        if (cancelled) {
          doc.destroy?.()
          return
        }
        pdfDocRef.current = doc
        setNumPages(doc.numPages)
        setLoading(false)
      } catch (err) {
        if (!cancelled) {
          console.error('PDF render error:', err)
          setError(
            err instanceof Error
              ? err.message
              : 'Could not load document preview.'
          )
          setLoading(false)
        }
      }
    }

    load()

    return () => {
      cancelled = true
      pdfDocRef.current?.destroy?.()
      pdfDocRef.current = null
    }
  }, [url])

  /* Render all pages onto HiDPI canvases whenever doc, width, or zoom changes */
  useEffect(() => {
    const doc = pdfDocRef.current
    if (!doc || numPages === 0 || loading) return

    let cancelled = false
    const renderTasks: any[] = []

    const renderAll = async () => {
      setRendering(true)
      const dpr = Math.min(window.devicePixelRatio || 1, 2.25)
      const sizes: RenderedPageSize[] = []

      for (let pageNum = 1; pageNum <= numPages; pageNum++) {
        if (cancelled) break
        const page = await doc.getPage(pageNum)
        const unscaled = page.getViewport({ scale: 1 })
        const targetCssWidth = Math.max(240, baseWidth * zoom)
        const scale = targetCssWidth / unscaled.width
        const viewport = page.getViewport({ scale })
        const canvas = canvasRefs.current[pageNum - 1]
        if (!canvas || cancelled) continue

        const cssW = Math.round(viewport.width)
        const cssH = Math.round(viewport.height)
        sizes.push({ width: cssW, height: cssH })

        canvas.width = Math.round(viewport.width * dpr)
        canvas.height = Math.round(viewport.height * dpr)
        canvas.style.width = `${cssW}px`
        canvas.style.height = `${cssH}px`

        const ctx = canvas.getContext('2d', { alpha: false })
        if (!ctx) continue
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
        ctx.fillStyle = '#FFFFFF'
        ctx.fillRect(0, 0, cssW, cssH)

        const task = page.render({ canvasContext: ctx, viewport })
        renderTasks.push(task)
        try {
          await task.promise
        } catch (err: any) {
          if (err?.name !== 'RenderingCancelledException') {
            console.error(`Page ${pageNum} render error:`, err)
          }
        }
      }

      if (!cancelled) {
        setPageSizes(sizes)
        setRendering(false)
      }
    }

    renderAll()

    return () => {
      cancelled = true
      renderTasks.forEach((t) => {
        try {
          t.cancel?.()
        } catch {
          // ignore cancelled render task
        }
      })
    }
  }, [numPages, baseWidth, zoom, loading])

  /* Track current visible page on scroll */
  const handleScroll = useCallback(() => {
    const container = scrollContainerRef.current
    if (!container || numPages <= 1) return
    const midpoint = container.scrollTop + container.clientHeight * 0.42
    let active = 1
    for (let i = 0; i < numPages; i++) {
      const el = canvasRefs.current[i]?.parentElement
      if (!el) continue
      if (el.offsetTop <= midpoint) {
        active = i + 1
      }
    }
    setCurrentPage(active)
  }, [numPages])

  const jumpToPage = (pageNum: number) => {
    const clamped = Math.max(1, Math.min(numPages, pageNum))
    const el = canvasRefs.current[clamped - 1]?.parentElement
    if (el && scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({
        top: el.offsetTop - 16,
        behavior: 'smooth',
      })
      setCurrentPage(clamped)
    }
  }

  return (
    <div
      className="flex h-full w-full flex-col select-none"
      onContextMenu={(e) => e.preventDefault()}
      style={{ WebkitTouchCallout: 'none' }}
    >
      {/* Clean native web toolbar — NO download, NO open, NO print */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-[#E0DCD2] dark:border-[#242429] bg-[#FAF9F6] dark:bg-[#18181B] px-3 sm:px-4 py-2">
        {/* Page navigation */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => jumpToPage(currentPage - 1)}
            disabled={currentPage <= 1 || loading || numPages === 0}
            className="flex h-7 w-7 items-center justify-center rounded-full bg-[#ECE8DF] hover:bg-[#DDD8CC] dark:bg-[#242429] dark:hover:bg-[#2F2F37] disabled:opacity-35 transition-colors cursor-pointer disabled:cursor-not-allowed"
            aria-label="Previous page"
          >
            <ChevronLeft size={14} />
          </button>
          <span className="min-w-[54px] text-center font-mono text-[11px] font-medium text-foreground">
            {numPages > 0 ? `${currentPage} / ${numPages}` : '— / —'}
          </span>
          <button
            type="button"
            onClick={() => jumpToPage(currentPage + 1)}
            disabled={currentPage >= numPages || loading || numPages === 0}
            className="flex h-7 w-7 items-center justify-center rounded-full bg-[#ECE8DF] hover:bg-[#DDD8CC] dark:bg-[#242429] dark:hover:bg-[#2F2F37] disabled:opacity-35 transition-colors cursor-pointer disabled:cursor-not-allowed"
            aria-label="Next page"
          >
            <ChevronRight size={14} />
          </button>
        </div>

        {/* Zoom controls */}
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.6, +(z - 0.15).toFixed(2)))}
            disabled={zoom <= 0.6 || loading}
            className="flex h-7 w-7 items-center justify-center rounded-full bg-[#ECE8DF] hover:bg-[#DDD8CC] dark:bg-[#242429] dark:hover:bg-[#2F2F37] disabled:opacity-35 transition-colors cursor-pointer"
            aria-label="Zoom out"
          >
            <Minus size={13} />
          </button>
          <span className="min-w-[46px] text-center font-mono text-[11px] text-[#5E5B55] dark:text-[#A9A7A1]">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(2, +(z + 0.15).toFixed(2)))}
            disabled={zoom >= 2 || loading}
            className="flex h-7 w-7 items-center justify-center rounded-full bg-[#ECE8DF] hover:bg-[#DDD8CC] dark:bg-[#242429] dark:hover:bg-[#2F2F37] disabled:opacity-35 transition-colors cursor-pointer"
            aria-label="Zoom in"
          >
            <Plus size={13} />
          </button>
          {zoom !== 1 && (
            <button
              type="button"
              onClick={() => setZoom(1)}
              className="ml-0.5 inline-flex h-7 items-center gap-1 rounded-full bg-[#ECE8DF] hover:bg-[#DDD8CC] dark:bg-[#242429] dark:hover:bg-[#2F2F37] px-2.5 font-mono text-[10px] transition-colors cursor-pointer"
              title="Reset fit width"
            >
              <RotateCcw size={11} />
              <span>Fit</span>
            </button>
          )}
        </div>
      </div>

      {/* Scrollable Canvas Stage */}
      <div
        ref={scrollContainerRef}
        onScroll={handleScroll}
        className="relative flex-1 min-h-0 overflow-auto bg-[#E8E4DA] dark:bg-[#0D0D10] p-4 sm:p-6"
      >
        {loading && (
          <div className="flex h-full min-h-[260px] flex-col items-center justify-center gap-3 text-[#5E5B55] dark:text-[#A9A7A1]">
            <Loader2 size={24} className="animate-spin text-[#2236F0] dark:text-[#C9CEFF]" />
            <p className="font-mono text-[11.5px] uppercase tracking-[0.04em]">
              Rendering document preview...
            </p>
          </div>
        )}

        {error && !loading && (
          <div className="flex h-full min-h-[260px] flex-col items-center justify-center gap-3 px-6 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white dark:bg-[#18181B] text-[#C25447]">
              <AlertCircle size={22} />
            </div>
            <p className="text-[14.5px] font-semibold text-foreground">
              Preview unavailable
            </p>
            <p className="max-w-xs text-[12.5px] text-[#5E5B55] dark:text-[#A9A7A1]">
              {error}
            </p>
          </div>
        )}

        {!loading && !error && numPages > 0 && (
          <div className="mx-auto flex w-fit min-w-full flex-col items-center gap-5">
            {Array.from({ length: numPages }, (_, i) => (
              <div
                key={`page-${i + 1}`}
                className="relative overflow-hidden rounded-[8px] sm:rounded-[10px] bg-white shadow-[0_14px_40px_-14px_rgba(0,0,0,0.32)] ring-1 ring-black/6 dark:ring-white/10"
              >
                <canvas
                  ref={(el) => {
                    canvasRefs.current[i] = el
                  }}
                  aria-label={`${title} — page ${i + 1}`}
                  className="block pointer-events-none select-none"
                  draggable={false}
                />

                {/* Silent transparent protective shield — blocks drag/save without visible text */}
                <div
                  aria-hidden="true"
                  className="pointer-events-auto absolute inset-0"
                  onContextMenu={(e) => e.preventDefault()}
                  onDragStart={(e) => e.preventDefault()}
                />

                {pageSizes[i] && numPages > 1 && (
                  <span className="pointer-events-none absolute bottom-2.5 right-3 rounded-full bg-[#0F0F10]/65 px-2 py-0.5 font-mono text-[9.5px] text-[#F3F1EC]">
                    {i + 1} / {numPages}
                  </span>
                )}
              </div>
            ))}
          </div>
        )}

        {rendering && !loading && (
          <div className="pointer-events-none fixed bottom-6 left-1/2 -translate-x-1/2 rounded-full bg-[#0F0F10]/80 px-3 py-1 font-mono text-[10px] text-[#F3F1EC]">
            Sharpening page...
          </div>
        )}
      </div>
    </div>
  )
}
