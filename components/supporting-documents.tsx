'use client'

import React, { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  FileText,
  Link as LinkIcon,
  Maximize2,
  Minimize2,
  X,
  Youtube,
} from 'lucide-react'
import { PdfCanvasViewer } from '@/components/pdf-canvas-viewer'
import { ArticleSnapshotCards } from '@/components/article-snapshot-cards'
import { cn } from '@/lib/utils'
import type { SupportingDocument } from '@/data/portfolio'

interface SupportingDocumentsProps {
  documents: SupportingDocument[]
  title?: string
}

function safeUrl(raw: string) {
  try {
    return encodeURI(decodeURI(raw))
  } catch {
    return encodeURI(raw)
  }
}

export function SupportingDocuments({
  documents,
  title = 'Supporting Documents',
}: SupportingDocumentsProps) {
  const [selectedDoc, setSelectedDoc] = useState<SupportingDocument | null>(null)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!selectedDoc) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedDoc(null)
        setIsFullscreen(false)
        return
      }
      /* Block common save / print shortcuts while viewing protected PDFs */
      if (
        selectedDoc.type === 'pdf' &&
        (e.metaKey || e.ctrlKey) &&
        ['s', 'p', 'u'].includes(e.key.toLowerCase())
      ) {
        e.preventDefault()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [selectedDoc])

  if (!documents || documents.length === 0) return null

  const getYoutubeEmbedUrl = (url: string) => {
    const videoId = url.includes('youtu.be')
      ? url.split('youtu.be/')[1]?.split('?')[0]
      : url.split('v=')[1]?.split('&')[0]
    return `https://www.youtube.com/embed/${videoId}`
  }

  const handleDocumentClick = (doc: SupportingDocument) => {
    if (doc.type === 'link' || doc.type === 'external') {
      window.open(doc.url, '_blank', 'noopener,noreferrer')
      return
    }
    setIsFullscreen(false)
    setSelectedDoc(doc)
  }

  const closeModal = () => {
    setSelectedDoc(null)
    setIsFullscreen(false)
  }

  const encodedDocUrl = selectedDoc ? safeUrl(selectedDoc.url) : ''
  const mediaDocs = documents.filter((d) => d.type === 'pdf' || d.type === 'youtube')
  const articleDocs = documents.filter((d) => d.type === 'link' || d.type === 'external')

  return (
    <>
      {/* Supporting Documents List + Rich Article Snapshots */}
      <div className="rounded-[20px] bg-[#F3F1EC] dark:bg-[#151518] p-4 sm:p-5 space-y-4">
        <h4 className="font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.04em] text-[#5E5B55] dark:text-[#A9A7A1] flex items-center gap-2">
          <FileText size={14} className="text-[#2236F0] dark:text-[#C9CEFF]" />
          {title}
        </h4>

        {mediaDocs.length > 0 && (
          <div className="space-y-2">
            {mediaDocs.map((doc) => (
              <button
                key={doc.id}
                type="button"
                onClick={() => handleDocumentClick(doc)}
                className={cn(
                  'w-full flex items-center gap-3 px-3.5 sm:px-4 py-3 rounded-[14px]',
                  'bg-white dark:bg-[#1E1E22]',
                  'hover:bg-[#E8EBFF] dark:hover:bg-[#25252C]',
                  'transition-colors duration-150 group text-left cursor-pointer'
                )}
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-[#F3F1EC] dark:bg-[#0F0F10]">
                  {doc.type === 'pdf' && (
                    <FileText size={16} className="text-[#C25447] dark:text-[#E68275]" />
                  )}
                  {doc.type === 'youtube' && (
                    <Youtube size={16} className="text-[#C25447] dark:text-[#E68275]" />
                  )}
                </span>

                <div className="flex-1 min-w-0">
                  <p className="text-[13.5px] sm:text-sm font-semibold text-foreground truncate group-hover:text-[#2236F0] dark:group-hover:text-[#C9CEFF] transition-colors">
                    {doc.title}
                  </p>
                  <p className="font-mono text-[10px] text-[#5E5B55] dark:text-[#A9A7A1] mt-0.5 uppercase tracking-[0.03em]">
                    {doc.type === 'pdf' && 'PDF Document'}
                    {doc.type === 'youtube' && 'YouTube Video'}
                  </p>
                </div>

                <span className="shrink-0 rounded-full bg-[#F3F1EC] dark:bg-[#0F0F10] group-hover:bg-[#2236F0] group-hover:text-white dark:group-hover:bg-[#C9CEFF] dark:group-hover:text-[#0F0F10] px-3 py-1 font-mono text-[10.5px] font-medium transition-colors">
                  {doc.type === 'youtube' ? 'Watch' : 'View'}
                </span>
              </button>
            ))}
          </div>
        )}

        {articleDocs.length > 0 && (
          <div className={cn(mediaDocs.length > 0 && 'pt-3 border-t border-[#E5E1D8] dark:border-[#242429] space-y-2.5')}>
            {mediaDocs.length > 0 && (
              <p className="font-mono text-[9.5px] uppercase tracking-[0.06em] text-[#5E5B55] dark:text-[#A9A7A1]">
                Articles &amp; External References
              </p>
            )}
            <ArticleSnapshotCards
              items={articleDocs.map((d) => ({
                id: d.id,
                title: d.title,
                url: d.url,
                source: d.source,
                excerpt: d.excerpt,
                thumbnail: d.thumbnail,
                publishedAt: d.publishedAt,
              }))}
            />
          </div>
        )}
      </div>

      {/* NATIVE IN-WEB PORTAL MODAL — NO Adobe plugin, NO external redirect, NO download */}
      {mounted &&
        selectedDoc &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={selectedDoc.title}
            className={cn(
              'fixed inset-0 z-[100] flex items-center justify-center bg-black/84 animate-fade-in select-none',
              isFullscreen ? 'p-0' : 'p-2.5 sm:p-5'
            )}
            onClick={closeModal}
            onContextMenu={(e) => e.preventDefault()}
          >
            <div
              className={cn(
                'flex flex-col overflow-hidden bg-white text-[#0F0F10] dark:bg-[#151518] dark:text-[#F3F1EC] shadow-2xl ring-1 ring-black/10 dark:ring-white/10 animate-modal-pop',
                isFullscreen
                  ? 'h-full w-full rounded-none'
                  : 'h-[90svh] w-full max-w-5xl rounded-[20px] sm:rounded-[26px]'
              )}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Clean Header — ONLY fullscreen & close (no Download / Open) */}
              <div className="flex shrink-0 items-center justify-between gap-3 border-b border-[#E5E1D8] dark:border-[#242429] px-3.5 sm:px-5 py-3">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] bg-[#F3F1EC] dark:bg-[#1E1E22] text-[#2236F0] dark:text-[#C9CEFF]">
                    {selectedDoc.type === 'youtube' ? (
                      <Youtube size={15} />
                    ) : (
                      <FileText size={15} />
                    )}
                  </span>
                  <div className="min-w-0">
                    <h3 className="truncate text-[13.5px] sm:text-[15px] font-semibold leading-tight">
                      {selectedDoc.title}
                    </h3>
                    <p className="font-mono text-[9.5px] uppercase tracking-[0.04em] text-[#5E5B55] dark:text-[#A9A7A1]">
                      {selectedDoc.type === 'pdf'
                        ? 'PDF Preview'
                        : 'Video Player'}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setIsFullscreen((v) => !v)}
                    className="hidden sm:inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#F3F1EC] hover:bg-[#E7E3DA] dark:bg-[#1E1E22] dark:hover:bg-[#2A2A30] transition-colors cursor-pointer"
                    aria-label={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
                  >
                    {isFullscreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
                  </button>

                  <button
                    type="button"
                    onClick={closeModal}
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F3F1EC] hover:bg-[#2236F0] hover:text-white dark:bg-[#1E1E22] dark:hover:bg-[#C9CEFF] dark:hover:text-[#0F0F10] transition-colors cursor-pointer"
                    aria-label="Close document viewer"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>

              {/* Body */}
              <div className="relative flex-1 min-h-0 overflow-hidden bg-[#EAE6DD] dark:bg-[#0F0F10]">
                {selectedDoc.type === 'pdf' && (
                  <PdfCanvasViewer url={encodedDocUrl} title={selectedDoc.title} />
                )}

                {selectedDoc.type === 'youtube' && (
                  <div className="flex h-full w-full items-center justify-center p-4 sm:p-8">
                    <div className="w-full max-w-4xl aspect-video overflow-hidden rounded-[18px] bg-black shadow-2xl">
                      <iframe
                        src={getYoutubeEmbedUrl(selectedDoc.url)}
                        title={selectedDoc.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="h-full w-full border-0"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  )
}
