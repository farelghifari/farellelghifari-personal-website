'use client'

import React from 'react'
import Link from 'next/link'
import { Calendar, CheckCircle2, MapPin, Newspaper } from 'lucide-react'
import { portfolioData } from '@/data/portfolio'
import { PhotoCarousel } from '@/components/photo-carousel'
import { ArticleSnapshotCards } from '@/components/article-snapshot-cards'
import { Reveal } from '@/components/interactive-primitives'

export default function VolunteeringPage() {
  const allVolunteering = portfolioData.education.flatMap((edu) =>
    (edu.volunteering || []).map((vol) => ({
      ...vol,
      school: edu.school,
    }))
  )

  return (
    <div className="f-ink min-h-[calc(100vh-80px)] px-4 sm:px-8 lg:px-14 pt-22 sm:pt-32 pb-16 sm:pb-24">
      <div className="mx-auto max-w-4xl space-y-8 sm:space-y-10">
        <div className="space-y-3 sm:space-y-4">
          <span className="font-mono text-[10.5px] sm:text-[12px] tracking-[0.03em] text-[#2236F0] dark:text-[#C9CEFF]">
            ARCHIVE / VOLUNTEERING &amp; FIELD IMPACT
          </span>
          <h1 className="font-[family-name:var(--font-display)] text-[clamp(32px,6vw,68px)] font-semibold leading-[1.02] tracking-[-0.035em]">
            Volunteering
          </h1>
          <p className="max-w-2xl text-[14px] sm:text-[17px] leading-[1.55] text-[#5E5B55] dark:text-[#A9A7A1]">
            Community development, K3 safety workshops, and published field articles from KKN Tim 1 Diponegoro University.
          </p>
        </div>

        <div className="space-y-6">
          {allVolunteering.map((item, idx) => {
            const articles = (item.supportingDocuments || []).filter(
              (d) => d.type === 'link' || d.type === 'external'
            )
            const photos = (item.images || []).filter(Boolean).map((src, i) => ({
              src,
              caption: item.imageTitles?.[i],
            }))

            return (
              <Reveal key={item.id} delay={idx * 50}>
                <article className="rounded-[24px] sm:rounded-[30px] bg-white/86 dark:bg-[#18181B]/80 p-5 sm:p-8 shadow-sm ring-1 ring-black/6 dark:ring-white/8 space-y-6">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8EBFF] dark:bg-[#2236F0]/20 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.04em] text-[#2236F0] dark:text-[#C9CEFF]">
                        <Calendar size={11} />
                        {item.startDate} – {item.endDate}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F3F1EC] dark:bg-[#0F0F10] px-3 py-1 font-mono text-[10px] text-[#5E5B55] dark:text-[#A9A7A1]">
                        <MapPin size={11} />
                        Ngancar Village, Giriwoyo, Wonogiri
                      </span>
                      {articles.length > 0 && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E3F4EF] dark:bg-[#247A68]/25 px-3 py-1 font-mono text-[10px] font-medium text-[#176152] dark:text-[#7CE0C6]">
                          <Newspaper size={11} />
                          {articles.length} Published Articles · {photos.length} Photos
                        </span>
                      )}
                    </div>

                    <div className="space-y-1">
                      <h2 className="font-[family-name:var(--font-display)] text-[22px] sm:text-[30px] font-semibold leading-[1.15] tracking-[-0.025em]">
                        {item.organization}
                      </h2>
                      <p className="text-[14px] sm:text-[15.5px] font-medium text-[#2236F0] dark:text-[#C9CEFF]">
                        {item.role}
                      </p>
                    </div>

                    <p className="text-[14px] sm:text-[15.5px] leading-[1.68] text-[#5E5B55] dark:text-[#A9A7A1]">
                      {item.description}
                    </p>
                  </div>

                  {photos.length > 0 && (
                    <div className="space-y-2.5">
                      <h3 className="font-mono text-[10.5px] uppercase tracking-[0.06em] text-[#2236F0] dark:text-[#C9CEFF]">
                        Documentation Carousel ({photos.length} Photos)
                      </h3>
                      <PhotoCarousel photos={photos} title={item.organization} />
                    </div>
                  )}

                  {articles.length > 0 && (
                    <div className="space-y-2.5 pt-2 border-t border-[#E5E1D8] dark:border-[#242429]">
                      <h3 className="font-mono text-[10.5px] uppercase tracking-[0.06em] text-[#2236F0] dark:text-[#C9CEFF]">
                        Published Articles &amp; Field Snapshots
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
                      />
                    </div>
                  )}

                  {item.impact.length > 0 && (
                    <div className="space-y-2.5 pt-2 border-t border-[#E5E1D8] dark:border-[#242429]">
                      <h3 className="font-mono text-[10.5px] uppercase tracking-[0.06em] text-[#5E5B55] dark:text-[#A9A7A1]">
                        Key Impact
                      </h3>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {item.impact.map((point, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 rounded-[14px] bg-[#F3F1EC] dark:bg-[#151518] p-3 text-[13px] leading-relaxed text-foreground/90"
                          >
                            <CheckCircle2
                              size={14}
                              className="mt-0.5 shrink-0 text-[#2236F0] dark:text-[#C9CEFF]"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#E5E1D8] dark:border-[#242429]">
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
                    <Link
                      href="/education/edu-1"
                      className="font-mono text-[11px] font-medium text-[#2236F0] dark:text-[#C9CEFF] hover:underline"
                    >
                      View Diponegoro University →
                    </Link>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </div>
  )
}
