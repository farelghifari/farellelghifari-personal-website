'use client'

import React, { useEffect, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import Image from 'next/image'
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Globe,
  X,
} from 'lucide-react'
import { cn } from '@/lib/utils'

export interface InstagramPostItem {
  id: string
  image: string
  label: string
  caption: string
  tag: string
}

export interface InstagramFeedConfig {
  handle: string
  displayName: string
  profileUrl: string
  websiteUrl?: string
  websiteLabel?: string
  avatar: string
  bio: string
  stats: {
    posts: number
    followers: number
    following: number
  }
  categories: string[]
  posts: InstagramPostItem[]
}

export const ODP345_INSTAGRAM_FEED: InstagramFeedConfig = {
  handle: 'odpmandiri.345',
  displayName: 'ODP Bank Mandiri, Batch 345',
  profileUrl: 'https://www.instagram.com/odpmandiri.345/',
  websiteUrl: 'https://www.odpmandiri-batch345.xyz/',
  websiteLabel: 'odpmandiri-batch345.xyz',
  avatar: '/images/projects/odp345/ig-avatar.jpg',
  bio: 'Shared documentation of Bank Mandiri Officer Development Program Batch 345, covering training sessions, cohort teamwork, WholesaleX milestones, and the launch of our batch portal.',
  stats: {
    posts: 36,
    followers: 62,
    following: 37,
  },
  categories: ['All', 'Cohort', 'Portal', 'Classroom', 'Mentoring'],
  posts: [
    {
      id: 'ig-1',
      image: '/images/projects/odp345/ig-post-1.jpg',
      label: 'Full Cohort Portrait',
      caption: 'Full portrait of the 29 ODP Bank Mandiri Batch 345 candidates across the development program.',
      tag: 'Cohort',
    },
    {
      id: 'ig-2',
      image: '/images/projects/odp345/ig-post-6.jpg',
      label: 'Batch 345 Portal Launch',
      caption: 'Launch of odpmandiri-batch345.xyz as a single portal for GPS attendance, academics, WholesaleX, and AI assistance.',
      tag: 'Portal',
    },
    {
      id: 'ig-3',
      image: '/images/projects/odp345/ig-post-3.jpg',
      label: 'Classroom Session',
      caption: 'Everyday moments in class at Mandiri University, working through cases and growing alongside Batch 345.',
      tag: 'Classroom',
    },
    {
      id: 'ig-4',
      image: '/images/projects/odp345/ig-post-4.jpg',
      label: 'APU-PPT Workshop',
      caption: 'Teamwork during the APU-PPT learning session, building a compliance-first mindset for banking operations.',
      tag: 'Classroom',
    },
    {
      id: 'ig-5',
      image: '/images/projects/odp345/ig-post-2.jpg',
      label: 'Mentoring & Review',
      caption: 'Academic evaluation and mentoring session to sharpen our WholesaleX capstone architecture and delivery.',
      tag: 'Mentoring',
    },
    {
      id: 'ig-6',
      image: '/images/projects/odp345/ig-post-5.jpg',
      label: 'Batch 345 Community',
      caption: 'Celebrating milestones and cross-city collaboration with colleagues from 17 cities across Indonesia.',
      tag: 'Cohort',
    },
  ],
}

