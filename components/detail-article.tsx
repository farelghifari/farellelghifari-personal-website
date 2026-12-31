'use client'

import React, { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Building2,
  Calendar,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Globe,
  Layers,
  MapPin,
  Maximize2,
  MessageSquare,
  Sparkles,
  X,
} from 'lucide-react'
import { SupportingDocuments } from '@/components/supporting-documents'
import { NestedAccordionSection } from '@/components/nested-accordion-section'
import { PhotoCarousel } from '@/components/photo-carousel'
import {
  WebShowcaseMockup,
  RelatedWebProductCard,
  type MockupVariant,
  type RelatedWebProduct,
} from '@/components/web-showcase-mockup'
import {
  InstagramFeedCard,
  type InstagramFeedConfig,
} from '@/components/instagram-feed-card'
import { useContactModal } from '@/components/contact-modal'
import {
  getEntityProfile,
  getMonogram,
  normalizeAssetPath,
} from '@/data/entity-profiles'
import type { IExperienceMilestone, SupportingDocument } from '@/data/portfolio'
import { cn } from '@/lib/utils'

export interface ArticleInfoRow {
  label: string
  value: string
}

export interface ArticleNavItem {
  href: string
  title: string
  subtitle?: string
  logo?: string
}

export interface DetailArticleProps {
  backHref: string
  backLabel: string
  categoryEyebrow: string
  groupLabel?: string
  dateLabel?: string
  statusBadge?: string
  title: string
  subtitle?: string
  entityName?: string
  logo?: string
  secondaryLogo?: string
  tags?: string[]
  overview: string
  overviewLabel?: string
  secondaryParagraphs?: string[]
  careerProgression?: IExperienceMilestone[]
  highlightSectionTitle?: string
  highlights?: string[]
  skills?: string[]
  infoRows?: ArticleInfoRow[]
  images?: string[]
  imageTitles?: string[]
  supportingDocuments?: SupportingDocument[]
  supportingDocumentsTitle?: string
  externalUrl?: string
  externalUrlLabel?: string
  volunteeringItems?: any[]
  achievementAccordionItems?: any[]
  defaultExpandedVolunteeringIds?: string[]
  defaultExpandedAchievementIds?: string[]
  mockup?: {
    variant: MockupVariant
    urlLabel: string
    previewImage?: string
    title: string
  }
  relatedWebProducts?: RelatedWebProduct[]
  instagramFeed?: InstagramFeedConfig
  prevItem?: ArticleNavItem | null
  nextItem?: ArticleNavItem | null
  embedded?: boolean
  onNavigateHref?: (href: string) => void
}

function EntityLogo({
  src,
  alt,
  fallbackText,
  size = 'lg',
}: {
  src?: string
  alt: string
  fallbackText: string
  size?: 'sm' | 'md' | 'lg'
}) {
  const [errored, setErrored] = useState(false)
  const normalized = normalizeAssetPath(src)
  const showImage = Boolean(normalized) && !errored

  const dim =
    size === 'sm'
      ? 'h-10 w-10 rounded-[12px] p-1.5 text-[11px]'
      : size === 'md'
        ? 'h-12 w-12 rounded-[14px] p-1.5 text-[12px]'
        : 'h-16 w-16 sm:h-[76px] sm:w-[76px] rounded-[18px] sm:rounded-[20px] p-2.5 text-[15px]'

  if (!showImage) {
    return (
      <div
        className={cn(
          'flex shrink-0 items-center justify-center bg-[#0E1233] font-[family-name:var(--font-display)] font-semibold tracking-[-0.02em] text-[#C9CEFF] ring-1 ring-black/6 dark:ring-white/10',
          dim
        )}
      >
        {getMonogram(fallbackText)}
      </div>
    )
  }

  const isDarkLogoBg = Boolean(normalized?.includes('mandiri-bullion'))

  return (
    <div
      className={cn(
        'relative flex shrink-0 items-center justify-center overflow-hidden shadow-sm ring-1',
        isDarkLogoBg
          ? 'bg-[#0B2246] ring-white/15'
          : 'bg-white ring-black/8 dark:ring-white/12',
        dim
      )}
    >
      <img
        src={normalized}
        alt={alt}
        onError={() => setErrored(true)}
        className="h-full w-full object-contain"
      />
    </div>
  )
}

