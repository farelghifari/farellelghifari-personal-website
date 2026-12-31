'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight, Briefcase, FlaskConical, LayoutDashboard, Newspaper } from 'lucide-react'
import { Reveal, SpotlightCard } from '@/components/interactive-primitives'
import { useDetailPopup } from '@/components/detail-popup-modal'
import { WebShowcaseMockup } from '@/components/web-showcase-mockup'
import { allProjects } from '@/data/projects'

export default function ProjectsPage() {
  const { openDetail } = useDetailPopup()
  const [filter, setFilter] = useState<'all' | 'digital' | 'business' | 'engineering'>('all')

  const visible =
    filter === 'all' ? allProjects : allProjects.filter((p) => p.category === filter)

  const counts = {
    all: allProjects.length,
    digital: allProjects.filter((p) => p.category === 'digital').length,
    business: allProjects.filter((p) => p.category === 'business').length,
    engineering: allProjects.filter((p) => p.category === 'engineering').length,
  }

  return (
    <div className="f-ink min-h-[calc(100vh-80px)] px-4 sm:px-8 lg:px-14 pt-22 sm:pt-32 pb-16 sm:pb-24">
      <div className="mx-auto max-w-5xl space-y-7 sm:space-y-12">
        <div className="space-y-3 sm:space-y-5">
          <span className="font-mono text-[10.5px] sm:text-[12px] tracking-[0.03em] text-[#2236F0] dark:text-[#C9CEFF]">
            ARCHIVE / PROJECTS
          </span>
          <h1 className="font-[family-name:var(--font-display)] text-[clamp(32px,6vw,72px)] font-semibold leading-[1.02] tracking-[-0.035em]">
            Projects
          </h1>
          <p className="max-w-2xl text-[14px] sm:text-[17px] leading-[1.5] text-[#5E5B55] dark:text-[#A9A7A1]">
            Web systems &amp; dashboards, specialty coffee venture, and published engineering research built across banking operations, F&amp;B, and naval architecture.
          </p>

          {/* Single-row scrollable filter pills on mobile */}
          <div className="flex flex-nowrap sm:flex-wrap items-center gap-2 overflow-x-auto no-scrollbar pt-1">
            {[
              { id: 'all', label: `All (${counts.all})` },
              { id: 'digital', label: `Digital & Web Apps (${counts.digital})` },
              { id: 'engineering', label: `Engineering & Research (${counts.engineering})` },
              { id: 'business', label: `Business & Venture (${counts.business})` },
            ].map((tab) => {
              const active = filter === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() =>
                    setFilter(tab.id as 'all' | 'digital' | 'business' | 'engineering')
                  }
                  className={`shrink-0 rounded-full px-3.5 sm:px-4 py-1.5 sm:py-2 text-[12px] sm:text-[13px] font-medium transition-all duration-150 cursor-pointer active:scale-95 ${
                    active
                      ? 'bg-[#0F0F10] text-[#F3F1EC] dark:bg-[#F3F1EC] dark:text-[#0F0F10]'
                      : 'bg-white text-[#5E5B55] hover:text-[#0F0F10] dark:bg-[#18181B] dark:text-[#A9A7A1] dark:hover:text-[#F3F1EC]'
                  }`}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {visible.map((project, idx) => {
            const refCount = (project.supportingDocuments || []).filter(
              (d) => d.type === 'link' || d.type === 'external'
            ).length
            const photoCount = (project.images || []).filter(Boolean).length

            return (
              <Reveal key={project.id} delay={idx * 45}>
                <SpotlightCard className="h-full rounded-[22px] sm:rounded-[28px]">
                  <Link
                    href={`/projects/${project.id}`}
                    onClick={(e) => {
                      e.preventDefault()
                      openDetail(`/projects/${project.id}`)
                    }}
                    className="group relative z-10 flex h-full flex-col justify-between gap-4 sm:gap-5 rounded-[22px] sm:rounded-[28px] bg-white/86 dark:bg-[#18181B]/82 hover:bg-[#FAF9F6] dark:hover:bg-[#1E1E22] p-4 sm:p-6 transition-all duration-200 hover:-translate-y-1 ring-1 ring-black/5 dark:ring-white/6"
                  >
                    <div className="space-y-4">
                      {/* UI/UX Device Showcase frame on Digital Web Projects */}
                      {project.mockupVariant && project.mockupUrl && (
                        <WebShowcaseMockup
                          variant={project.mockupVariant}
                          title={project.title}
                          urlLabel={project.mockupUrl}
                          previewImage={project.previewImage}
                          compact
                          interactiveZoom={false}
                        />
                      )}

                      <div className="space-y-3 px-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.04em] text-[#5E5B55] dark:text-[#A9A7A1]">
                            {project.category === 'digital' ? (
                              <LayoutDashboard size={13} className="text-[#2236F0] dark:text-[#C9CEFF]" />
                            ) : project.category === 'business' ? (
                              <Briefcase size={13} className="text-[#2236F0] dark:text-[#C9CEFF]" />
                            ) : (
                              <FlaskConical size={13} className="text-[#2236F0] dark:text-[#C9CEFF]" />
                            )}
                            {project.category}
                          </span>
                          <span className="shrink-0 rounded-full bg-[#2236F0] px-2.5 py-0.5 font-mono text-[10px] font-medium text-white dark:bg-[#C9CEFF] dark:text-[#0F0F10]">
                            {project.status}
                          </span>
                        </div>

                        <div className="space-y-1">
                          <h2 className="font-[family-name:var(--font-display)] text-[20px] sm:text-[23px] font-semibold leading-[1.18] tracking-[-0.02em] group-hover:text-[#2236F0] dark:group-hover:text-[#C9CEFF] transition-colors">
                            {project.title}
                          </h2>
                          <p className="text-[13px] font-medium text-[#2236F0] dark:text-[#C9CEFF]">
                            {project.role}
                          </p>
                        </div>

                        <p className="text-[13.5px] sm:text-[14px] leading-[1.58] text-[#5E5B55] dark:text-[#A9A7A1]">
                          {project.summary}
                        </p>

                        {(refCount > 0 || photoCount > 0) && (
                          <div className="inline-flex flex-wrap items-center gap-1.5 pt-0.5">
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8EBFF] dark:bg-[#2236F0]/20 px-2.5 py-1 font-mono text-[10px] font-medium text-[#2236F0] dark:text-[#C9CEFF]">
                              <Newspaper size={11} />
                              {refCount > 0 ? `${refCount} ${refCount === 1 ? 'Article / Ref' : 'Articles / Refs'}` : ''}
                              {refCount > 0 && photoCount > 0 ? ' · ' : ''}
                              {photoCount > 0 ? `${photoCount} Photos` : ''}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="space-y-3.5 px-1">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full bg-[#F3F1EC] dark:bg-[#0F0F10] px-2.5 py-1 font-mono text-[10px] text-[#5E5B55] dark:text-[#A9A7A1]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.04em] text-[#0F0F10] dark:text-[#F3F1EC] group-hover:text-[#2236F0] dark:group-hover:text-[#C9CEFF]">
                        <span>{project.category === 'digital' ? 'Open UI/UX case' : 'Open case'}</span>
                        <ArrowUpRight
                          size={14}
                          className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                        />
                      </div>
                    </div>
                  </Link>
                </SpotlightCard>
              </Reveal>
            )
          })}
        </div>
      </div>
    </div>
  )
}
