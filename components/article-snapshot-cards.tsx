'use client'

import React from 'react'
import Image from 'next/image'
import { ArrowUpRight, BookOpen, Globe, Newspaper } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface ArticleSnapshotItem {
  id?: string
  title: string
  url: string
  source?: string
  excerpt?: string
  thumbnail?: string
  publishedAt?: string
}

function getHostname(rawUrl: string): string {
  try {
    return new URL(rawUrl).hostname.replace(/^www\./, '')
  } catch {
    return 'external'
  }
}

function getBadgeMeta(host: string): { label: string; bg: string; icon: 'news' | 'book' | 'globe' } {
  if (host.includes('doi.org') || host.includes('its.ac.id')) {
    return { label: 'SINTA 2', bg: 'bg-[#0E1233] text-[#C9CEFF]', icon: 'book' }
  }
  if (host.includes('garuda.')) {
    return { label: 'GARUDA', bg: 'bg-[#173A5E] text-[#A8D5FF]', icon: 'book' }
  }
  if (host.includes('researchgate.')) {
    return { label: 'RG', bg: 'bg-[#0E4037] text-[#7CE0C6]', icon: 'book' }
  }
  if (host.includes('wikipedia.')) {
    return { label: 'WIKI', bg: 'bg-[#1E1E22] text-[#F3F1EC]', icon: 'book' }
  }
  if (host.includes('undip.ac.id')) {
    return { label: 'UNDIP', bg: 'bg-[#0E1233] text-[#E9C46A]', icon: 'news' }
  }
  if (host.includes('kompasiana.')) {
    return { label: 'ARTICLE', bg: 'bg-[#1D2F52] text-[#C9CEFF]', icon: 'news' }
  }
  if (host.includes('instagram.')) {
    return { label: 'IG', bg: 'bg-[#2C1A35] text-[#F2B5D4]', icon: 'globe' }
  }
  return { label: 'LINK', bg: 'bg-[#1E1E22] text-[#C9CEFF]', icon: 'globe' }
}

interface ArticleSnapshotCardsProps {
  items: ArticleSnapshotItem[]
  compact?: boolean
}

export function ArticleSnapshotCards({ items, compact = false }: ArticleSnapshotCardsProps) {
  if (!items || items.length === 0) return null

  return (
    <div className="grid grid-cols-1 gap-2.5 sm:gap-3">
      {items.map((item) => {
        const host = item.source || getHostname(item.url)
        const badge = getBadgeMeta(item.url.toLowerCase())

        return (
          <a
            key={item.id || item.url}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              'group flex flex-col sm:flex-row items-stretch gap-3 overflow-hidden rounded-[16px] sm:rounded-[18px]',
              'bg-white dark:bg-[#1E1E22] ring-1 ring-black/6 dark:ring-white/8',
              'hover:ring-[#2236F0]/45 dark:hover:ring-[#C9CEFF]/40 hover:bg-[#FAF9F6] dark:hover:bg-[#23232A]',
              'transition-all duration-200 p-2.5 sm:p-3 text-left'
            )}
          >
            {/* Thumbnail or Editorial Source Badge */}
            {item.thumbnail ? (
              <div
                className={cn(
                  'relative shrink-0 overflow-hidden rounded-[11px] bg-[#ECE8DF] dark:bg-[#0F0F10]',
                  compact
                    ? 'h-32 sm:h-auto sm:w-[132px] aspect-[16/10] sm:aspect-auto'
                    : 'h-36 sm:h-auto sm:w-[144px] aspect-[16/10] sm:aspect-auto'
                )}
              >
                <Image
                  src={item.thumbnail}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 90vw, 150px"
                  className="object-cover object-center transition-transform duration-300 group-hover:scale-[1.05]"
                />
              </div>
            ) : (
              <div
                className={cn(
                  'flex shrink-0 sm:flex-col items-center justify-center gap-1.5 rounded-[11px] px-3 py-2.5 sm:w-[88px]',
                  badge.bg
                )}
              >
                {badge.icon === 'book' && <BookOpen size={16} />}
                {badge.icon === 'news' && <Newspaper size={16} />}
                {badge.icon === 'globe' && <Globe size={16} />}
                <span className="font-mono text-[9.5px] font-semibold tracking-[0.06em]">
                  {badge.label}
                </span>
              </div>
            )}

            {/* Snapshot Copy */}
            <div className="min-w-0 flex-1 flex flex-col justify-between gap-1.5 py-0.5 pr-1">
              <div className="space-y-1">
                <div className="flex items-center justify-between gap-2 font-mono text-[9.5px] uppercase tracking-[0.04em] text-[#5E5B55] dark:text-[#A9A7A1]">
                  <span className="truncate">
                    {host}
                    {item.publishedAt ? ` · ${item.publishedAt}` : ''}
                  </span>
                  <ArrowUpRight
                    size={13}
                    className="shrink-0 text-[#2236F0] dark:text-[#C9CEFF] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </div>

                <h5 className="text-[13px] sm:text-[13.5px] font-semibold leading-[1.3] text-foreground group-hover:text-[#2236F0] dark:group-hover:text-[#C9CEFF] transition-colors line-clamp-2">
                  {item.title}
                </h5>

                {item.excerpt && (
                  <p className="text-[11.5px] sm:text-[12px] leading-[1.5] text-[#5E5B55] dark:text-[#A9A7A1] line-clamp-2">
                    {item.excerpt}
                  </p>
                )}
              </div>

              <span className="inline-flex items-center gap-1 font-mono text-[10px] font-medium text-[#2236F0] dark:text-[#C9CEFF] pt-0.5">
                Read source
                <ArrowUpRight size={10} />
              </span>
            </div>
          </a>
        )
      })}
    </div>
  )
}
