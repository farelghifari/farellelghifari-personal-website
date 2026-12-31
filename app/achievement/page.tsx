'use client'

import React from 'react'
import { Award, Calendar, Newspaper } from 'lucide-react'
import { portfolioData } from '@/data/portfolio'
import { PhotoCarousel } from '@/components/photo-carousel'
import { ArticleSnapshotCards } from '@/components/article-snapshot-cards'
import { Reveal } from '@/components/interactive-primitives'

export default function AchievementsPage() {
  const allAchievements = portfolioData.education.flatMap((edu) =>
    (edu.achievements || []).map((ach) => ({
      ...ach,
      school: edu.school,
    }))
  )

  return (
    <div className="f-ink min-h-[calc(100vh-80px)] px-4 sm:px-8 lg:px-14 pt-22 sm:pt-32 pb-16 sm:pb-24">
      <div className="mx-auto max-w-4xl space-y-8 sm:space-y-10">
        <div className="space-y-3 sm:space-y-4">
          <span className="font-mono text-[10.5px] sm:text-[12px] tracking-[0.03em] text-[#2236F0] dark:text-[#C9CEFF]">
            ARCHIVE / ACHIEVEMENTS &amp; PRESS
          </span>
          <h1 className="font-[family-name:var(--font-display)] text-[clamp(32px,6vw,68px)] font-semibold leading-[1.02] tracking-[-0.035em]">
            Achievements
          </h1>
          <p className="max-w-2xl text-[14px] sm:text-[17px] leading-[1.55] text-[#5E5B55] dark:text-[#A9A7A1]">
            International and national awards, press coverage, official registries, and documentation photos.
          </p>
        </div>

        <div className="space-y-6">
          {allAchievements.map((item, idx) => {
            const articles = (item.supportingDocuments || []).filter(
              (d) => d.type === 'link' || d.type === 'external'
            )
            const hasRealPhotos = (item.images || []).some((src) =>
              src.startsWith('/images/evidence/')
            )
            const photos = hasRealPhotos
              ? (item.images || []).filter(Boolean).map((src, i) => ({
                  src,
                  caption: item.imageTitles?.[i],
                }))
              : []

            return (
              <Reveal key={item.id} delay={idx * 45}>
                <article className="rounded-[24px] sm:rounded-[30px] bg-white/86 dark:bg-[#18181B]/80 p-5 sm:p-7 shadow-sm ring-1 ring-black/6 dark:ring-white/8 space-y-5">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8EBFF] dark:bg-[#2236F0]/20 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.04em] text-[#2236F0] dark:text-[#C9CEFF]">
                        <Award size={11} />
                        {item.category}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F3F1EC] dark:bg-[#0F0F10] px-3 py-1 font-mono text-[10px] text-[#5E5B55] dark:text-[#A9A7A1]">
                        <Calendar size={11} />
                        {item.date} · {item.school}
                      </span>
                      {(articles.length > 0 || photos.length > 0) && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E3F4EF] dark:bg-[#247A68]/25 px-3 py-1 font-mono text-[10px] font-medium text-[#176152] dark:text-[#7CE0C6]">
                          <Newspaper size={11} />
                          {articles.length > 0 ? `${articles.length} Refs` : ''}
                          {articles.length > 0 && photos.length > 0 ? ' · ' : ''}
                          {photos.length > 0 ? `${photos.length} Photos` : ''}
                        </span>
                      )}
                    </div>

                    <h2 className="font-[family-name:var(--font-display)] text-[20px] sm:text-[25px] font-semibold leading-[1.2] tracking-[-0.02em]">
                      {item.title}
                    </h2>

                    <p className="text-[14px] sm:text-[15px] leading-[1.65] text-[#5E5B55] dark:text-[#A9A7A1]">
                      {item.description}
                    </p>
                  </div>

                  {photos.length > 0 && (
                    <PhotoCarousel photos={photos} title={item.title} compact />
                  )}

                  {articles.length > 0 && (
                    <div className="space-y-2 pt-2 border-t border-[#E5E1D8] dark:border-[#242429]">
                      <h3 className="font-mono text-[10px] uppercase tracking-[0.06em] text-[#2236F0] dark:text-[#C9CEFF]">
                        Featured Articles &amp; Verification
                      </h3>
                      <ArticleSnapshotCards
                        items={articles.map((d) => ({
                          id: d.id,
                          title: d.title,
                          url: d.url,
                          source: d.source,
                          excerpt: d.excerpt,
                          thumbnail: d.thumbnail,
                          publishedAt: d.publishedAt,
                        }))}
                        compact
                      />
                    </div>
                  )}

                  {item.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-[#F3F1EC] dark:bg-[#0F0F10] px-2.5 py-1 font-mono text-[10px] text-[#5E5B55] dark:text-[#A9A7A1]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </div>
  )
}
