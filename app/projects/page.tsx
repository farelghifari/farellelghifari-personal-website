'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight, Briefcase, FlaskConical } from 'lucide-react'
import { Reveal, SpotlightCard } from '@/components/interactive-primitives'
import { useDetailPopup } from '@/components/detail-popup-modal'

interface ProjectCardProps {
  id: string
  category: 'business' | 'engineering'
  title: string
  role: string
  status: string
  summary: string
  tags: string[]
}

const allProjects: ProjectCardProps[] = [
  {
    id: 'business-1',
    category: 'business',
    title: 'Do Not Disturb Coffee & Co',
    role: 'Founder, CEO & Owner',
    status: 'Ongoing',
    summary:
      'Founded and operating a specialty coffee business, overseeing brand development, supply chain management, financial planning, and team leadership.',
    tags: ['Entrepreneurship', 'Business Operations', 'Leadership', 'Brand', 'F&B'],
  },
  {
    id: 'engineering-1',
    category: 'engineering',
    title: 'Undergraduate Thesis — Naval Architecture',
    role: 'Main Researcher, Diponegoro University',
    status: 'Published',
    summary:
      'In-depth engineering analysis on marine vessel systems, focusing on systematic evaluation of structural and operational parameters. Published in an accredited academic journal.',
    tags: ['Naval Architecture', 'Marine Engineering', 'Research', 'Publication'],
  },
  {
    id: 'engineering-2',
    category: 'engineering',
    title: 'Research of Marine & Technology Diponegoro University',
    role: 'Senior Electrical Engineer & Safety Consultant',
    status: 'Completed',
    summary:
      'Collaborative academic research focusing on technical analysis and data-driven investigation of marine engineering systems, bridging theoretical study and applied engineering.',
    tags: ['Marine Technology', 'Academic Research', 'Engineering Analysis'],
  },
]

export default function ProjectsPage() {
  const { openDetail } = useDetailPopup()
  const [filter, setFilter] = useState<'all' | 'business' | 'engineering'>('all')

  const visible =
    filter === 'all' ? allProjects : allProjects.filter((p) => p.category === filter)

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
            Business ventures, engineering research, and technical initiatives built across F&amp;B and marine engineering.
          </p>

          {/* Single-row scrollable filter pills on mobile */}
          <div className="flex flex-nowrap sm:flex-wrap items-center gap-2 overflow-x-auto no-scrollbar pt-1">
            {[
              { id: 'all', label: `All (${allProjects.length})` },
              { id: 'business', label: 'Business & Leadership' },
              { id: 'engineering', label: 'Engineering & Research' },
            ].map((tab) => {
              const active = filter === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id as 'all' | 'business' | 'engineering')}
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-5">
          {visible.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 50}>
              <SpotlightCard className="h-full rounded-[22px] sm:rounded-[28px]">
                <Link
                  href={`/projects/${project.id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    openDetail(`/projects/${project.id}`)
                  }}
                  className="group relative z-10 flex h-full min-h-[210px] sm:min-h-[290px] flex-col justify-between gap-4 sm:gap-6 rounded-[22px] sm:rounded-[28px] bg-white dark:bg-[#18181B] hover:bg-[#FAF9F6] dark:hover:bg-[#1E1E22] p-5 sm:p-8 transition-all duration-200 hover:-translate-y-1"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.04em] text-[#5E5B55] dark:text-[#A9A7A1]">
                        {project.category === 'business' ? (
                          <Briefcase size={13} className="text-[#2236F0] dark:text-[#C9CEFF]" />
                        ) : (
                          <FlaskConical size={13} className="text-[#2236F0] dark:text-[#C9CEFF]" />
                        )}
                        {project.category}
                      </span>
                      <span className="rounded-full bg-[#2236F0] px-2.5 py-0.5 font-mono text-[10.5px] font-medium text-white dark:bg-[#C9CEFF] dark:text-[#0F0F10]">
                        {project.status}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <h2 className="font-[family-name:var(--font-display)] text-[24px] font-semibold leading-[1.18] tracking-[-0.02em] group-hover:text-[#2236F0] dark:group-hover:text-[#C9CEFF] transition-colors">
                        {project.title}
                      </h2>
                      <p className="text-[13.5px] font-medium text-[#2236F0] dark:text-[#C9CEFF]">
                        {project.role}
                      </p>
                    </div>

                    <p className="text-[14.5px] leading-[1.6] text-[#5E5B55] dark:text-[#A9A7A1]">
                      {project.summary}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-[#F3F1EC] dark:bg-[#0F0F10] px-2.5 py-1 font-mono text-[10.5px] text-[#5E5B55] dark:text-[#A9A7A1]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-1.5 font-mono text-[11.5px] uppercase tracking-[0.04em] text-[#0F0F10] dark:text-[#F3F1EC] group-hover:text-[#2236F0] dark:group-hover:text-[#C9CEFF]">
                      <span>Open case</span>
                      <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </div>
                  </div>
                </Link>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  )
}
