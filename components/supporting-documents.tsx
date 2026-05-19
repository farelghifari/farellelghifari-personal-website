'use client'

import React, { useState } from 'react'
import { FileText, Youtube, X, Link as LinkIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { SupportingDocument } from '@/data/portfolio'

interface SupportingDocumentsProps {
  documents: SupportingDocument[]
  title?: string
}

export function SupportingDocuments({
  documents,
  title = 'Supporting Documents'
}: SupportingDocumentsProps) {

  const [selectedDoc, setSelectedDoc] = useState<SupportingDocument | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [zoom, setZoom] = useState(1)

  if (!documents || documents.length === 0) return null

  const getYoutubeEmbedUrl = (url: string) => {
    const videoId = url.includes('youtu.be')
      ? url.split('youtu.be/')[1]?.split('?')[0]
      : url.split('v=')[1]?.split('&')[0]

    return `https://www.youtube.com/embed/${videoId}`
  }

  const handleDocumentClick = (doc: SupportingDocument) => {

    if (doc.type === 'link' || doc.type === 'external') {
      window.open(doc.url, '_blank')
      return
    }

    setZoom(1)
    setSelectedDoc(doc)
    setIsModalOpen(true)
  }

  return (
    <>
      {/* Supporting Documents */}
      <div className="rounded-2xl border border-border bg-card/40 backdrop-blur-xl p-5 shadow-sm">

        <h4 className="text-xs font-bold uppercase tracking-wider text-foreground/50 mb-4 flex items-center gap-2">
          <FileText size={16} className="text-primary" />
          {title}
        </h4>

        <div className="space-y-2.5">

          {documents.map((doc) => (
            <button
              key={doc.id}
              onClick={() => handleDocumentClick(doc)}
              className={cn(
                'w-full flex items-center gap-3 px-4 py-3 rounded-xl',
                'bg-background/40 border border-border/50',
                'hover:bg-primary/10 hover:border-primary/30 hover:shadow-md hover:shadow-primary/5',
                'transition-all duration-200 group text-left'
              )}
            >

              {doc.type === 'pdf' && (
                <FileText size={18} className="text-red-500 flex-shrink-0" />
              )}

              {doc.type === 'youtube' && (
                <Youtube size={18} className="text-red-600 flex-shrink-0" />
              )}

              {(doc.type === 'link' || doc.type === 'external') && (
                <LinkIcon size={18} className="text-primary flex-shrink-0" />
              )}

              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-foreground truncate group-hover:text-primary transition-colors">
                  {doc.title}
                </p>

                <p className="text-[11px] text-foreground/50 mt-0.5">
                  {doc.type === 'pdf' && 'PDF Document'}
                  {doc.type === 'youtube' && 'YouTube Video'}
                  {(doc.type === 'link' || doc.type === 'external') && 'External Article'}
                </p>
              </div>

              <span className="text-xs font-bold text-primary opacity-70 group-hover:opacity-100 transition-opacity">
                {doc.type === 'youtube' ? 'Watch' : 'View'}
              </span>

            </button>
          ))}

        </div>
      </div>

      {/* MODAL */}
      {isModalOpen && selectedDoc && (

        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-md z-50 flex items-center justify-center p-4"
          onClick={() => setIsModalOpen(false)}
        >

          <div
            className="bg-background/95 backdrop-blur-2xl rounded-2xl border border-border w-[1000px] max-h-[90vh] overflow-hidden flex flex-col shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >

            {/* HEADER */}
            <div className="flex items-center justify-between p-4 border-b border-border">

              <h3 className="text-base font-bold text-foreground truncate max-w-[50%]">
                {selectedDoc.title}
              </h3>

              <div className="flex items-center gap-2">

                <button
                  onClick={() => setZoom((z) => Math.max(0.5, z - 0.1))}
                  className="w-8 h-8 flex items-center justify-center text-sm border border-border rounded-lg bg-background hover:bg-foreground/5 transition-colors font-bold"
                >
                  -
                </button>

                <span className="text-xs font-semibold w-12 text-center">
                  {Math.round(zoom * 100)}%
                </span>

                <button
                  onClick={() => setZoom((z) => Math.min(3, z + 0.1))}
                  className="w-8 h-8 flex items-center justify-center text-sm border border-border rounded-lg bg-background hover:bg-foreground/5 transition-colors font-bold"
                >
                  +
                </button>

                <div className="w-px h-6 bg-border mx-1" />

                <button
                  onClick={() => setIsModalOpen(false)}
                  className="p-2 hover:bg-primary/10 rounded-lg transition-colors text-foreground/70 hover:text-foreground"
                >
                  <X size={20} />
                </button>

              </div>
            </div>

            {/* CONTENT */}
            <div className="flex-1 overflow-auto bg-background/50">

              {/* PDF */}
              {selectedDoc.type === 'pdf' && (
                <div className="overflow-auto flex justify-center p-4">

                  <div
                    style={{
                      transform: `scale(${zoom})`,
                      transformOrigin: 'top center'
                    }}
                    className="transition-transform"
                  >
                    <iframe
                      src={`${selectedDoc.url}#toolbar=0`}
                      className="w-[900px] h-[1100px] border border-border/80 rounded-xl bg-white"
                      title={selectedDoc.title}
                    />
                  </div>

                </div>
              )}

              {/* YOUTUBE */}
              {selectedDoc.type === 'youtube' && (
                <div className="w-full h-full flex items-center justify-center p-6">
                  <div className="w-full max-w-4xl aspect-video shadow-2xl rounded-xl overflow-hidden border border-border">
                    <iframe
                      width="100%"
                      height="100%"
                      src={getYoutubeEmbedUrl(selectedDoc.url)}
                      title={selectedDoc.title}
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full"
                    />
                  </div>
                </div>
              )}

            </div>

          </div>

        </div>
      )}

    </>
  )
}