function splitBulletText(raw: string): { head?: string; body: string } {
  const cleaned = raw.trim()
  const idx = cleaned.indexOf(' - ')
  if (idx > 0 && idx < 48) {
    return { head: cleaned.slice(0, idx).trim(), body: cleaned.slice(idx + 3).trim() }
  }
  const idxDash = cleaned.indexOf(' – ')
  if (idxDash > 0 && idxDash < 48) {
    return {
      head: cleaned.slice(0, idxDash).trim(),
      body: cleaned.slice(idxDash + 3).trim(),
    }
  }
  return { body: cleaned }
}

export function DetailArticle({
  backHref,
  backLabel,
  categoryEyebrow,
  groupLabel,
  dateLabel,
  statusBadge,
  title,
  subtitle,
  entityName,
  logo,
  secondaryLogo,
  tags = [],
  overview,
  overviewLabel = 'Overview',
  secondaryParagraphs = [],
  careerProgression = [],
  highlightSectionTitle = 'Key Highlights & Impact',
  highlights = [],
  skills = [],
  infoRows = [],
  images = [],
  imageTitles = [],
  supportingDocuments = [],
  supportingDocumentsTitle,
  externalUrl,
  externalUrlLabel = 'View Credential',
  volunteeringItems = [],
  achievementAccordionItems = [],
  defaultExpandedVolunteeringIds = [],
  defaultExpandedAchievementIds = [],
  mockup,
  relatedWebProducts = [],
  instagramFeed,
  prevItem,
  nextItem,
  embedded = false,
  onNavigateHref,
}: DetailArticleProps) {
  const { openContact } = useContactModal()
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (lightboxIdx === null) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null)
      if ((e.metaKey || e.ctrlKey) && ['s', 'p'].includes(e.key.toLowerCase())) {
        e.preventDefault()
      }
      if (e.key === 'ArrowRight') {
        setLightboxIdx((i) => (i === null ? null : (i + 1) % images.length))
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((i) =>
          i === null ? null : (i - 1 + images.length) % images.length
        )
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [lightboxIdx, images.length])

  const entity = getEntityProfile(entityName || subtitle || title)
  const resolvedLogo = normalizeAssetPath(logo || entity?.logo)
  const displayEntityName = entity?.name || entityName || subtitle || title
  const validImages = images.filter(Boolean).map((img) => normalizeAssetPath(img) || img)

  const handleAskAboutThis = () => {
    openContact({
      subject: `Regarding: ${title}`,
      contextLabel: title,
    })
  }

  return (
    <div
      className={cn(
        embedded
          ? 'p-4 sm:p-6 lg:p-8'
          : 'f-ink min-h-screen px-4 sm:px-8 lg:px-14 pt-22 sm:pt-28 pb-16 sm:pb-24'
      )}
    >
      <article className="mx-auto max-w-6xl space-y-6 sm:space-y-8">
        {/* Top Navigation Row (hidden when embedded in popup modal, modal provides header + expand) */}
        {!embedded && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href={backHref}
            className="inline-flex items-center gap-2 rounded-full bg-white dark:bg-[#18181B] hover:bg-[#E8EBFF] hover:text-[#2236F0] dark:hover:bg-[#1E1E22] dark:hover:text-[#C9CEFF] px-4 py-2 text-[13px] font-medium text-foreground shadow-sm ring-1 ring-black/5 dark:ring-white/8 transition-colors"
          >
            <ChevronLeft size={16} />
            <span>{backLabel}</span>
          </Link>

          <div className="flex items-center gap-2">
            <span className="hidden sm:inline-flex items-center gap-2 rounded-full bg-white/75 dark:bg-[#18181B]/80 px-3.5 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.05em] text-[#5E5B55] dark:text-[#A9A7A1] ring-1 ring-black/5 dark:ring-white/8">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2236F0] dark:bg-[#C9CEFF]" />
              {categoryEyebrow}
            </span>
            {(prevItem || nextItem) && (
              <div className="flex items-center gap-1">
                {prevItem ? (
                  <Link
                    href={prevItem.href}
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-white dark:bg-[#18181B] hover:bg-[#2236F0] hover:text-white dark:hover:bg-[#C9CEFF] dark:hover:text-[#0F0F10] ring-1 ring-black/5 dark:ring-white/8 transition-colors"
                    title={`Previous: ${prevItem.title}`}
                    aria-label="Previous article"
                  >
                    <ArrowLeft size={14} />
                  </Link>
                ) : (
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/40 dark:bg-[#18181B]/40 text-[#5E5B55]/40 dark:text-[#A9A7A1]/40">
                    <ArrowLeft size={14} />
                  </span>
                )}
                {nextItem ? (
                  <Link
                    href={nextItem.href}
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-white dark:bg-[#18181B] hover:bg-[#2236F0] hover:text-white dark:hover:bg-[#C9CEFF] dark:hover:text-[#0F0F10] ring-1 ring-black/5 dark:ring-white/8 transition-colors"
                    title={`Next: ${nextItem.title}`}
                    aria-label="Next article"
                  >
                    <ArrowRight size={14} />
                  </Link>
                ) : (
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/40 dark:bg-[#18181B]/40 text-[#5E5B55]/40 dark:text-[#A9A7A1]/40">
                    <ArrowRight size={14} />
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
        )}

        {/* EDITORIAL ARTICLE HERO CARD */}
        <header
          className={cn(
            'relative overflow-hidden rounded-[26px] sm:rounded-[30px] p-6 sm:p-9 lg:p-10 shadow-sm ring-1 ring-black/5 dark:ring-white/8',
            embedded
              ? 'bg-white dark:bg-[#18181B]'
              : 'bg-white/78 dark:bg-[#18181B]/68'
          )}
        >
          {/* Subtle top editorial accent line */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#2236F0] via-[#5A69F5] to-[#247A68] dark:from-[#C9CEFF] dark:via-[#6E7DF6] dark:to-[#4CC9AA] opacity-85"
          />

          <div className="flex flex-col md:flex-row md:items-start gap-5 sm:gap-7">
            <div className="flex shrink-0 items-center gap-2.5">
              <EntityLogo
                src={resolvedLogo}
                alt={`${displayEntityName} logo`}
                fallbackText={displayEntityName}
                size="lg"
              />
              {secondaryLogo && (
                <EntityLogo
                  src={normalizeAssetPath(secondaryLogo)}
                  alt={`${displayEntityName} bullion logo`}
                  fallbackText="BL"
                  size="lg"
                />
              )}
            </div>

            <div className="min-w-0 flex-1 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                {groupLabel && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8EBFF] dark:bg-[#2236F0]/22 px-3 py-1 font-mono text-[10.5px] font-medium uppercase tracking-[0.04em] text-[#2236F0] dark:text-[#C9CEFF]">
                    <Layers size={11} />
                    {groupLabel}
                  </span>
                )}
                {statusBadge && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E3F4EF] dark:bg-[#247A68]/25 px-3 py-1 font-mono text-[10.5px] font-medium uppercase tracking-[0.04em] text-[#176152] dark:text-[#7CE0C6]">
                    <span className="h-1.5 w-1.5 rounded-full bg-current" />
                    {statusBadge}
                  </span>
                )}
                {dateLabel && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F3F1EC] dark:bg-[#0F0F10] px-3 py-1 font-mono text-[10.5px] text-[#5E5B55] dark:text-[#A9A7A1]">
                    <Calendar size={11} />
                    {dateLabel}
                  </span>
                )}
              </div>

              <div className="space-y-2">
                <h1 className="font-[family-name:var(--font-display)] text-[clamp(26px,4.2vw,46px)] font-semibold leading-[1.08] tracking-[-0.03em] text-foreground text-balance">
                  {title}
                </h1>
                {subtitle && (
                  <p className="text-[15.5px] sm:text-[18px] font-medium text-[#2236F0] dark:text-[#C9CEFF]">
                    {subtitle}
                  </p>
                )}
              </div>

              {tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-0.5">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-[#F3F1EC] dark:bg-[#0F0F10] px-3 py-1 font-mono text-[11px] text-[#5E5B55] dark:text-[#A9A7A1]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={handleAskAboutThis}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#0F0F10] text-[#F3F1EC] hover:bg-[#2236F0] dark:bg-[#F3F1EC] dark:text-[#0F0F10] dark:hover:bg-[#C9CEFF] px-5 text-[13.5px] font-semibold transition-colors cursor-pointer"
                >
                  <MessageSquare size={14} />
                  <span>Ask about this</span>
                </button>

                {externalUrl && (
                  <a
                    href={externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#F3F1EC] hover:bg-[#E8EBFF] hover:text-[#2236F0] dark:bg-[#0F0F10] dark:hover:bg-[#242429] dark:hover:text-[#C9CEFF] px-5 text-[13.5px] font-medium text-foreground transition-colors"
                  >
                    <span>{externalUrlLabel}</span>
                    <ExternalLink size={14} />
                  </a>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* UI/UX BROWSER SHOWCASE FRAME (for web product case studies) */}
        {mockup && (
          <section
            className={cn(
              'rounded-[24px] sm:rounded-[30px] p-4 sm:p-6 shadow-sm ring-1 ring-black/5 dark:ring-white/8 space-y-3',
              embedded ? 'bg-white dark:bg-[#18181B]' : 'bg-white/82 dark:bg-[#18181B]/76'
            )}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 px-1">
              <span className="font-mono text-[10.5px] uppercase tracking-[0.06em] text-[#2236F0] dark:text-[#C9CEFF]">
                Interface Showcase · UI/UX Preview
              </span>
              <span className="font-mono text-[10px] text-[#5E5B55] dark:text-[#A9A7A1]">
                {mockup.previewImage ? 'Real app capture · Click to zoom' : 'Ready for live screenshots'}
              </span>
            </div>
            <WebShowcaseMockup
              variant={mockup.variant}
              title={mockup.title}
              urlLabel={mockup.urlLabel}
              previewImage={mockup.previewImage}
            />
          </section>
        )}

        {/* MAIN READING LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          {/* LEFT COLUMN — FARELL'S STORY (SPOTLIGHT) */}
          <div className="lg:col-span-8 space-y-6">
            {/* Editorial Overview Lead */}
            <section
              className={cn(
                'rounded-[24px] sm:rounded-[28px] p-6 sm:p-8 space-y-4 shadow-sm ring-1 ring-black/5 dark:ring-white/8',
                embedded
                  ? 'bg-white dark:bg-[#18181B]'
                  : 'bg-white/80 dark:bg-[#18181B]/72'
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#2236F0] dark:text-[#C9CEFF]">
                  {overviewLabel}
                </h2>
                <span className="font-mono text-[10px] uppercase tracking-[0.05em] text-[#5E5B55]/70 dark:text-[#A9A7A1]/60">
                  01 / SUMMARY
                </span>
              </div>
              <div className="border-l-[3px] border-[#2236F0] dark:border-[#C9CEFF] bg-[#F6F7FF]/75 dark:bg-[#2236F0]/10 rounded-r-[18px] p-5 sm:p-6">
                <p className="text-[15px] sm:text-[16.5px] leading-[1.72] text-foreground/90 whitespace-pre-wrap">
                  {overview}
                </p>
              </div>
              {secondaryParagraphs.length > 0 && (
                <div className="space-y-3 pt-1">
                  {secondaryParagraphs.map((para, i) => (
                    <p
                      key={i}
                      className="text-[14.5px] sm:text-[15.5px] leading-[1.7] text-[#5E5B55] dark:text-[#A9A7A1]"
                    >
                      {para}
                    </p>
                  ))}
                </div>
              )}
            </section>

            {/* Career Progression Timeline (for multi-stage tenures like Bank Mandiri ODP -> Bullion Officer) */}
            {careerProgression.length > 0 && (
              <section
                className={cn(
                  'rounded-[24px] sm:rounded-[28px] p-6 sm:p-8 space-y-5 shadow-sm ring-1 ring-black/5 dark:ring-white/8',
                  embedded
                    ? 'bg-white dark:bg-[#18181B]'
                    : 'bg-white/80 dark:bg-[#18181B]/72'
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#2236F0] dark:text-[#C9CEFF]">
                    Career Progression
                  </h2>
                  <span className="font-mono text-[10px] uppercase tracking-[0.05em] text-[#5E5B55]/70 dark:text-[#A9A7A1]/60">
                    {careerProgression.length} MILESTONES
                  </span>
                </div>

                <div className="relative space-y-5 pl-5 before:content-[''] before:absolute before:left-[7px] before:top-3 before:bottom-3 before:w-[2px] before:bg-gradient-to-b before:from-[#2236F0] before:via-[#D4A017] before:to-[#2236F0]/25 dark:before:from-[#C9CEFF] dark:before:via-[#F5C542] dark:before:to-[#C9CEFF]/20">
                  {careerProgression.map((step, i) => (
                    <div
                      key={i}
                      className="relative rounded-[20px] bg-[#F3F1EC] dark:bg-[#151518] p-4 sm:p-5 space-y-3"
                    >
                      {/* Timeline node dot */}
                      <span
                        aria-hidden="true"
                        className={cn(
                          'absolute -left-[19px] top-6 h-3 w-3 rounded-full ring-4 ring-white dark:ring-[#18181B]',
                          i === 0
                            ? 'bg-[#D4A017] dark:bg-[#F5C542]'
                            : 'bg-[#2236F0] dark:bg-[#C9CEFF]'
                        )}
                      />

                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                        <div className="flex items-start gap-3 min-w-0">
                          {step.logo && (
                            <EntityLogo
                              src={step.logo}
                              alt={`${step.role} logo`}
                              fallbackText={step.role}
                              size="md"
                            />
                          )}
                          <div className="min-w-0 space-y-0.5">
                            <div className="flex flex-wrap items-center gap-2">
                              {i === 0 && (
                                <span className="rounded-full bg-[#FEF3C7] dark:bg-[#D4A017]/25 px-2.5 py-0.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.04em] text-[#92600A] dark:text-[#FCD34D]">
                                  Latest
                                </span>
                              )}
                              <span className="font-mono text-[10.5px] text-[#5E5B55] dark:text-[#A9A7A1]">
                                {step.period}
                              </span>
                            </div>
                            <h3 className="font-[family-name:var(--font-display)] text-[16px] sm:text-[18px] font-semibold leading-snug text-foreground">
                              {step.role}
                            </h3>
                            {step.unit && (
                              <p className="text-[12.5px] font-medium text-[#2236F0] dark:text-[#C9CEFF] leading-snug">
                                {step.unit}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>

                      <p className="text-[13.5px] sm:text-[14.5px] leading-[1.6] text-[#5E5B55] dark:text-[#A9A7A1]">
                        {step.description}
                      </p>

                      {step.highlights.length > 0 && (
                        <ul className="space-y-1.5 pt-0.5">
                          {step.highlights.map((h, hi) => (
                            <li
                              key={hi}
                              className="flex items-start gap-2.5 text-[13px] sm:text-[13.5px] leading-[1.55] text-foreground/85"
                            >
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2236F0] dark:bg-[#C9CEFF]" />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Numbered Highlights / Achievements / Responsibilities */}
            {highlights.length > 0 && (
              <section
                className={cn(
                  'rounded-[24px] sm:rounded-[28px] p-6 sm:p-8 space-y-5 shadow-sm ring-1 ring-black/5 dark:ring-white/8',
                  embedded ? 'bg-white dark:bg-[#18181B]' : 'bg-white/80 dark:bg-[#18181B]/72'
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#2236F0] dark:text-[#C9CEFF]">
                    {highlightSectionTitle}
                  </h2>
                  <span className="font-mono text-[10px] uppercase tracking-[0.05em] text-[#5E5B55]/70 dark:text-[#A9A7A1]/60">
                    {String(highlights.length).padStart(2, '0')} ITEMS
                  </span>
                </div>
                <ol className="grid grid-cols-1 gap-3">
                  {highlights.map((raw, i) => {
                    const { head, body } = splitBulletText(raw)
                    return (
                      <li
                        key={i}
                        className="group flex items-start gap-4 rounded-[18px] bg-[#F3F1EC] dark:bg-[#151518] hover:bg-[#E8EBFF]/75 dark:hover:bg-[#1E1E22] p-4 sm:p-5 transition-colors"
                      >
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] bg-white dark:bg-[#0F0F10] font-mono text-[11px] font-medium text-[#2236F0] dark:text-[#C9CEFF] ring-1 ring-black/5 dark:ring-white/8">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <div className="min-w-0 flex-1 space-y-0.5">
                          {head && (
                            <p className="font-semibold text-[15px] text-foreground">
                              {head}
                            </p>
                          )}
                          <p
                            className={cn(
                              'leading-[1.6] text-[14.5px] sm:text-[15px]',
                              head
                                ? 'text-[#5E5B55] dark:text-[#A9A7A1]'
                                : 'text-foreground/90'
                            )}
                          >
                            {body}
                          </p>
                        </div>
                      </li>
                    )
                  })}
                </ol>
              </section>
            )}

            {/* Skills Gained */}
            {skills.length > 0 && (
              <section
                className={cn(
                  'rounded-[24px] sm:rounded-[28px] p-6 sm:p-7 space-y-4 shadow-sm ring-1 ring-black/5 dark:ring-white/8',
                  embedded ? 'bg-white dark:bg-[#18181B]' : 'bg-white/80 dark:bg-[#18181B]/72'
                )}
              >
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.06em] text-[#2236F0] dark:text-[#C9CEFF]">
                  <Sparkles size={13} />
                  <span>Key Competencies</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full bg-[#E8EBFF] dark:bg-[#2236F0]/20 px-3.5 py-1.5 text-[13px] font-medium text-[#1D2FC2] dark:text-[#C9CEFF]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </section>
            )}

            {/* Web Systems & Digital Products Built (e.g., Bank Mandiri BDCS, ODP 345, Branch X UMKM) */}
            {relatedWebProducts.length > 0 && (
              <section
                className={cn(
                  'rounded-[24px] sm:rounded-[28px] p-5 sm:p-7 space-y-4 shadow-sm ring-1 ring-black/5 dark:ring-white/8',
                  embedded ? 'bg-white dark:bg-[#18181B]' : 'bg-white/80 dark:bg-[#18181B]/72'
                )}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#2236F0] dark:text-[#C9CEFF]">
                    Web Systems &amp; Digital Products Built
                  </h2>
                  <span className="font-mono text-[10px] uppercase tracking-[0.05em] text-[#5E5B55]/70 dark:text-[#A9A7A1]/60">
                    {relatedWebProducts.length} UI/UX Showcases
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {relatedWebProducts.map((prod) => (
                    <RelatedWebProductCard
                      key={prod.id}
                      product={prod}
                      onOpen={onNavigateHref}
                    />
                  ))}
                </div>
              </section>
            )}

            {/* Custom Cohort Instagram Feed Card */}
            {instagramFeed && (
              <InstagramFeedCard config={instagramFeed} embedded={embedded} />
            )}

            {/* Nested Volunteering & Achievements (Education pages) */}
            {volunteeringItems.length > 0 && (
              <NestedAccordionSection
                title="Volunteering Details & Field Articles"
                items={volunteeringItems}
                variant="volunteering"
                defaultExpandedIds={defaultExpandedVolunteeringIds}
              />
            )}

            {achievementAccordionItems.length > 0 && (
              <NestedAccordionSection
                title="Academic & Competition Achievements"
                items={achievementAccordionItems}
                variant="achievements"
                defaultExpandedIds={defaultExpandedAchievementIds}
              />
            )}

            {/* Interactive Documentation Photo Carousel with Lightbox */}
            {validImages.length > 0 && (
              <section
                className={cn(
                  'rounded-[24px] sm:rounded-[28px] p-5 sm:p-7 space-y-4 shadow-sm ring-1 ring-black/5 dark:ring-white/8',
                  embedded ? 'bg-white dark:bg-[#18181B]' : 'bg-white/80 dark:bg-[#18181B]/72'
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#2236F0] dark:text-[#C9CEFF]">
                    Documentation Gallery
                  </h2>
                  <span className="font-mono text-[10px] uppercase tracking-[0.05em] text-[#5E5B55]/70 dark:text-[#A9A7A1]/60">
                    {validImages.length} {validImages.length === 1 ? 'photo' : 'photos'} · Click to zoom
                  </span>
                </div>
                <PhotoCarousel
                  photos={validImages.map((src, i) => ({
                    src,
                    caption: imageTitles[i],
                  }))}
                  title={title}
                />
              </section>
            )}

            {/* Supporting Documents PDF / YouTube viewer */}
            {supportingDocuments.length > 0 && (
              <section
                className={cn(
                  'rounded-[24px] sm:rounded-[28px] p-5 sm:p-6 shadow-sm ring-1 ring-black/5 dark:ring-white/8',
                  embedded ? 'bg-white dark:bg-[#18181B]' : 'bg-white/80 dark:bg-[#18181B]/72'
                )}
              >
                <SupportingDocuments
                  documents={supportingDocuments}
                  title={supportingDocumentsTitle || 'Supporting Documents'}
                />
              </section>
            )}
          </div>

          {/* RIGHT COLUMN — STICKY COMPACT SIDEBAR */}
          <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
            {/* At a Glance Card */}
            {infoRows.length > 0 && (
              <section
                className={cn(
                  'rounded-[24px] p-5 sm:p-6 space-y-4 shadow-sm ring-1 ring-black/5 dark:ring-white/8',
                  embedded ? 'bg-white dark:bg-[#18181B]' : 'bg-white/80 dark:bg-[#18181B]/72'
                )}
              >
                <h3 className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.06em] text-[#5E5B55] dark:text-[#A9A7A1]">
                  <Award size={13} className="text-[#2236F0] dark:text-[#C9CEFF]" />
                  <span>At a Glance</span>
                </h3>
                <dl className="divide-y divide-[#ECE8DF] dark:divide-[#242429]">
                  {infoRows.map((row) => (
                    <div key={row.label} className="py-3 first:pt-0 last:pb-0">
                      <dt className="font-mono text-[10px] uppercase tracking-[0.05em] text-[#5E5B55] dark:text-[#A9A7A1]">
                        {row.label}
                      </dt>
                      <dd className="mt-1 text-[14.5px] font-semibold text-foreground leading-snug">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}

            {/* BRIEF ORGANIZATION / ISSUER CONTEXT CARD — intentionally restrained */}
            {entity && (
              <section className="rounded-[24px] bg-[#FAF9F6] dark:bg-[#151518] p-5 sm:p-6 space-y-3.5 ring-1 ring-black/6 dark:ring-white/8">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.06em] text-[#5E5B55] dark:text-[#A9A7A1]">
                    <Building2 size={12} />
                    <span>About the Organization</span>
                  </span>
                  <span className="font-mono text-[9.5px] uppercase tracking-[0.05em] text-[#5E5B55]/60 dark:text-[#A9A7A1]/50">
                    Context
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <EntityLogo
                    src={resolvedLogo}
                    alt={`${entity.name} logo`}
                    fallbackText={entity.name}
                    size="md"
                  />
                  <div className="min-w-0">
                    <p className="font-[family-name:var(--font-display)] text-[15px] font-semibold leading-snug text-foreground">
                      {entity.name}
                    </p>
                    <p className="text-[11.5px] text-[#2236F0] dark:text-[#C9CEFF] font-medium">
                      {entity.sector}
                    </p>
                  </div>
                </div>

                <p className="text-[13px] leading-[1.6] text-[#5E5B55] dark:text-[#A9A7A1]">
                  {entity.summary}
                </p>

                {(entity.location || entity.founded) && (
                  <div className="flex flex-wrap gap-x-4 gap-y-1.5 border-t border-[#E5E1D8] dark:border-[#242429] pt-3 font-mono text-[10.5px] text-[#5E5B55] dark:text-[#A9A7A1]">
                    {entity.location && (
                      <span className="inline-flex items-center gap-1">
                        <MapPin size={11} />
                        {entity.location}
                      </span>
                    )}
                    {entity.founded && <span>Est. {entity.founded}</span>}
                  </div>
                )}

                {entity.website && (
                  <a
                    href={entity.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#2236F0] dark:text-[#C9CEFF] hover:underline"
                  >
                    <Globe size={12} />
                    <span>Official website</span>
                    <ExternalLink size={11} />
                  </a>
                )}
              </section>
            )}

            {/* Quick Contact CTA Card */}
            <section className="f-navy rounded-[24px] p-5 sm:p-6 space-y-3.5 ring-1 ring-white/10">
              <p className="font-mono text-[10px] uppercase tracking-[0.06em] text-[#C9CEFF]">
                Direct Inquiry
              </p>
              <h3 className="font-[family-name:var(--font-display)] text-[19px] font-semibold leading-snug tracking-[-0.02em] text-[#F3F1EC]">
                Interested in this background?
              </h3>
              <p className="text-[13px] leading-[1.55] text-[#C9CEFF]/80">
                Send a quick message right here without leaving this page.
              </p>
              <button
                type="button"
                onClick={handleAskAboutThis}
                className="w-full inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full bg-[#F3F1EC] text-[#0F0F10] hover:bg-[#C9CEFF] px-4 text-[13px] font-semibold transition-colors cursor-pointer"
              >
                <MessageSquare size={14} />
                <span>Send quick message</span>
              </button>
            </section>
          </aside>
        </div>

        {/* Bottom Prev / Next Article Navigation */}
        {(prevItem || nextItem) && (
          <nav
            aria-label="Article navigation"
            className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2"
          >
            {prevItem ? (
              <Link
                href={prevItem.href}
                onClick={
                  onNavigateHref
                    ? (e) => {
                        e.preventDefault()
                        onNavigateHref(prevItem.href)
                      }
                    : undefined
                }
                className="group flex items-center gap-3.5 rounded-[22px] bg-white/80 dark:bg-[#18181B]/72 hover:bg-[#FAF9F6] dark:hover:bg-[#1E1E22] p-4 sm:p-5 shadow-sm ring-1 ring-black/5 dark:ring-white/8 transition-all"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F3F1EC] dark:bg-[#0F0F10] text-[#5E5B55] dark:text-[#A9A7A1] group-hover:bg-[#2236F0] group-hover:text-white dark:group-hover:bg-[#C9CEFF] dark:group-hover:text-[#0F0F10] transition-colors">
                  <ArrowLeft size={15} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[10px] uppercase tracking-[0.05em] text-[#5E5B55] dark:text-[#A9A7A1]">
                    Previous
                  </p>
                  <p className="truncate font-semibold text-[14.5px] text-foreground mt-0.5">
                    {prevItem.title}
                  </p>
                  {prevItem.subtitle && (
                    <p className="truncate text-[12px] text-[#5E5B55] dark:text-[#A9A7A1]">
                      {prevItem.subtitle}
                    </p>
                  )}
                </div>
              </Link>
            ) : (
              <div className="hidden sm:block" />
            )}

            {nextItem && (
              <Link
                href={nextItem.href}
                onClick={
                  onNavigateHref
                    ? (e) => {
                        e.preventDefault()
                        onNavigateHref(nextItem.href)
                      }
                    : undefined
                }
                className="group flex items-center justify-between gap-3.5 rounded-[22px] bg-white/80 dark:bg-[#18181B]/72 hover:bg-[#FAF9F6] dark:hover:bg-[#1E1E22] p-4 sm:p-5 shadow-sm ring-1 ring-black/5 dark:ring-white/8 transition-all text-right"
              >
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[10px] uppercase tracking-[0.05em] text-[#5E5B55] dark:text-[#A9A7A1]">
                    Next
                  </p>
                  <p className="truncate font-semibold text-[14.5px] text-foreground mt-0.5">
                    {nextItem.title}
                  </p>
                  {nextItem.subtitle && (
                    <p className="truncate text-[12px] text-[#5E5B55] dark:text-[#A9A7A1]">
                      {nextItem.subtitle}
                    </p>
                  )}
                </div>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F3F1EC] dark:bg-[#0F0F10] text-[#5E5B55] dark:text-[#A9A7A1] group-hover:bg-[#2236F0] group-hover:text-white dark:group-hover:bg-[#C9CEFF] dark:group-hover:text-[#0F0F10] transition-colors">
                  <ArrowRight size={15} />
                </span>
              </Link>
            )}
          </nav>
        )}
      </article>

      {/* Gallery Lightbox Portal */}
      {mounted &&
        lightboxIdx !== null &&
        validImages[lightboxIdx] &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/88 p-4 animate-fade-in select-none"
            onClick={() => setLightboxIdx(null)}
            onContextMenu={(e) => e.preventDefault()}
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/12 text-white hover:bg-white/25 transition-colors cursor-pointer"
              aria-label="Close image preview"
            >
              <X size={18} />
            </button>

            {validImages.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    setLightboxIdx(
                      (lightboxIdx - 1 + validImages.length) % validImages.length
                    )
                  }}
                  className="absolute left-4 top-1/2 -translate-y-1/2 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/12 text-white hover:bg-white/25 transition-colors cursor-pointer"
                  aria-label="Previous image"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    setLightboxIdx((lightboxIdx + 1) % validImages.length)
                  }}
                  className="absolute right-4 top-1/2 -translate-y-1/2 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/12 text-white hover:bg-white/25 transition-colors cursor-pointer"
                  aria-label="Next image"
                >
                  <ChevronRight size={20} />
                </button>
              </>
            )}

            <div
              className="flex max-h-[90svh] max-w-5xl flex-col items-center gap-3"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={validImages[lightboxIdx]}
                alt={imageTitles[lightboxIdx] || `${title} image ${lightboxIdx + 1}`}
                draggable={false}
                className="max-h-[82svh] max-w-full rounded-[16px] object-contain shadow-2xl pointer-events-none select-none"
              />
              <div className="flex items-center gap-3 rounded-full bg-white/12 px-4 py-1.5 text-[12px] text-white/90">
                <span className="font-mono">
                  {lightboxIdx + 1} / {validImages.length}
                </span>
                {imageTitles[lightboxIdx] && (
                  <span className="truncate max-w-[60vw]">
                    {imageTitles[lightboxIdx]}
                  </span>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  )
}
