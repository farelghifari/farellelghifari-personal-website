'use client'

import React, { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  Download,
  ExternalLink,
  FileText,
  Link as LinkIcon,
  Maximize2,
  Minimize2,
  X,
  Youtube,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import type { SupportingDocument } from '@/data/portfolio'

interface SupportingDocumentsProps {
  documents: SupportingDocument[]
  title?: string
}

function safeUrl(raw: string) {
  try {
    // Avoid double-encoding already encoded URLs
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

  return (
    <>
      {/* Supporting Documents List */}
      <div className="rounded-[20px] bg-[#F3F1EC] dark:bg-[#151518] p-4 sm:p-5">
        <h4 className="font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.04em] text-[#5E5B55] dark:text-[#A9A7A1] mb-3.5 flex items-center gap-2">
          <FileText size={14} className="text-[#2236F0] dark:text-[#C9CEFF]" />
          {title}
        </h4>

        <div className="space-y-2">
          {documents.map((doc) => (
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
                {(doc.type === 'link' || doc.type === 'external') && (
                  <LinkIcon size={16} className="text-[#2236F0] dark:text-[#C9CEFF]" />
                )}
              </span>

              <div className="flex-1 min-w-0">
                <p className="text-[13.5px] sm:text-sm font-semibold text-foreground truncate group-hover:text-[#2236F0] dark:group-hover:text-[#C9CEFF] transition-colors">
                  {doc.title}
                </p>
                <p className="font-mono text-[10px] text-[#5E5B55] dark:text-[#A9A7A1] mt-0.5 uppercase tracking-[0.03em]">
                  {doc.type === 'pdf' && 'PDF Document'}
                  {doc.type === 'youtube' && 'YouTube Video'}
                  {(doc.type === 'link' || doc.type === 'external') && 'External Link'}
                </p>
              </div>

              <span className="shrink-0 rounded-full bg-[#F3F1EC] dark:bg-[#0F0F10] group-hover:bg-[#2236F0] group-hover:text-white dark:group-hover:bg-[#C9CEFF] dark:group-hover:text-[#0F0F10] px-3 py-1 font-mono text-[10.5px] font-medium transition-colors">
                {doc.type === 'youtube' ? 'Watch' : 'View'}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* PORTAL MODAL — never clipped by card overflow/transform */}
      {mounted &&
        selectedDoc &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={selectedDoc.title}
            className={cn(
              'fixed inset-0 z-[100] flex items-center justify-center bg-black/82 animate-fade-in',
              isFullscreen ? 'p-0' : 'p-2.5 sm:p-6'
            )}
            onClick={closeModal}
          >
            <div
              className={cn(
                'flex flex-col overflow-hidden bg-white text-[#0F0F10] dark:bg-[#151518] dark:text-[#F3F1EC] shadow-2xl ring-1 ring-black/10 dark:ring-white/10 animate-modal-pop',
                isFullscreen
                  ? 'h-full w-full rounded-none'
                  : 'h-[88svh] w-full max-w-5xl rounded-[20px] sm:rounded-[26px]'
              )}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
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
                      {selectedDoc.type === 'pdf' ? 'PDF Viewer' : 'Video Player'}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  {selectedDoc.type === 'pdf' && (
                    <>
                      <a
                        href={encodedDocUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-8 items-center gap-1.5 rounded-full bg-[#F3F1EC] hover:bg-[#E7E3DA] dark:bg-[#1E1E22] dark:hover:bg-[#2A2A30] px-3 text-[12px] font-medium transition-colors"
                        title="Open PDF in new tab"
                      >
                        <ExternalLink size={13} />
                        <span className="hidden sm:inline">Open</span>
                      </a>
                      <a
                        href={encodedDocUrl}
                        download
                        className="inline-flex h-8 items-center gap-1.5 rounded-full bg-[#0F0F10] text-[#F3F1EC] hover:bg-[#2236F0] dark:bg-[#F3F1EC] dark:text-[#0F0F10] dark:hover:bg-[#E7E3DA] px-3 text-[12px] font-semibold transition-colors"
                        title="Download PDF"
                      >
                        <Download size={13} />
                        <span className="hidden sm:inline">Download</span>
                      </a>
                    </>
                  )}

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
              <div className="relative flex-1 min-h-0 bg-[#EAE6DD] dark:bg-[#0F0F10]">
                {selectedDoc.type === 'pdf' && (
                  <object
                    data={`${encodedDocUrl}#view=FitH`}
                    type="application/pdf"
                    className="h-full w-full bg-white"
                    aria-label={selectedDoc.title}
                  >
                    {/* Clean fallback for browsers that cannot embed multi-page PDFs inline */}
                    <div className="flex h-full w-full flex-col items-center justify-center gap-4 p-6 text-center bg-[#F3F1EC] dark:bg-[#0F0F10]">
                      <div className="flex h-14 w-14 items-center justify-center rounded-[18px] bg-white dark:bg-[#18181B] text-[#2236F0] dark:text-[#C9CEFF]">
                        <FileText size={26} />
                      </div>
                      <div className="space-y-1 max-w-sm">
                        <p className="text-[15px] font-semibold">{selectedDoc.title}</p>
                        <p className="text-[13px] text-[#5E5B55] dark:text-[#A9A7A1]">
                          Inline PDF preview is not supported on this browser. Open or download the file to read all pages.
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center justify-center gap-2.5">
                        <a
                          href={encodedDocUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#0F0F10] text-[#F3F1EC] dark:bg-[#F3F1EC] dark:text-[#0F0F10] px-5 text-[13.5px] font-semibold"
                        >
                          <ExternalLink size={14} />
                          <span>Open PDF</span>
                        </a>
                        <a
                          href={encodedDocUrl}
                          download
                          className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-white text-[#0F0F10] dark:bg-[#18181B] dark:text-[#F3F1EC] px-5 text-[13.5px] font-medium"
                        >
                          <Download size={14} />
                          <span>Download</span>
                        </a>
                      </div>
                    </div>
                  </object>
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

              {/* Mobile helper footer */}
              {selectedDoc.type === 'pdf' && (
                <div className="flex sm:hidden shrink-0 items-center justify-between gap-2 border-t border-[#E5E1D8] dark:border-[#242429] px-3.5 py-2 font-mono text-[10px] text-[#5E5B55] dark:text-[#A9A7A1]">
                  <span>Multi-page PDF?</span>
                  <a
                    href={encodedDocUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#2236F0] dark:text-[#C9CEFF] underline underline-offset-2"
                  >
                    Open full viewer ↗
                  </a>
                </div>
              )}
            </div>
          </div>,
          document.body
        )}
    </>
  )
}
