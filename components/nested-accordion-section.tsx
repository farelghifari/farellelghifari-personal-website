'use client'

import React, { useState } from 'react'
import { ChevronDown, Milestone, Star } from 'lucide-react'
import { cn } from '@/lib/utils'
import { PhotoCarousel, type CarouselPhoto } from '@/components/photo-carousel'
import {
  ArticleSnapshotCards,
  type ArticleSnapshotItem,
} from '@/components/article-snapshot-cards'

export type NestedItemLink = ArticleSnapshotItem

interface NestedItem {
  id: string
  title: string
  subtitle?: string
  description: string
  details?: string[]
  tags?: string[]
  photos?: CarouselPhoto[]
  links?: NestedItemLink[]
}

interface NestedAccordionSectionProps {
  title: string
  items: NestedItem[]
  variant?: 'volunteering' | 'achievements'
  defaultExpandedIds?: string[]
}

export function NestedAccordionSection({
  title,
  items,
  variant = 'volunteering',
  defaultExpandedIds = [],
}: NestedAccordionSectionProps) {
  const [expandedIds, setExpandedIds] = useState<string[]>(() =>
    defaultExpandedIds.length > 0
      ? items.filter((it) => defaultExpandedIds.includes(it.id)).map((it) => it.id)
      : []
  )

  const toggleItem = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    )
  }

  if (items.length === 0) return null

  return (
    <div className="border-t border-[#E5E1D8] dark:border-[#242429] pt-4 mt-4 space-y-2.5">
      <h4 className="font-mono text-[10.5px] uppercase tracking-[0.04em] text-[#2236F0] dark:text-[#C9CEFF]">
        {title}
      </h4>
      <div className="space-y-2">
        {items.map((item, index) => {
          const isExpanded = expandedIds.includes(item.id)
          const hasPhotos = Boolean(item.photos && item.photos.length > 0)
          const hasLinks = Boolean(item.links && item.links.length > 0)
          return (
            <div
              key={`${item.id ?? item.title}-${index}`}
              className={cn(
                'rounded-[18px] bg-white dark:bg-[#18181B] overflow-hidden transition-colors',
                isExpanded && 'ring-1 ring-[#2236F0]/30 dark:ring-[#C9CEFF]/25'
              )}
            >
              <button
                type="button"
                onClick={() => toggleItem(item.id)}
                className="w-full p-3.5 sm:p-4 text-left flex items-center justify-between gap-3 cursor-pointer"
                aria-expanded={isExpanded}
              >
                <div className="flex items-start gap-2.5 min-w-0">
                  {variant === 'volunteering' ? (
                    <Milestone size={15} className="mt-0.5 shrink-0 text-[#2236F0] dark:text-[#C9CEFF]" />
                  ) : (
                    <Star size={15} className="mt-0.5 shrink-0 text-[#2236F0] dark:text-[#C9CEFF]" />
                  )}
                  <div className="min-w-0">
                    <p className="text-[13.5px] sm:text-[14.5px] font-semibold leading-snug text-foreground">
                      {item.title}
                    </p>
                    {item.subtitle && (
                      <p className="font-mono text-[10.5px] text-[#5E5B55] dark:text-[#A9A7A1] mt-0.5">
                        {item.subtitle}
                        {hasPhotos ? ` · ${item.photos!.length} photos` : ''}
                        {hasLinks ? ` · ${item.links!.length} refs` : ''}
                      </p>
                    )}
                  </div>
                </div>
                <ChevronDown
                  size={15}
                  className={cn(
                    'shrink-0 text-[#5E5B55] dark:text-[#A9A7A1] transition-transform duration-200',
                    isExpanded && 'rotate-180 text-[#2236F0] dark:text-[#C9CEFF]'
                  )}
                />
              </button>

              {isExpanded && (
                <div className="border-t border-[#E5E1D8] dark:border-[#242429] px-3.5 sm:px-4 pb-4 pt-3.5 space-y-4 animate-fade-in">
                  {item.description && (
                    <p className="text-[13px] sm:text-[13.5px] text-[#5E5B55] dark:text-[#A9A7A1] leading-[1.6]">
                      {item.description}
                    </p>
                  )}

                  {item.details && item.details.length > 0 && (
                    <ul className="space-y-1.5">
                      {item.details.map((detail, idx) => (
                        <li
                          key={`${item.id}-detail-${idx}`}
                          className="text-[12.5px] sm:text-[13px] text-foreground/85 flex gap-2 leading-relaxed"
                        >
                          <span className="shrink-0 text-[#2236F0] dark:text-[#C9CEFF]">•</span>
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {item.tags && item.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-0.5 rounded-full bg-[#F3F1EC] dark:bg-[#0F0F10] font-mono text-[10px] text-[#5E5B55] dark:text-[#A9A7A1]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  {hasPhotos && (
                    <div className="space-y-2 border-t border-[#ECE8DF] dark:border-[#242429] pt-3.5">
                      <p className="font-mono text-[9.5px] uppercase tracking-[0.06em] text-[#5E5B55] dark:text-[#A9A7A1]">
                        Documentation Photos ({item.photos!.length})
                      </p>
                      <PhotoCarousel photos={item.photos!} title={item.title} compact />
                    </div>
                  )}

                  {hasLinks && (
                    <div className="space-y-2.5 border-t border-[#ECE8DF] dark:border-[#242429] pt-3.5">
                      <p className="font-mono text-[9.5px] uppercase tracking-[0.06em] text-[#5E5B55] dark:text-[#A9A7A1]">
                        Articles &amp; Reference Snapshots
                      </p>
                      <ArticleSnapshotCards items={item.links!} compact />
                    </div>
                  )}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