export function InstagramFeedCard({
  config,
  embedded = false,
}: {
  config: InstagramFeedConfig
  embedded?: boolean
}) {
  const [selectedCat, setSelectedCat] = useState<string>('All')
  const [activeIdx, setActiveIdx] = useState<number | null>(null)
  const [mounted, setMounted] = useState(false)

  const filteredPosts = useMemo(() => {
    if (selectedCat === 'All') return config.posts
    return config.posts.filter((p) => p.tag === selectedCat)
  }, [config.posts, selectedCat])

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    setActiveIdx(null)
  }, [selectedCat])

  useEffect(() => {
    if (activeIdx === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIdx(null)
      if (e.key === 'ArrowRight') {
        setActiveIdx((i) =>
          i === null ? null : (i + 1) % filteredPosts.length
        )
      }
      if (e.key === 'ArrowLeft') {
        setActiveIdx((i) =>
          i === null ? null : (i - 1 + filteredPosts.length) % filteredPosts.length
        )
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [activeIdx, filteredPosts.length])

  const activePost = activeIdx !== null ? filteredPosts[activeIdx] : null

  return (
    <section
      className={cn(
        'rounded-[24px] sm:rounded-[28px] overflow-hidden shadow-sm ring-1 ring-black/5 dark:ring-white/8',
        embedded ? 'bg-white dark:bg-[#18181B]' : 'bg-white/85 dark:bg-[#18181B]/78'
      )}
    >
      {/* Editorial Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/6 dark:border-white/8 px-5 sm:px-7 py-3.5">
        <span className="font-mono text-[10.5px] uppercase tracking-[0.06em] text-[#2236F0] dark:text-[#C9CEFF]">
          Cohort Archive · Community Journal
        </span>
        <a
          href={config.profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full bg-[#F3F1EC] hover:bg-[#E8EBFF] hover:text-[#2236F0] dark:bg-[#0F0F10] dark:hover:bg-[#242429] dark:hover:text-[#C9CEFF] px-3.5 py-1 text-[11.5px] font-medium text-foreground transition-colors"
        >
          <span>@{config.handle}</span>
          <ExternalLink size={11} />
        </a>
      </div>

      {/* Main Content */}
      <div className="p-5 sm:p-7 space-y-5">
        {/* Identity & Metrics Row */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-4 min-w-0">
            <div className="relative h-14 w-14 sm:h-16 sm:w-16 shrink-0 overflow-hidden rounded-[16px] bg-[#0F0F10] ring-1 ring-black/8 dark:ring-white/12">
              <Image
                src={config.avatar}
                alt={config.displayName}
                fill
                sizes="64px"
                className="object-cover"
              />
            </div>

            <div className="min-w-0 space-y-1.5">
              <div className="space-y-0.5">
                <h3 className="text-[17px] sm:text-[19px] font-semibold tracking-tight text-foreground leading-snug">
                  {config.displayName}
                </h3>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[12.5px] text-[#5E5B55] dark:text-[#A9A7A1]">
                  <span className="font-mono text-[11.5px]">@{config.handle}</span>
                  {config.websiteUrl && (
                    <a
                      href={config.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#2236F0] dark:text-[#C9CEFF] hover:underline"
                    >
                      <Globe size={12} />
                      <span>{config.websiteLabel || config.websiteUrl}</span>
                    </a>
                  )}
                </div>
              </div>

              <p className="text-[13px] sm:text-[13.5px] leading-[1.6] text-[#5E5B55] dark:text-[#A9A7A1] max-w-lg">
                {config.bio}
              </p>
            </div>
          </div>

          {/* Minimalist Stat Strip */}
          <div className="grid grid-cols-3 shrink-0 divide-x divide-black/8 dark:divide-white/10 rounded-[14px] bg-[#F7F5F0] dark:bg-[#111114] px-2 py-2.5 sm:min-w-[230px]">
            {[
              { label: 'Posts', value: config.stats.posts },
              { label: 'Followers', value: config.stats.followers },
              { label: 'Following', value: config.stats.following },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col items-center px-3">
                <span className="text-[15px] font-semibold tabular-nums text-foreground">
                  {stat.value}
                </span>
                <span className="font-mono text-[9.5px] uppercase tracking-[0.05em] text-[#5E5B55] dark:text-[#A9A7A1]">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Clean Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-black/6 dark:border-white/8 pt-4">
          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter cohort archive">
            {config.categories.map((cat) => {
              const active = selectedCat === cat
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCat(cat)}
                  className={cn(
                    'rounded-full px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.04em] transition-colors cursor-pointer',
                    active
                      ? 'bg-[#0F0F10] text-[#F3F1EC] dark:bg-[#F3F1EC] dark:text-[#0F0F10]'
                      : 'bg-[#F3F1EC] text-[#5E5B55] hover:bg-[#E8EBFF] hover:text-[#2236F0] dark:bg-[#0F0F10] dark:text-[#A9A7A1] dark:hover:bg-[#242429] dark:hover:text-[#C9CEFF]'
                  )}
                >
                  {cat}
                </button>
              )
            })}
          </div>
          <span className="font-mono text-[10px] text-[#5E5B55] dark:text-[#A9A7A1]">
            {filteredPosts.length} moments · Click to expand
          </span>
        </div>

        {/* Refined 3x2 Visual Archive Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3">
          {filteredPosts.map((post, idx) => (
            <button
              key={post.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className="group flex flex-col overflow-hidden rounded-[14px] bg-[#F7F5F0] dark:bg-[#111114] ring-1 ring-black/5 dark:ring-white/8 text-left transition-all hover:ring-[#2236F0]/40 dark:hover:ring-[#C9CEFF]/40 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2236F0]"
              aria-label={`Preview cohort photo: ${post.label}`}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0F0F10]">
                <Image
                  src={post.image}
                  alt={post.label}
                  fill
                  sizes="(max-width: 640px) 46vw, 240px"
                  className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="flex items-center justify-between gap-2 px-3 py-2.5">
                <span className="truncate text-[12px] font-medium text-foreground">
                  {post.label}
                </span>
                <span className="shrink-0 font-mono text-[9.5px] uppercase tracking-[0.04em] text-[#5E5B55] dark:text-[#A9A7A1]">
                  {post.tag}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Clean Editorial Lightbox Modal */}
      {mounted &&
        activePost &&
        activeIdx !== null &&
        createPortal(
          <div
            className="fixed inset-0 z-[130] flex items-center justify-center bg-black/82 backdrop-blur-sm p-4"
            role="dialog"
            aria-modal="true"
            aria-label={`Cohort photo preview: ${activePost.label}`}
            onClick={() => setActiveIdx(null)}
          >
            <div
              className="relative w-full max-w-3xl overflow-hidden rounded-[22px] bg-white dark:bg-[#141417] ring-1 ring-white/12 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-[16/10] w-full bg-black">
                <Image
                  src={activePost.image}
                  alt={activePost.label}
                  fill
                  sizes="(max-width: 768px) 92vw, 760px"
                  className="object-contain"
                />
                {filteredPosts.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIdx(
                          (activeIdx - 1 + filteredPosts.length) %
                            filteredPosts.length
                        )
                      }
                      aria-label="Previous photo"
                      className="absolute left-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-black/55 text-white hover:bg-black/80 transition-colors cursor-pointer"
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIdx((activeIdx + 1) % filteredPosts.length)
                      }
                      aria-label="Next photo"
                      className="absolute right-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-black/55 text-white hover:bg-black/80 transition-colors cursor-pointer"
                    >
                      <ChevronRight size={18} />
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={() => setActiveIdx(null)}
                  aria-label="Close preview"
                  className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/55 text-white hover:bg-black/80 transition-colors cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-5 sm:p-6">
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.05em] text-[#2236F0] dark:text-[#C9CEFF]">
                    <span>{activePost.tag}</span>
                    <span className="text-[#5E5B55] dark:text-[#A9A7A1]">
                      {activeIdx + 1} / {filteredPosts.length}
                    </span>
                  </div>
                  <h4 className="text-[15.5px] font-semibold text-foreground">
                    {activePost.label}
                  </h4>
                  <p className="text-[13.5px] leading-[1.55] text-[#5E5B55] dark:text-[#A9A7A1]">
                    {activePost.caption}
                  </p>
                </div>

                <a
                  href={config.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#0F0F10] dark:bg-[#F3F1EC] px-4 py-2 text-[12px] font-semibold text-[#F3F1EC] dark:text-[#0F0F10] hover:opacity-90 transition-opacity"
                >
                  <span>Open Account</span>
                  <ExternalLink size={12} />
                </a>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  )
}
