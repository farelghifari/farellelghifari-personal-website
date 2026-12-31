'use client'

import React, { useEffect, useMemo, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileText,
  Maximize2,
  X,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { NestedAccordionSection } from './nested-accordion-section'
import { SkillsSection } from './skills-section'
import { SupportingDocuments } from './supporting-documents'
import { useDetailPopup } from './detail-popup-modal'
import type { SupportingDocument } from '@/data/portfolio'

interface VolunteeringItem {
  id: string
  organization: string
  role: string
  description: string
  impact: string[]
  tags: string[]
  images?: string[]
  imageTitles?: string[]
  supportingDocuments?: SupportingDocument[]
}

interface AchievementItem {
  id: string
  title: string
  date: string
  category: string
  description: string
  details: string[]
  tags: string[]
  images?: string[]
  imageTitles?: string[]
  supportingDocuments?: SupportingDocument[]
  externalLink?: string
}

interface AccordionItemProps {
  id: string
  title: string
  subtitle?: string
  logo?: string
  summary: string
  details?: string[]
  responsibilities?: string[]
  tags?: string[]
  images?: string[]
  imageTitles?: string[]
  startDate?: string
  endDate?: string
  volunteering?: VolunteeringItem[]
  achievements?: any[]
  skills?: string[]
  supportingDocuments?: SupportingDocument[]
  isPlaceholder?: boolean
  detailLink?: string
  category?: string
  variants?: any
  isOpen?: boolean
  onToggle?: () => void
}

type TabKey = 'overview' | 'highlights' | 'evidence'

export function AccordionItem({
  id,
  title,
  subtitle,
  logo,
  summary,
  details = [],
  responsibilities = [],
  tags = [],
  images = [],
  imageTitles = [],
  startDate,
  endDate,
  volunteering = [],
  achievements = [],
  skills = [],
  supportingDocuments = [],
  detailLink,
  category,
  isOpen,
  onToggle,
}: AccordionItemProps) {
  const { openDetail } = useDetailPopup()
  const [internalOpen, setInternalOpen] = useState(false)
  const isExpanded = isOpen !== undefined ? isOpen : internalOpen
  const toggle = onToggle || (() => setInternalOpen((v) => !v))

  const [activeTab, setActiveTab] = useState<TabKey>('overview')
  const [imageIndex, setImageIndex] = useState(0)
  const [viewerOpen, setViewerOpen] = useState(false)
  const [imageError, setImageError] = useState(false)

  const ref = useRef<HTMLDivElement>(null)

  const dateRange =
    startDate && endDate ? `${startDate} — ${endDate}` : startDate || null

  const allKeyPoints = useMemo(
    () =>
      [
        ...details,
        ...responsibilities,
        ...(category !== 'education' ? achievements : []),
      ].filter((p) => p && (typeof p === 'string' || p.title)),
    [details, responsibilities, achievements, category]
  )

  const hasHighlights =
    allKeyPoints.length > 0 ||
    volunteering.length > 0 ||
    (category === 'education' && achievements.length > 0)

  const hasEvidence = images.length > 0 || supportingDocuments.length > 0

  const tabs = useMemo(() => {
    const list: { key: TabKey; label: string; count?: number }[] = [
      { key: 'overview', label: 'Overview' },
    ]
    if (hasHighlights) {
      const count =
        allKeyPoints.length +
        volunteering.length +
        (category === 'education' ? achievements.length : 0)
      list.push({ key: 'highlights', label: 'Highlights', count })
    }
    if (hasEvidence) {
      list.push({
        key: 'evidence',
        label: 'Evidence',
        count: images.length + supportingDocuments.length,
      })
    }
    return list
  }, [
    hasHighlights,
    hasEvidence,
    allKeyPoints.length,
    volunteering.length,
    category,
    achievements.length,
    images.length,
    supportingDocuments.length,
  ])

  /* Gentle scroll only if card header is hidden behind fixed navbar */
  useEffect(() => {
    if (!isExpanded || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    if (rect.top < 84) {
      window.scrollTo({
        top: window.scrollY + rect.top - 92,
        behavior: 'smooth',
      })
    }
  }, [isExpanded])

  /* Escape key closes fullscreen viewer */
  useEffect(() => {
    if (!viewerOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setViewerOpen(false)
      if (e.key === 'ArrowRight' && images.length > 1) {
        setImageIndex((p) => (p + 1) % images.length)
      }
      if (e.key === 'ArrowLeft' && images.length > 1) {
        setImageIndex((p) => (p === 0 ? images.length - 1 : p - 1))
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [viewerOpen, images.length])

  const currentImage = images[imageIndex] || null
  const nextImage = () => setImageIndex((prev) => (prev + 1) % images.length)
  const prevImage = () =>
    setImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))

  const dedicatedHref = detailLink || (category && id ? `/${category}/${id}` : null)

  return (
    <>
      <div
        ref={ref}
        className={cn(
          'rounded-[22px] sm:rounded-[26px] bg-white dark:bg-[#18181B] overflow-hidden transition-colors duration-200',
          isExpanded
            ? 'ring-1 ring-[#2236F0]/35 dark:ring-[#C9CEFF]/30'
            : 'hover:bg-[#FAF9F6] dark:hover:bg-[#1E1E22]'
        )}
      >
        {/* COMPACT HORIZONTAL HEADER (comfortable on mobile!) */}
        <button
          type="button"
          onClick={() => toggle()}
          aria-expanded={isExpanded}
          className={cn(
            'group w-full px-4 py-3.5 sm:px-6 sm:py-5 text-left transition-colors duration-150 cursor-pointer',
            isExpanded && 'border-b border-[#E5E1D8] dark:border-[#242429]'
          )}
        >
          <div className="flex items-center gap-3 sm:gap-4 w-full">
            {/* Logo tile */}
            <div className="relative h-11 w-11 sm:h-14 sm:w-14 shrink-0 overflow-hidden rounded-[13px] sm:rounded-[16px] bg-[#F3F1EC] dark:bg-white/95 flex items-center justify-center">
              {logo && !imageError ? (
                <Image
                  src={logo}
                  alt={title}
                  fill
                  className="object-contain p-1.5"
                  onError={() => setImageError(true)}
                  sizes="56px"
                />
              ) : (
                <span className="font-[family-name:var(--font-display)] text-base sm:text-xl font-semibold text-[#2236F0] uppercase">
                  {title?.charAt(0)}
                </span>
              )}
            </div>

            {/* Text block */}
            <div className="flex-1 min-w-0 space-y-0.5 sm:space-y-1">
              <h3
                className={cn(
                  'font-[family-name:var(--font-display)] text-[15px] sm:text-[18px] font-semibold leading-[1.22] tracking-[-0.02em] transition-colors line-clamp-2',
                  isExpanded
                    ? 'text-[#2236F0] dark:text-[#C9CEFF]'
                    : 'text-foreground group-hover:text-[#2236F0] dark:group-hover:text-[#C9CEFF]'
                )}
              >
                {title}
              </h3>

              {subtitle && (
                <p className="text-[12.5px] sm:text-[13.5px] text-[#5E5B55] dark:text-[#A9A7A1] truncate">
                  {subtitle}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 pt-0.5">
                {dateRange && (
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] sm:text-[11px] text-[#5E5B55] dark:text-[#A9A7A1]">
                    <Calendar size={10} className="shrink-0" />
                    <span>{dateRange}</span>
                  </span>
                )}
                {!isExpanded && hasHighlights && (
                  <span className="hidden sm:inline font-mono text-[10px] text-[#2236F0] dark:text-[#C9CEFF]">
                    · {allKeyPoints.length} points
                  </span>
                )}
                {!isExpanded && (() => {
                  const ownArticles = supportingDocuments.filter(
                    (d) => d.type === 'link' || d.type === 'external'
                  ).length
                  const nestedArticles =
                    volunteering.reduce(
                      (acc, v) =>
                        acc +
                        (v.supportingDocuments || []).filter(
                          (d) => d.type === 'link' || d.type === 'external'
                        ).length,
                      0
                    ) +
                    achievements.reduce(
                      (acc, a: AchievementItem) =>
                        acc +
                        (a.supportingDocuments || []).filter(
                          (d) => d.type === 'link' || d.type === 'external'
                        ).length,
                      0
                    )
                  const totalArticles = ownArticles + nestedArticles
                  const ownFiles = images.length + (supportingDocuments.length - ownArticles)
                  return (
                    <>
                      {totalArticles > 0 && (
                        <span className="inline-flex items-center rounded-full bg-[#E8EBFF] dark:bg-[#2236F0]/22 px-2 py-0.5 font-mono text-[9.5px] font-medium text-[#2236F0] dark:text-[#C9CEFF]">
                          {totalArticles} {totalArticles === 1 ? 'article' : 'articles'}
                        </span>
                      )}
                      {ownFiles > 0 && (
                        <span className="hidden sm:inline font-mono text-[10px] text-[#5E5B55] dark:text-[#A9A7A1]">
                          · {ownFiles} {ownFiles === 1 ? 'file' : 'files'}
                        </span>
                      )}
                    </>
                  )
                })()}
              </div>
            </div>

            {/* Chevron pill */}
            <div
              className={cn(
                'flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-full bg-[#F3F1EC] dark:bg-[#0F0F10] text-[#5E5B55] dark:text-[#A9A7A1] transition-all duration-200',
                isExpanded &&
                  'rotate-180 bg-[#2236F0] text-white dark:bg-[#C9CEFF] dark:text-[#0F0F10]'
              )}
            >
              <ChevronDown size={15} />
            </div>
          </div>
        </button>

        {/* EXPANDED CONTENT — interactive tabs prevent endless mobile scrolling! */}
        {isExpanded && (
          <div className="bg-[#FAF9F6] dark:bg-[#131316] p-4 sm:p-6 space-y-4 sm:space-y-5 animate-fade-in">
            {/* Pill Tab Bar */}
            {tabs.length > 1 && (
              <div className="flex flex-nowrap items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
                {tabs.map((tab) => {
                  const active = activeTab === tab.key
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setActiveTab(tab.key)}
                      className={cn(
                        'shrink-0 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12px] sm:text-[13px] font-medium transition-all duration-150 cursor-pointer active:scale-95',
                        active
                          ? 'bg-[#0F0F10] text-[#F3F1EC] dark:bg-[#F3F1EC] dark:text-[#0F0F10]'
                          : 'bg-white text-[#5E5B55] hover:text-[#0F0F10] dark:bg-[#18181B] dark:text-[#A9A7A1] dark:hover:text-[#F3F1EC]'
                      )}
                    >
                      <span>{tab.label}</span>
                      {tab.count !== undefined && (
                        <span
                          className={cn(
                            'rounded-full px-1.5 py-0.2 font-mono text-[10px]',
                            active
                              ? 'bg-white/18 text-[#F3F1EC] dark:bg-black/12 dark:text-[#0F0F10]'
                              : 'bg-[#F3F1EC] text-[#5E5B55] dark:bg-[#0F0F10] dark:text-[#A9A7A1]'
                          )}
                        >
                          {tab.count}
                        </span>
                      )}
                    </button>
                  )
                })}
              </div>
            )}

            {/* TAB 1: OVERVIEW */}
            {activeTab === 'overview' && (
              <div className="space-y-4 animate-fade-in">
                <p className="rounded-[18px] bg-white dark:bg-[#18181B] p-4 sm:p-5 text-[13.5px] sm:text-[15px] leading-[1.6] text-[#35332E] dark:text-[#D9D6CE]">
                  {summary}
                </p>

                {tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-white dark:bg-[#18181B] px-3 py-1 font-mono text-[10.5px] sm:text-[11px] text-[#5E5B55] dark:text-[#A9A7A1]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {skills.length > 0 && (
                  <SkillsSection skills={skills} certificationTitle={title} />
                )}

                {/* Quick jump chips so users can jump straight to highlights/evidence */}
                {(hasHighlights || hasEvidence) && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {hasHighlights && (
                      <button
                        type="button"
                        onClick={() => setActiveTab('highlights')}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#E8EBFF] text-[#2236F0] dark:bg-[#1E1E22] dark:text-[#C9CEFF] px-3.5 py-1.5 text-[12px] font-medium cursor-pointer hover:opacity-90"
                      >
                        <span>View {allKeyPoints.length} highlights</span>
                        <ArrowRight size={13} />
                      </button>
                    )}
                    {hasEvidence && (
                      <button
                        type="button"
                        onClick={() => setActiveTab('evidence')}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#E8EBFF] text-[#2236F0] dark:bg-[#1E1E22] dark:text-[#C9CEFF] px-3.5 py-1.5 text-[12px] font-medium cursor-pointer hover:opacity-90"
                      >
                        <FileText size={12} />
                        <span>View evidence ({images.length + supportingDocuments.length})</span>
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* TAB 2: HIGHLIGHTS */}
            {activeTab === 'highlights' && (
              <div className="space-y-4 animate-fade-in">
                {allKeyPoints.length > 0 && (
                  <ul className="space-y-2">
                    {allKeyPoints.map((point, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 rounded-[16px] bg-white dark:bg-[#18181B] p-3.5 sm:p-4 text-[13px] sm:text-[14px] leading-[1.52] text-foreground/90"
                      >
                        <CheckCircle2
                          size={15}
                          className="mt-0.5 shrink-0 text-[#2236F0] dark:text-[#C9CEFF]"
                        />
                        <span>
                          {typeof point === 'string' ? point : point.title}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}

                {volunteering.length > 0 && (
                  <NestedAccordionSection
                    title="Volunteering Details"
                    items={volunteering.map((v) => ({
                      id: v.id,
                      title: v.organization,
                      subtitle: v.role,
                      description: v.description,
                      details: v.impact,
                      tags: v.tags,
                      photos: (v.images || [])
                        .filter(Boolean)
                        .map((src, i) => ({ src, caption: v.imageTitles?.[i] })),
                      links: (v.supportingDocuments || [])
                        .filter((d) => d.type === 'link' || d.type === 'external')
                        .map((d) => ({
                          id: d.id,
                          title: d.title,
                          url: d.url,
                          source: d.source,
                          excerpt: d.excerpt,
                          thumbnail: d.thumbnail,
                          publishedAt: d.publishedAt,
                        })),
                    }))}
                    variant="volunteering"
                  />
                )}

                {category === 'education' && achievements.length > 0 && (
                  <NestedAccordionSection
                    title="Academic & Competition Achievements"
                    items={achievements.map((a: AchievementItem) => ({
                      id: a.id,
                      title: a.title,
                      subtitle: `${a.category} • ${a.date}`,
                      description: a.description,
                      details: a.details,
                      tags: a.tags,
                      photos: (a.images || [])
                        .filter(Boolean)
                        .map((src, i) => ({ src, caption: a.imageTitles?.[i] })),
                      links: [
                        ...(a.supportingDocuments || [])
                          .filter((d) => d.type === 'link' || d.type === 'external')
                          .map((d) => ({
                            id: d.id,
                            title: d.title,
                            url: d.url,
                            source: d.source,
                            excerpt: d.excerpt,
                            thumbnail: d.thumbnail,
                            publishedAt: d.publishedAt,
                          })),
                        ...(a.externalLink &&
                        !(a.supportingDocuments || []).some((d) => d.url === a.externalLink)
                          ? [{ title: 'Reference', url: a.externalLink }]
                          : []),
                      ],
                    }))}
                    variant="achievements"
                  />
                )}
              </div>
            )}

            {/* TAB 3: EVIDENCE */}
            {activeTab === 'evidence' && (
              <div className="space-y-4 animate-fade-in">
                {currentImage && (
                  <div className="overflow-hidden rounded-[20px] bg-white dark:bg-[#18181B]">
                    {/* Viewer header */}
                    <div className="flex items-center justify-between gap-2 border-b border-[#E5E1D8] dark:border-[#242429] px-3.5 py-2.5 text-[11px] font-mono text-[#5E5B55] dark:text-[#A9A7A1]">
                      <span className="truncate">
                        {imageIndex + 1} / {images.length}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setViewerOpen(true)}
                          className="inline-flex items-center gap-1 rounded-full bg-[#F3F1EC] dark:bg-[#0F0F10] px-2.5 py-1 text-[10.5px] text-foreground cursor-pointer"
                        >
                          <Maximize2 size={11} />
                          <span>Zoom</span>
                        </button>
                        <a
                          href={currentImage}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-full bg-[#F3F1EC] dark:bg-[#0F0F10] px-2.5 py-1 text-[10.5px] text-foreground"
                        >
                          <ExternalLink size={11} />
                          <span className="hidden sm:inline">Open</span>
                        </a>
                      </div>
                    </div>

                    {/* Compact preview area */}
                    <div className="relative h-[230px] sm:h-[360px] md:h-[420px] w-full bg-[#F3F1EC] dark:bg-[#0F0F10] flex items-center justify-center p-3">
                      <Image
                        src={currentImage}
                        alt={imageTitles?.[imageIndex] || title}
                        width={1100}
                        height={820}
                        className="object-contain max-h-full max-w-full rounded-lg cursor-zoom-in"
                        onClick={() => setViewerOpen(true)}
                      />

                      {images.length > 1 && (
                        <>
                          <button
                            type="button"
                            onClick={prevImage}
                            className="absolute left-2.5 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-[#0F0F10]/80 text-white hover:bg-[#2236F0] transition-colors cursor-pointer"
                            aria-label="Previous document"
                          >
                            <ChevronLeft size={16} />
                          </button>
                          <button
                            type="button"
                            onClick={nextImage}
                            className="absolute right-2.5 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-[#0F0F10]/80 text-white hover:bg-[#2236F0] transition-colors cursor-pointer"
                            aria-label="Next document"
                          >
                            <ChevronRight size={16} />
                          </button>
                        </>
                      )}
                    </div>

                    {imageTitles?.[imageIndex] && (
                      <div className="border-t border-[#E5E1D8] dark:border-[#242429] px-4 py-2.5 text-[12px] font-medium text-foreground">
                        {imageTitles[imageIndex]}
                      </div>
                    )}

                    {images.length > 1 && (
                      <div className="flex gap-2 overflow-x-auto no-scrollbar border-t border-[#E5E1D8] dark:border-[#242429] p-2.5">
                        {images.map((img, i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() => setImageIndex(i)}
                            className={cn(
                              'relative h-12 w-16 shrink-0 overflow-hidden rounded-[10px] transition-all cursor-pointer',
                              i === imageIndex
                                ? 'ring-2 ring-[#2236F0] dark:ring-[#C9CEFF] opacity-100'
                                : 'opacity-55 hover:opacity-100'
                            )}
                          >
                            <Image
                              src={img}
                              alt={imageTitles?.[i] || title}
                              fill
                              className="object-cover"
                              sizes="64px"
                            />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {supportingDocuments.length > 0 && (
                  <SupportingDocuments documents={supportingDocuments} />
                )}
              </div>
            )}

            {/* Compact footer actions (easy thumb Close + Dedicated Page) */}
            <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-[#E5E1D8] dark:border-[#242429] pt-3.5">
              <button
                type="button"
                onClick={() => toggle()}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-white dark:bg-[#18181B] px-4 text-[12.5px] font-medium text-[#5E5B55] hover:text-foreground dark:text-[#A9A7A1] dark:hover:text-foreground transition-colors cursor-pointer"
              >
                <ChevronDown size={14} className="rotate-180" />
                <span>Collapse</span>
              </button>

              {dedicatedHref && (
                dedicatedHref.startsWith('http') ? (
                  <a
                    href={dedicatedHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[#0F0F10] text-[#F3F1EC] hover:bg-[#2236F0] dark:bg-[#F3F1EC] dark:text-[#0F0F10] dark:hover:bg-[#E7E3DA] px-4 text-[12.5px] font-semibold transition-colors"
                  >
                    <span>Open page</span>
                    <ArrowRight size={13} />
                  </a>
                ) : (
                  <Link
                    href={dedicatedHref}
                    onClick={(e) => {
                      e.preventDefault()
                      openDetail(dedicatedHref)
                    }}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[#0F0F10] text-[#F3F1EC] hover:bg-[#2236F0] dark:bg-[#F3F1EC] dark:text-[#0F0F10] dark:hover:bg-[#E7E3DA] px-4 text-[12.5px] font-semibold transition-colors"
                  >
                    <span>Open full page</span>
                    <ArrowRight size={13} />
                  </Link>
                )
              )}
            </div>
          </div>
        )}
      </div>

      {/* FULLSCREEN VIEWER (clean matte mobile-friendly overlay) */}
      {viewerOpen && currentImage && (
        <div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/92 p-4 animate-fade-in"
          onClick={() => setViewerOpen(false)}
        >
          {/* Top bar */}
          <div
            className="fixed top-4 inset-x-4 flex items-center justify-between gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="rounded-full bg-white/12 px-3.5 py-1.5 font-mono text-[11.5px] text-white">
              {imageIndex + 1} / {images.length}
            </span>
            <button
              type="button"
              onClick={() => setViewerOpen(false)}
              className="inline-flex items-center gap-1.5 rounded-full bg-white/15 hover:bg-white/25 px-4 py-1.5 text-[13px] font-medium text-white cursor-pointer"
            >
              <X size={15} />
              <span>Close</span>
            </button>
          </div>

          <Image
            src={currentImage}
            alt={imageTitles?.[imageIndex] || title}
            width={1600}
            height={1100}
            className="object-contain max-h-[78vh] max-w-full rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />

          {imageTitles?.[imageIndex] && (
            <div
              className="mt-4 max-w-xl rounded-[16px] bg-white/10 px-4 py-2.5 text-center text-white"
              onClick={(e) => e.stopPropagation()}
            >
              <p className="text-[13.5px] font-medium">{imageTitles[imageIndex]}</p>
            </div>
          )}

          {images.length > 1 && (
            <div
              className="fixed bottom-5 flex items-center gap-3"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={prevImage}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 hover:bg-white/25 text-white cursor-pointer"
                aria-label="Previous image"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                type="button"
                onClick={nextImage}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 hover:bg-white/25 text-white cursor-pointer"
                aria-label="Next image"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          )}
        </div>
      )}
    </>
  )
}
