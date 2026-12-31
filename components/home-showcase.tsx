'use client'

import React, { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Compass,
  Github,
  Linkedin,
} from 'lucide-react'
import { portfolioData, type IExperience, type IAchievement } from '@/data/portfolio'
import {
  PhaseCard,
  QuickViewModal,
  Reveal,
  SpotlightCard,
} from '@/components/interactive-primitives'
import { useContactModal } from '@/components/contact-modal'
import { useDetailPopup } from '@/components/detail-popup-modal'

const featuredProjects = [
  {
    id: 'business-1',
    title: 'Do Not Disturb Coffee & Co',
    role: 'Founder, CEO & Owner',
    status: 'Ongoing',
    summary:
      'Founded and operating a specialty coffee venture overseeing brand development, supply chain, financial planning, and team leadership.',
    highlights: [
      'Built brand identity, menu strategy, and end-to-end daily store operations.',
      'Managed supplier sourcing, inventory cycles, COGS, and financial planning.',
      'Led store team scheduling, quality consistency, and customer experience.',
    ],
    tags: ['F&B Venture', 'Operations', 'Brand', 'Leadership'],
  },
  {
    id: 'engineering-1',
    title: 'Undergraduate Thesis — Naval Architecture',
    role: 'Main Researcher, Diponegoro University',
    status: 'Published',
    summary:
      'Systematic engineering analysis of marine vessel structural and operational parameters, published in an accredited academic journal.',
    highlights: [
      'Conducted technical modeling and parameter evaluation of marine vessel systems.',
      'Structured quantitative validation linking theory with practical ship design.',
      'Published research findings in an accredited academic journal.',
    ],
    tags: ['Naval Architecture', 'Research', 'Marine', 'Publication'],
  },
  {
    id: 'engineering-2',
    title: 'Research of Marine & Technology Diponegoro University',
    role: 'Senior Electrical Engineer & Safety Consultant',
    status: 'Completed',
    summary:
      'Applied research and data-driven engineering investigation connecting marine theory with real-world electric boat systems.',
    highlights: [
      'Supported electrical propulsion architecture and safety compliance reviews.',
      'Collaborated across multidisciplinary teams preparing competitive prototypes.',
      'Contributed to international competition readiness and documentation.',
    ],
    tags: ['Marine Tech', 'Safety', 'Electrical', 'Teamwork'],
  },
]

const skillTones = {
  cobalt: {
    pill: 'bg-[#E8EBFF] text-[#1A29B8] dark:bg-[#19204A] dark:text-[#C9CEFF]',
    dot: 'bg-[#2236F0] dark:bg-[#7A8DFF]',
  },
  teal: {
    pill: 'bg-[#E1F1EC] text-[#17594C] dark:bg-[#122B27] dark:text-[#9BE0CF]',
    dot: 'bg-[#247A68] dark:bg-[#4CC9AA]',
  },
  amber: {
    pill: 'bg-[#F7ECDC] text-[#7D4B16] dark:bg-[#2E2113] dark:text-[#F2CE9B]',
    dot: 'bg-[#C47624] dark:bg-[#E8A855]',
  },
  steel: {
    pill: 'bg-[#E4EDF6] text-[#224970] dark:bg-[#152436] dark:text-[#B3D2F2]',
    dot: 'bg-[#3B72A8] dark:bg-[#6CA4E0]',
  },
  plum: {
    pill: 'bg-[#EFE8F8] text-[#4E2F7D] dark:bg-[#241A36] dark:text-[#D7C4F5]',
    dot: 'bg-[#784EC0] dark:bg-[#A682E8]',
  },
  coral: {
    pill: 'bg-[#F6E6E2] text-[#7F3229] dark:bg-[#311B18] dark:text-[#F2BFB8]',
    dot: 'bg-[#C25447] dark:bg-[#E68275]',
  },
} as const

type SkillTone = keyof typeof skillTones

const skillsRowA: { label: string; tone: SkillTone }[] = [
  { label: 'Naval Architecture', tone: 'teal' },
  { label: 'Marine Systems', tone: 'steel' },
  { label: 'Export Logistics', tone: 'amber' },
  { label: 'Energy Infrastructure', tone: 'cobalt' },
  { label: 'Electrical Safety', tone: 'coral' },
  { label: 'Supply Chain', tone: 'teal' },
  { label: 'Project Operations', tone: 'plum' },
  { label: 'Business Leadership', tone: 'amber' },
]

const skillsRowB: { label: string; tone: SkillTone }[] = [
  { label: 'CAESAR II', tone: 'cobalt' },
  { label: 'Front-End Development', tone: 'steel' },
  { label: 'UI/UX Design', tone: 'plum' },
  { label: 'Technical Research', tone: 'teal' },
  { label: 'F&B Operations', tone: 'amber' },
  { label: 'Quality & Compliance', tone: 'coral' },
  { label: 'Vessel Surveying', tone: 'steel' },
  { label: 'Strategic Planning', tone: 'cobalt' },
]

const marqueeDomains = [
  'Engineering',
  'Operations',
  'Ventures',
  'Research',
  'Leadership',
  'Energy Systems',
]

const journeyPhases = [
  {
    phase: 'Phase 01',
    period: '2019–2024',
    progress: 100,
    title: 'Naval Architecture at Diponegoro University',
    body: 'Vessel design, structural analysis, and marine tech at Diponegoro University.',
    detail:
      'Completed Bachelor of Naval Architecture coursework spanning hull resistance, propulsion, marine electrical systems, surveying, and ship production while leading student initiatives.',
    link: '/education',
    linkLabel: 'Open education',
  },
  {
    phase: 'Phase 02',
    period: '2022–2023',
    progress: 100,
    title: 'Research & Monaco stage',
    body: 'Innovation Prize at Monaco Energy Boat Challenge 2023 with RMT Diponegoro University.',
    detail:
      'Paired applied marine research with international competition engineering alongside Research of Marine Technology Diponegoro University — bringing home the Innovation Prize in Monaco plus national finalist finishes at KKCTBN 2022 and COMET 3.0.',
    link: '/achievement',
    linkLabel: 'View achievements',
  },
  {
    phase: 'Phase 03',
    period: '2022–Now',
    progress: 85,
    title: 'Digital & venture building',
    body: 'Front-end & UI/UX at GoTo & Zenius, plus Do Not Disturb Coffee & Co.',
    detail:
      'Expanded beyond classical engineering into software engineering, product UI/UX design, and founding an operating F&B business overseeing brand, supply chain, and team operations.',
    link: '/projects',
    linkLabel: 'Explore projects',
  },
  {
    phase: 'Phase 04',
    period: '2024–2025',
    progress: 100,
    title: 'Export ops at Adaro',
    body: 'Export Shipment Supervisor managing vessel docs & L/C compliance.',
    detail:
      'Managed PEB, SI, IMSBC Code, TML, SAI, and PVEB export documentation, coordinated shipping agents, surveyors, and banks under Letter of Credit requirements.',
    link: '/experience',
    linkLabel: 'Open experience',
  },
]

const focusAreas = [
  'Operations & Strategy',
  'Energy & Maritime',
  'Product & Technology',
  'Ventures & Execution',
]

export function HomeShowcase() {
  const stripRef = useRef<HTMLDivElement>(null)
  const wm1Ref = useRef<HTMLSpanElement>(null)
  const wm2Ref = useRef<HTMLSpanElement>(null)

  const [activeTab, setActiveTab] = useState<'projects' | 'achievements' | 'education'>('projects')
  const [activeCardIdx, setActiveCardIdx] = useState(0)
  const [selectedExpIdx, setSelectedExpIdx] = useState<number | null>(null)
  const [selectedProject, setSelectedProject] = useState<(typeof featuredProjects)[number] | null>(null)
  const [selectedAward, setSelectedAward] = useState<IAchievement | null>(null)
  const [selectedPhase, setSelectedPhase] = useState<(typeof journeyPhases)[number] | null>(null)

  const experience = portfolioData.experience
  const { openContact } = useContactModal()
  const { openDetail } = useDetailPopup()
  const education = portfolioData.education[0]
  const achievements = portfolioData.education.flatMap((e) => e.achievements || [])
  const volunteeringCount = portfolioData.education.flatMap((e) => e.volunteering || []).length
  const certCount = portfolioData.certification.length
  const orgCount = portfolioData.organization.length

  useEffect(() => {
    let ticking = false
    const update = () => {
      const y = window.scrollY
      if (wm1Ref.current) {
        wm1Ref.current.style.transform = `translate3d(${-Math.min(y * 0.08, 120)}px, 0, 0)`
      }
      if (wm2Ref.current) {
        const docH = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1)
        const distFromBottom = Math.max(docH - y, 0)
        wm2Ref.current.style.transform = `translate3d(${Math.min(distFromBottom * 0.09, 130)}px, 0, 0)`
      }
      ticking = false
    }
    const onScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(update)
      }
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleStripScroll = () => {
    const el = stripRef.current
    if (!el) return
    const firstCard = el.children[0] as HTMLElement | undefined
    const step = (firstCard?.offsetWidth ?? 320) + 16
    const nextIdx = Math.min(
      experience.length - 1,
      Math.max(0, Math.round(el.scrollLeft / step))
    )
    setActiveCardIdx((prev) => (prev === nextIdx ? prev : nextIdx))
  }

  const scrollToCard = (idx: number) => {
    const el = stripRef.current
    if (!el) return
    const clamped = Math.max(0, Math.min(experience.length - 1, idx))
    const card = el.children[clamped] as HTMLElement | undefined
    if (card) {
      el.scrollTo({ left: card.offsetLeft - el.offsetLeft, behavior: 'smooth' })
      setActiveCardIdx(clamped)
    }
  }

  const selectedExp: IExperience | null =
    selectedExpIdx !== null ? experience[selectedExpIdx] : null

  const shotList = [
    {
      index: '01',
      title: 'Experience',
      short: `${experience.length} roles`,
      href: '/experience',
      desc: `${experience.length} roles across banking & bullion, export operations, marine survey, UI/UX, and software.`,
    },
    {
      index: '02',
      title: 'Projects',
      short: '6 featured',
      href: '/projects',
      desc: 'Web dashboards & systems, specialty coffee venture, Sinta 2 marine thesis, and solar vessel R&D.',
    },
    {
      index: '03',
      title: 'Education',
      short: 'Diponegoro University',
      href: '/education',
      desc: `${education.degree} at ${education.school} (${education.startDate}–${education.endDate}).`,
    },
    {
      index: '04',
      title: 'Certifications',
      short: `${certCount} creds`,
      href: '/certification',
      desc: `${certCount} credentials spanning energy systems, safety, supply chain, and technical tools.`,
    },
    {
      index: '05',
      title: 'Organizations',
      short: `${orgCount} teams`,
      href: '/organization',
      desc: `${orgCount} teams in marine technology research, student leadership, and event execution.`,
    },
    {
      index: '06',
      title: 'Achievements',
      short: `${achievements.length} awards`,
      href: '/achievement',
      desc: `${achievements.length} awards including Monaco Energy Boat Challenge 2023 and KKCTBN 2022.`,
    },
    {
      index: '07',
      title: 'Volunteering',
      short: `${volunteeringCount} active`,
      href: '/volunteering',
      desc: `${volunteeringCount} community service and university outreach initiatives.`,
    },
    {
      index: '08',
      title: 'Contact',
      short: 'Email & CV',
      href: '/contact',
      desc: 'Direct email, phone, social links, CV download, and message form.',
    },
  ]

  return (
    <>
      {/* BAND 2: Editorial Overview (.f-field) */}
      <section className="f-field relative overflow-hidden px-4 sm:px-8 lg:px-14 pt-16 pb-14 sm:pt-24 sm:pb-20 lg:pt-[clamp(112px,12vw,176px)] lg:pb-[clamp(84px,10vw,148px)]">
        <div className="relative z-10 mx-auto max-w-[1440px]">
          <Reveal>
            <h2 className="max-w-[16ch] font-[family-name:var(--font-display)] text-[clamp(26px,4.4vw,60px)] font-semibold leading-[1.04] tracking-[-0.03em] text-balance">
              Multidisciplinary by training, builder by habit.
            </h2>
          </Reveal>
          <Reveal delay={60}>
            <p className="mt-3 sm:mt-6 max-w-[48ch] text-[14px] sm:text-[17px] lg:text-[20px] leading-[1.5] text-[#5E5B55] dark:text-[#A9A7A1]">
              Trained as a naval architect, tested across shipyard floors, energy export logistics, digital product teams, and founding a coffee brand.
            </p>
          </Reveal>

          <Reveal delay={100}>
            <dl className="mt-7 sm:mt-12 lg:mt-14 grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-4 sm:gap-8 max-w-4xl">
              <div className="space-y-1 sm:space-y-2">
                <dt className="font-mono text-[10px] sm:text-[11.5px] uppercase tracking-[0.04em] text-[#5E5B55] dark:text-[#A9A7A1]">
                  Base
                </dt>
                <dd className="text-[13.5px] sm:text-[16px] font-medium">Jakarta, Indonesia</dd>
              </div>
              <div className="space-y-1 sm:space-y-2">
                <dt className="font-mono text-[10px] sm:text-[11.5px] uppercase tracking-[0.04em] text-[#5E5B55] dark:text-[#A9A7A1]">
                  Degree
                </dt>
                <dd className="text-[13.5px] sm:text-[16px] font-medium">B.Eng. Naval Architecture</dd>
              </div>
              <div className="space-y-1 sm:space-y-2">
                <dt className="font-mono text-[10px] sm:text-[11.5px] uppercase tracking-[0.04em] text-[#5E5B55] dark:text-[#A9A7A1]">
                  Focus
                </dt>
                <dd className="text-[13.5px] sm:text-[16px] font-medium">Engineering · Tech · Ops</dd>
              </div>
              <div className="space-y-1 sm:space-y-2">
                <dt className="font-mono text-[10px] sm:text-[11.5px] uppercase tracking-[0.04em] text-[#5E5B55] dark:text-[#A9A7A1]">
                  Track record
                </dt>
                <dd className="text-[13.5px] sm:text-[16px] font-medium">
                  {experience.length} roles · {certCount} certs · {achievements.length} awards
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>

        <span
          ref={wm1Ref}
          aria-hidden="true"
          className="pointer-events-none select-none absolute -bottom-4 -right-3 sm:-bottom-10 sm:-right-8 font-[family-name:var(--font-display)] text-[92px] sm:text-[180px] lg:text-[300px] font-semibold leading-[0.8] tracking-[-0.06em] text-[var(--surface-watermark)] will-change-transform"
        >
          FEP
        </span>
      </section>

      {/* BAND 3: Horizontal Experience Filmstrip + Skills Marquee (.f-ink) */}
      <section className="f-ink overflow-hidden py-12 sm:py-16 lg:py-[clamp(76px,10vw,148px)]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-14">
          <Reveal>
            <div className="flex items-end justify-between gap-4 mb-6 sm:mb-10">
              <div className="space-y-2 sm:space-y-3">
                <span className="font-mono text-[10.5px] sm:text-[12px] tracking-[0.03em] text-[#2236F0] dark:text-[#C9CEFF]">
                  01 / EXPERIENCE LOG
                </span>
                <h2 className="max-w-[18ch] font-[family-name:var(--font-display)] text-[clamp(24px,4vw,54px)] font-semibold leading-[1.05] tracking-[-0.03em]">
                  {experience.length} roles across banking, energy, sea, and software.
                </h2>
              </div>

              <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
                <button
                  type="button"
                  onClick={() => scrollToCard(activeCardIdx - 1)}
                  className="flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-[#E7E3DA] text-[#0F0F10] hover:bg-[#DDD8CC] dark:bg-[#18181B] dark:text-[#F3F1EC] dark:hover:bg-[#242429] active:scale-95 transition-all cursor-pointer"
                  aria-label="Previous experience card"
                >
                  <ArrowLeft size={15} />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToCard(activeCardIdx + 1)}
                  className="flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-[#E7E3DA] text-[#0F0F10] hover:bg-[#DDD8CC] dark:bg-[#18181B] dark:text-[#F3F1EC] dark:hover:bg-[#242429] active:scale-95 transition-all cursor-pointer"
                  aria-label="Next experience card"
                >
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>
          </Reveal>

          <div
            ref={stripRef}
            onScroll={handleStripScroll}
            className="flex gap-3 sm:gap-5 overflow-x-auto snap-x snap-mandatory pb-2 no-scrollbar"
          >
            {experience.map((role, i) => (
              <SpotlightCard
                key={role.id}
                role="button"
                tabIndex={0}
                onClick={() => setSelectedExpIdx(i)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    setSelectedExpIdx(i)
                  }
                }}
                className="group snap-start shrink-0 w-[80vw] max-w-[310px] sm:max-w-none sm:w-[390px] rounded-[22px] sm:rounded-[28px] bg-white dark:bg-[#18181B] hover:bg-[#FAF9F6] dark:hover:bg-[#1E1E22] p-5 sm:p-8 flex flex-col justify-between min-h-[238px] sm:min-h-[348px] transition-all duration-200 hover:-translate-y-1 active:scale-[0.985] cursor-pointer text-left"
              >
                <div className="space-y-3 sm:space-y-5 relative z-10">
                  <div className="flex items-center justify-between gap-2 font-mono text-[10.5px] sm:text-[11.5px] tracking-[0.02em]">
                    <span className="text-[#2236F0] dark:text-[#C9CEFF]">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="text-[#5E5B55] dark:text-[#A9A7A1] truncate">
                      {role.startDate} — {role.endDate}
                    </span>
                  </div>

                  <div className="space-y-1 sm:space-y-2">
                    <h3 className="font-[family-name:var(--font-display)] text-[19px] sm:text-[24px] font-semibold leading-[1.16] tracking-[-0.02em] text-[#0F0F10] dark:text-[#F3F1EC] group-hover:text-[#2236F0] dark:group-hover:text-[#C9CEFF] transition-colors">
                      {role.position}
                    </h3>
                    <p className="text-[13px] sm:text-[14.5px] font-medium text-[#5E5B55] dark:text-[#A9A7A1]">
                      {role.company}
                    </p>
                  </div>

                  <p className="text-[13px] sm:text-[14.5px] leading-[1.5] text-[#5E5B55] dark:text-[#A9A7A1] line-clamp-3 sm:line-clamp-4">
                    {role.description}
                  </p>
                </div>

                <div className="relative z-10 pt-4 sm:pt-6 flex items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1">
                    {role.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-[#F3F1EC] dark:bg-[#0F0F10] px-2 py-0.5 sm:px-2.5 sm:py-1 font-mono text-[9.5px] sm:text-[10.5px] text-[#5E5B55] dark:text-[#A9A7A1]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[10.5px] sm:text-[11px] text-[#2236F0] dark:text-[#C9CEFF]">
                    View
                    <ArrowUpRight size={14} />
                  </span>
                </div>
              </SpotlightCard>
            ))}
          </div>

          <div className="mt-4 flex items-center gap-1.5 sm:gap-2">
            {experience.map((role, i) => (
              <button
                key={role.id}
                type="button"
                onClick={() => scrollToCard(i)}
                aria-label={`Jump to role ${i + 1}: ${role.position}`}
                className={`h-1.5 sm:h-2 rounded-full transition-all duration-200 cursor-pointer ${
                  activeCardIdx === i
                    ? 'w-6 sm:w-7 bg-[#2236F0] dark:bg-[#C9CEFF]'
                    : 'w-1.5 sm:w-2 bg-[#DDD8CC] hover:bg-[#5E5B55] dark:bg-[#2A2A30] dark:hover:bg-[#A9A7A1]'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Dual opposite-scrolling CSS marquees */}
        <div className="mt-10 sm:mt-16 lg:mt-20 space-y-2 sm:space-y-3 marquee-wrap">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-14 mb-3 sm:mb-6">
            <h3 className="font-[family-name:var(--font-display)] text-[18px] sm:text-[26px] lg:text-[32px] font-semibold tracking-[-0.025em]">
              Shaped across disciplines.
            </h3>
          </div>

          <div className="overflow-hidden py-0.5">
            <div className="marquee-left gap-2 sm:gap-3 pr-2 sm:pr-3">
              {[...skillsRowA, ...skillsRowA].map((skill, idx) => {
                const tone = skillTones[skill.tone]
                return (
                  <span
                    key={`a-${idx}`}
                    className={`inline-flex shrink-0 items-center gap-2 rounded-full px-3.5 sm:px-5 py-1.5 sm:py-2.5 text-[12px] sm:text-[14px] font-medium transition-all duration-150 hover:-translate-y-0.5 hover:brightness-105 cursor-default ${tone.pill}`}
                  >
                    <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${tone.dot}`} aria-hidden="true" />
                    <span>{skill.label}</span>
                  </span>
                )
              })}
            </div>
          </div>

          <div className="overflow-hidden py-0.5">
            <div className="marquee-right gap-2 sm:gap-3 pr-2 sm:pr-3">
              {[...skillsRowB, ...skillsRowB].map((skill, idx) => {
                const tone = skillTones[skill.tone]
                return (
                  <span
                    key={`b-${idx}`}
                    className={`inline-flex shrink-0 items-center gap-2 rounded-full px-3.5 sm:px-5 py-1.5 sm:py-2.5 text-[12px] sm:text-[14px] font-medium transition-all duration-150 hover:-translate-y-0.5 hover:brightness-105 cursor-default ${tone.pill}`}
                  >
                    <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${tone.dot}`} aria-hidden="true" />
                    <span>{skill.label}</span>
                  </span>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* BAND 4: Deep-Navy Interactive Spotlight (.f-navy) */}
      <section className="f-navy px-4 sm:px-8 lg:px-14 py-12 sm:py-16 lg:py-[clamp(76px,10vw,148px)]">
        <div className="mx-auto max-w-[1440px]">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-8 mb-6 sm:mb-10">
              <div className="space-y-2 sm:space-y-3">
                <span className="font-mono text-[10.5px] sm:text-[12px] tracking-[0.03em] text-[#C9CEFF]">
                  02 / SELECTED WORK
                </span>
                <h2 className="max-w-[15ch] font-[family-name:var(--font-display)] text-[clamp(25px,4.2vw,56px)] font-semibold leading-[1.04] tracking-[-0.03em] text-[#F3F1EC]">
                  Take a closer look at the highlights.
                </h2>
              </div>

              {/* Full-width 3-col segmented switcher on mobile */}
              <div className="grid grid-cols-3 w-full sm:inline-flex sm:w-fit gap-1 rounded-full bg-[#090C24] p-1">
                {(['projects', 'achievements', 'education'] as const).map((tab) => {
                  const active = activeTab === tab
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setActiveTab(tab)}
                      className={`rounded-full px-2 sm:px-5 py-2 text-[12px] sm:text-[13.5px] font-medium capitalize transition-all duration-200 cursor-pointer active:scale-95 ${
                        active
                          ? 'bg-[#F3F1EC] text-[#0F0F10]'
                          : 'text-[#C9CEFF]/80 hover:text-[#F3F1EC]'
                      }`}
                    >
                      {tab}
                    </button>
                  )
                })}
              </div>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="overflow-hidden rounded-[22px] sm:rounded-[30px] bg-[#FFFFFF] text-[#0F0F10] shadow-[0_40px_90px_-30px_rgba(5,10,60,0.65)]">
              <div className="flex items-center justify-between gap-3 bg-[#FAFBFC] border-b border-[#E6E8EE] px-4 sm:px-5 py-2.5 sm:py-3.5">
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-[#D5D8E0]" />
                  <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-[#D5D8E0]" />
                  <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-[#D5D8E0]" />
                </div>
                <span className="font-mono text-[10px] sm:text-[11px] text-[#646979] truncate">
                  /{activeTab}
                </span>
                <Link
                  href={activeTab === 'achievements' ? '/achievement' : `/${activeTab}`}
                  className="font-mono text-[10.5px] sm:text-[11px] font-medium text-[#2236F0] hover:underline whitespace-nowrap"
                >
                  View all →
                </Link>
              </div>

              <div key={activeTab} className="p-4 sm:p-8 lg:p-10 animate-fade-in">
                {activeTab === 'projects' && (
                  /* Horizontal snap cards on mobile, 3-col grid on md+ */
                  <div className="flex gap-3 overflow-x-auto snap-x snap-mandatory pb-1 no-scrollbar md:grid md:grid-cols-3 md:gap-5 md:overflow-visible">
                    {featuredProjects.map((project, idx) => (
                      <button
                        key={project.id}
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="group snap-start shrink-0 w-[76vw] max-w-[270px] md:w-auto md:max-w-none text-left rounded-[18px] sm:rounded-[20px] bg-[#F4F5F8] hover:bg-[#E8EBFF] p-4 sm:p-6 flex flex-col justify-between min-h-[205px] sm:min-h-[248px] transition-all duration-200 hover:-translate-y-1 active:scale-[0.985] cursor-pointer"
                      >
                        <div className="space-y-2 sm:space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-[10.5px] text-[#646979]">
                              0{idx + 1}
                            </span>
                            <span className="rounded-full bg-[#2236F0] px-2 py-0.5 font-mono text-[9.5px] sm:text-[10.5px] font-medium text-white">
                              {project.status}
                            </span>
                          </div>
                          <h3 className="font-[family-name:var(--font-display)] text-[17px] sm:text-[21px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#0F0F10]">
                            {project.title}
                          </h3>
                          <p className="text-[12px] sm:text-[13px] font-medium text-[#2236F0]">
                            {project.role}
                          </p>
                          <p className="text-[12.5px] sm:text-[14px] leading-[1.45] text-[#646979] line-clamp-3 sm:line-clamp-none">
                            {project.summary}
                          </p>
                        </div>
                        <div className="pt-3 sm:pt-5 flex items-center justify-between text-[12px] sm:text-[13px] font-semibold text-[#0F0F10]">
                          <span>Preview case</span>
                          <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                        </div>
                      </button>
                    ))}
                  </div>
                )}

                {activeTab === 'achievements' && (
                  /* 2-col compact grid even on mobile! */
                  <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
                    {achievements.slice(0, 4).map((ach, idx) => (
                      <button
                        key={ach.id}
                        type="button"
                        onClick={() => setSelectedAward(ach)}
                        className="group text-left rounded-[16px] sm:rounded-[20px] bg-[#F4F5F8] hover:bg-[#E8EBFF] p-3.5 sm:p-6 space-y-1.5 sm:space-y-3 transition-all duration-200 hover:-translate-y-1 active:scale-[0.985] cursor-pointer"
                      >
                        <div className="flex items-center justify-between font-mono text-[9.5px] sm:text-[11px] text-[#2236F0]">
                          <span>0{idx + 1}</span>
                          <span className="text-[#646979] truncate ml-1">{ach.date}</span>
                        </div>
                        <h3 className="font-[family-name:var(--font-display)] text-[13.5px] sm:text-[19px] font-semibold leading-[1.22] tracking-[-0.02em] text-[#0F0F10] line-clamp-3 sm:line-clamp-none">
                          {ach.title}
                        </h3>
                        <p className="hidden sm:block text-[14px] leading-[1.5] text-[#646979] line-clamp-2">
                          {ach.description}
                        </p>
                      </button>
                    ))}
                  </div>
                )}

                {activeTab === 'education' && (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-6 items-start">
                    <div className="lg:col-span-7 rounded-[18px] sm:rounded-[20px] bg-[#F4F5F8] p-4 sm:p-7 space-y-2.5 sm:space-y-4">
                      <span className="inline-flex rounded-full bg-[#2236F0] px-2.5 py-0.5 sm:px-3 sm:py-1 font-mono text-[10px] sm:text-[11px] font-medium text-white">
                        {education.startDate} — {education.endDate}
                      </span>
                      <h3 className="font-[family-name:var(--font-display)] text-[21px] sm:text-[34px] font-semibold leading-[1.1] tracking-[-0.025em] text-[#0F0F10]">
                        {education.school}
                      </h3>
                      <p className="text-[13.5px] sm:text-[16px] font-semibold text-[#2236F0]">
                        {education.degree}
                      </p>
                      <p className="text-[12.5px] sm:text-[14.5px] leading-[1.5] text-[#646979] line-clamp-3 sm:line-clamp-none">
                        {education.description}
                      </p>
                    </div>
                    <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5 sm:gap-3">
                      <div className="rounded-[16px] sm:rounded-[20px] bg-[#E8EBFF] p-4 sm:p-6 space-y-2">
                        <span className="font-mono text-[10px] sm:text-[11px] text-[#2236F0]">KEY AREAS</span>
                        <div className="flex flex-wrap gap-1">
                          {education.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full bg-white px-2.5 py-0.5 sm:py-1 text-[11px] sm:text-[12.5px] font-medium text-[#0F0F10]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                      <Link
                        href="/education"
                        className="group rounded-[16px] sm:rounded-[20px] bg-[#F4F5F8] hover:bg-[#E8EBFF] p-4 sm:p-6 flex items-center justify-between transition-colors"
                      >
                        <div>
                          <p className="font-mono text-[10px] sm:text-[11px] text-[#646979]">RECOGNITION</p>
                          <p className="mt-0.5 font-[family-name:var(--font-display)] text-[19px] sm:text-[26px] font-semibold text-[#0F0F10]">
                            {achievements.length} awards
                          </p>
                        </div>
                        <span className="flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-[#2236F0] text-white group-hover:scale-105 transition-transform">
                          <ArrowRight size={15} />
                        </span>
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* BAND 5: Shot List — 2-col compact bento on mobile, poster-scale list on md+ */}
      <section className="f-ink px-4 sm:px-8 lg:px-14 py-12 sm:py-16 lg:py-[clamp(76px,10vw,148px)]">
        <div className="mx-auto max-w-[1440px]">
          <Reveal>
            <div className="mb-6 sm:mb-12 space-y-2 sm:space-y-3">
              <span className="font-mono text-[10.5px] sm:text-[12px] tracking-[0.03em] text-[#2236F0] dark:text-[#C9CEFF]">
                03 / DIRECTORY
              </span>
              <h2 className="font-[family-name:var(--font-display)] text-[clamp(25px,4vw,54px)] font-semibold leading-[1.04] tracking-[-0.03em]">
                Everything in one index.
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-2 gap-2.5 md:block md:space-y-1">
            {shotList.map((shot, i) => (
              <Reveal key={shot.index} delay={i * 25}>
                <SpotlightCard className="rounded-[18px] md:rounded-[24px] h-full">
                  <Link
                    href={shot.href}
                    onClick={
                      shot.href === '/contact'
                        ? (e) => {
                            e.preventDefault()
                            openContact()
                          }
                        : undefined
                    }
                    className="group relative z-10 flex h-full flex-col justify-between gap-2 rounded-[18px] bg-white dark:bg-[#18181B] p-4 md:grid md:grid-cols-12 md:items-center md:gap-6 md:rounded-[24px] md:bg-transparent md:dark:bg-transparent md:hover:bg-white md:dark:hover:bg-[#18181B] md:px-6 md:py-6 transition-colors duration-200"
                  >
                    <div className="flex items-center justify-between md:justify-start md:col-span-2 gap-2 font-mono text-[10.5px] md:text-[12px] text-[#2236F0] dark:text-[#C9CEFF]">
                      <span className="inline-flex items-center gap-1.5">
                        <Compass size={12} strokeWidth={1.75} className="md:h-3.5 md:w-3.5 group-hover:rotate-45 transition-transform duration-300" />
                        <span>{shot.index}</span>
                      </span>
                      <ArrowUpRight size={14} className="md:hidden text-[#5E5B55] dark:text-[#A9A7A1]" />
                    </div>

                    <div className="md:col-span-5">
                      <span className="inline-block font-[family-name:var(--font-display)] text-[17.5px] sm:text-[22px] md:text-[clamp(28px,3.6vw,50px)] font-semibold leading-[1.08] tracking-[-0.025em] text-[#0F0F10] dark:text-[#F3F1EC] md:group-hover:translate-x-3 transition-transform duration-200">
                        {shot.title}
                      </span>
                    </div>

                    <div className="md:col-span-4 text-[11.5px] md:text-[14.5px] leading-[1.45] text-[#5E5B55] dark:text-[#A9A7A1]">
                      <span className="md:hidden font-mono">{shot.short}</span>
                      <span className="hidden md:inline">{shot.desc}</span>
                    </div>

                    <div className="hidden md:flex md:col-span-1 justify-end text-[#5E5B55] dark:text-[#A9A7A1] group-hover:text-[#2236F0] dark:group-hover:text-[#C9CEFF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all">
                      <ArrowUpRight size={20} />
                    </div>
                  </Link>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* BAND 6: Engineering Milestone Timeline Cards (no film clapperboards) */}
      <section className="f-field px-4 sm:px-8 lg:px-14 py-12 sm:py-16 lg:py-[clamp(76px,10vw,148px)]">
        <div className="mx-auto max-w-[1440px]">
          <Reveal>
            <div className="mb-6 sm:mb-12 space-y-2 sm:space-y-3">
              <span className="font-mono text-[10.5px] sm:text-[12px] tracking-[0.03em] text-[#2236F0] dark:text-[#C9CEFF]">
                04 / JOURNEY
              </span>
              <h2 className="font-[family-name:var(--font-display)] text-[clamp(25px,4vw,54px)] font-semibold leading-[1.04] tracking-[-0.03em]">
                Four chapters so far.
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {journeyPhases.map((item, i) => (
              <PhaseCard
                key={item.phase}
                phase={item.phase}
                period={item.period}
                progress={item.progress}
                title={item.title}
                body={item.body}
                delay={i * 70}
                onSelect={() => setSelectedPhase(item)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* BAND 7: Domain Marquee + 2-up Snapshot Pair */}
      <section className="f-ink overflow-hidden py-12 sm:py-16 lg:py-[clamp(76px,10vw,148px)]">
        <div className="marquee-wrap mb-8 sm:mb-16 lg:mb-20 overflow-hidden">
          <div className="marquee-left items-baseline gap-6 sm:gap-10 pr-6 sm:pr-10">
            {[...marqueeDomains, ...marqueeDomains].map((word, idx) => (
              <span
                key={`m-${idx}`}
                className={`shrink-0 font-[family-name:var(--font-display)] text-[clamp(32px,7vw,92px)] font-semibold leading-none tracking-[-0.035em] ${
                  idx % 2 === 0
                    ? 'text-[#2236F0] dark:text-[#C9CEFF]'
                    : 'text-[#0F0F10] dark:text-[#F3F1EC]'
                }`}
              >
                {word}
              </span>
            ))}
          </div>
        </div>

        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-14 grid grid-cols-2 gap-3 sm:gap-5">
          <Reveal>
            <SpotlightCard className="rounded-[22px] sm:rounded-[30px] h-full">
              <Link
                href="/certification"
                className="group relative z-10 rounded-[22px] sm:rounded-[30px] bg-white dark:bg-[#18181B] hover:bg-[#FAF9F6] dark:hover:bg-[#1E1E22] p-5 sm:p-10 min-h-[156px] sm:min-h-[260px] h-full flex flex-col justify-between transition-all duration-200 hover:-translate-y-1"
              >
                <div className="flex items-start justify-between">
                  <span className="font-[family-name:var(--font-display)] text-[clamp(42px,7vw,96px)] font-semibold leading-[0.9] tracking-[-0.04em] text-[#0F0F10] dark:text-[#F3F1EC]">
                    {certCount}.
                  </span>
                  <ArrowUpRight size={18} className="sm:h-[22px] sm:w-[22px] text-[#5E5B55] dark:text-[#A9A7A1] group-hover:text-[#2236F0] dark:group-hover:text-[#C9CEFF]" />
                </div>
                <div className="space-y-0.5 sm:space-y-1 pt-4 sm:pt-8">
                  <h3 className="text-[14px] sm:text-[19px] font-semibold leading-tight">Certifications</h3>
                  <p className="hidden sm:block text-[14.5px] text-[#5E5B55] dark:text-[#A9A7A1]">
                    Across engineering, energy systems, safety compliance, supply chain, and software tools.
                  </p>
                  <p className="sm:hidden text-[11px] text-[#5E5B55] dark:text-[#A9A7A1]">
                    Engineering &amp; ops
                  </p>
                </div>
              </Link>
            </SpotlightCard>
          </Reveal>

          <Reveal delay={70}>
            <SpotlightCard className="rounded-[22px] sm:rounded-[30px] h-full">
              <Link
                href="/achievement"
                className="group relative z-10 rounded-[22px] sm:rounded-[30px] bg-white dark:bg-[#18181B] hover:bg-[#FAF9F6] dark:hover:bg-[#1E1E22] p-5 sm:p-10 min-h-[156px] sm:min-h-[260px] h-full flex flex-col justify-between transition-all duration-200 hover:-translate-y-1"
              >
                <div className="flex items-start justify-between">
                  <span className="font-[family-name:var(--font-display)] text-[clamp(42px,7vw,96px)] font-semibold leading-[0.9] tracking-[-0.04em] text-[#0F0F10] dark:text-[#F3F1EC]">
                    0{achievements.length}.
                  </span>
                  <ArrowUpRight size={18} className="sm:h-[22px] sm:w-[22px] text-[#5E5B55] dark:text-[#A9A7A1] group-hover:text-[#2236F0] dark:group-hover:text-[#C9CEFF]" />
                </div>
                <div className="space-y-0.5 sm:space-y-1 pt-4 sm:pt-8">
                  <h3 className="text-[14px] sm:text-[19px] font-semibold leading-tight">Awards</h3>
                  <p className="hidden sm:block text-[14.5px] text-[#5E5B55] dark:text-[#A9A7A1]">
                    International and national honors in sustainable marine engineering and innovation.
                  </p>
                  <p className="sm:hidden text-[11px] text-[#5E5B55] dark:text-[#A9A7A1]">
                    Global &amp; national
                  </p>
                </div>
              </Link>
            </SpotlightCard>
          </Reveal>
        </div>
      </section>

      {/* BAND 8: Navy Builder Ethos Banner (distinct from footer contact/CV!) */}
      <section className="f-navy relative overflow-hidden px-4 sm:px-8 lg:px-14 py-12 sm:py-16 lg:py-[clamp(80px,11vw,156px)]">
        {/* Subtle Maritime Compass Rose / Azimuth Ring Ornament */}
        <svg
          aria-hidden="true"
          viewBox="0 0 280 280"
          fill="none"
          className="pointer-events-none select-none hidden sm:block absolute -top-12 right-6 lg:right-16 w-[210px] lg:w-[270px] text-[#C9CEFF]/16"
        >
          <circle cx="140" cy="140" r="118" stroke="currentColor" strokeWidth="1" />
          <circle cx="140" cy="140" r="96" stroke="currentColor" strokeWidth="0.75" strokeDasharray="3 5" />
          <circle cx="140" cy="140" r="42" stroke="currentColor" strokeWidth="0.75" opacity="0.7" />
          <line x1="140" y1="12" x2="140" y2="268" stroke="currentColor" strokeWidth="0.75" opacity="0.6" />
          <line x1="12" y1="140" x2="268" y2="140" stroke="currentColor" strokeWidth="0.75" opacity="0.6" />
          <path d="M140 52 L149 131 L140 140 L131 131 Z" fill="currentColor" opacity="0.55" />
          <path d="M140 228 L149 149 L140 140 L131 149 Z" stroke="currentColor" strokeWidth="0.75" opacity="0.55" />
          <text x="135.5" y="34" fill="currentColor" fontSize="10" fontFamily="monospace">N</text>
          <text x="136" y="256" fill="currentColor" fontSize="10" fontFamily="monospace">S</text>
          <text x="247" y="143.5" fill="currentColor" fontSize="10" fontFamily="monospace">E</text>
          <text x="22" y="143.5" fill="currentColor" fontSize="10" fontFamily="monospace">W</text>
        </svg>
        <div className="relative z-10 mx-auto max-w-[1440px] space-y-6 sm:space-y-8">
          <Reveal>
            <div className="space-y-3 sm:space-y-5">
              <span className="font-mono text-[10.5px] sm:text-[12px] tracking-[0.04em] text-[#C9CEFF]">
                PRINCIPLES &amp; FOCUS
              </span>
              <h2 className="max-w-[17ch] font-[family-name:var(--font-display)] text-[clamp(28px,5vw,66px)] font-semibold leading-[1.04] tracking-[-0.035em] text-[#F3F1EC]">
                Engineering rigor. Product instinct. Real execution.
              </h2>
              <p className="max-w-[52ch] text-[14px] sm:text-[17px] leading-[1.6] text-[#C9CEFF]/80">
                Always curious about practical systems, maritime and energy transitions, and turning rough ideas into things that actually run.
              </p>
            </div>
          </Reveal>

          <Reveal delay={70}>
            <div className="flex flex-wrap items-center gap-2">
              {focusAreas.map((area) => (
                <span
                  key={area}
                  className="rounded-full bg-white/10 px-3.5 py-1.5 font-mono text-[11px] sm:text-[12px] text-[#F3F1EC]"
                >
                  {area}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={110}>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="https://www.linkedin.com/in/farell-elghifari/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] sm:min-h-[48px] items-center gap-2 rounded-full bg-[#F3F1EC] text-[#0F0F10] hover:bg-[#E7E3DA] px-5 sm:px-6 text-[13.5px] sm:text-[14px] font-semibold transition-all hover:-translate-y-0.5"
              >
                <Linkedin size={15} />
                <span>LinkedIn</span>
                <ArrowUpRight size={14} />
              </a>
              <a
                href="https://github.com/farelghifari"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] sm:min-h-[48px] items-center gap-2 rounded-full bg-white/10 text-[#F3F1EC] hover:bg-white/18 px-5 sm:px-6 text-[13.5px] sm:text-[14px] font-medium transition-all hover:-translate-y-0.5"
              >
                <Github size={15} />
                <span>GitHub</span>
                <ArrowUpRight size={14} />
              </a>
              <Link
                href="/links"
                className="text-[13.5px] sm:text-[14.5px] font-medium text-[#C9CEFF] underline underline-offset-4 hover:text-[#F3F1EC] transition-colors px-1"
              >
                All profiles →
              </Link>
            </div>
          </Reveal>
        </div>

        <span
          ref={wm2Ref}
          aria-hidden="true"
          className="pointer-events-none select-none absolute -bottom-4 -right-3 sm:-bottom-10 sm:-right-8 font-[family-name:var(--font-display)] text-[92px] sm:text-[180px] lg:text-[300px] font-semibold leading-[0.8] tracking-[-0.06em] text-[#C9CEFF]/14 will-change-transform"
        >
          FEP
        </span>
      </section>

      {/* POPUP 1: Experience Quick-View Dossier Modal */}
      <QuickViewModal
        open={selectedExp !== null}
        onClose={() => setSelectedExpIdx(null)}
        eyebrow={
          selectedExp
            ? `EXPERIENCE ${String((selectedExpIdx ?? 0) + 1).padStart(2, '0')} / 0${experience.length} · ${selectedExp.startDate} — ${selectedExp.endDate}`
            : undefined
        }
        title={selectedExp?.position ?? ''}
        footer={
          selectedExp && (
            <>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedExpIdx((prev) =>
                      prev === null ? null : (prev - 1 + experience.length) % experience.length
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#E7E3DA] text-[#0F0F10] dark:bg-[#1E1E22] dark:text-[#F3F1EC] px-3.5 py-2 text-[12.5px] font-medium hover:opacity-85 cursor-pointer"
                >
                  <ArrowLeft size={13} />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedExpIdx((prev) =>
                      prev === null ? null : (prev + 1) % experience.length
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#E7E3DA] text-[#0F0F10] dark:bg-[#1E1E22] dark:text-[#F3F1EC] px-3.5 py-2 text-[12.5px] font-medium hover:opacity-85 cursor-pointer"
                >
                  <span>Next</span>
                  <ArrowRight size={13} />
                </button>
              </div>
              <Link
                href="/experience"
                onClick={() => setSelectedExpIdx(null)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#0F0F10] text-[#F3F1EC] dark:bg-[#F3F1EC] dark:text-[#0F0F10] px-5 py-2 text-[13px] font-semibold hover:opacity-90"
              >
                <span>Open full page</span>
                <ArrowUpRight size={14} />
              </Link>
            </>
          )
        }
      >
        {selectedExp && (
          <div className="space-y-4 sm:space-y-5">
            <div className="flex items-center gap-3">
              {selectedExp.logo && (
                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-[12px] bg-white p-1.5 ring-1 ring-black/8">
                  <Image
                    src={selectedExp.logo}
                    alt={selectedExp.company}
                    fill
                    className="object-contain p-1"
                    sizes="48px"
                  />
                </div>
              )}
              {selectedExp.secondaryLogo && (
                <div className="relative h-12 w-14 shrink-0 overflow-hidden rounded-[12px] bg-[#0B2246] p-1.5 ring-1 ring-black/10">
                  <Image
                    src={selectedExp.secondaryLogo}
                    alt={`${selectedExp.company} Bullion`}
                    fill
                    className="object-contain p-1"
                    sizes="56px"
                  />
                </div>
              )}
              <div>
                <p className="text-[15.5px] font-semibold">{selectedExp.company}</p>
                <p className="font-mono text-[11px] text-[#5E5B55] dark:text-[#A9A7A1]">
                  {selectedExp.startDate} — {selectedExp.endDate}
                </p>
              </div>
            </div>

            <p className="text-[14px] sm:text-[15px] leading-[1.6] text-[#5E5B55] dark:text-[#A9A7A1]">
              {selectedExp.description}
            </p>

            {selectedExp.careerProgression && selectedExp.careerProgression.length > 0 ? (
              <div className="space-y-3">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.04em] text-[#2236F0] dark:text-[#C9CEFF]">
                  Career progression
                </p>
                <div className="relative space-y-3 pl-4 before:content-[''] before:absolute before:left-[5px] before:top-2 before:bottom-2 before:w-[2px] before:bg-[#2236F0]/30 dark:before:bg-[#C9CEFF]/25">
                  {selectedExp.careerProgression.map((step, i) => (
                    <div
                      key={i}
                      className="relative rounded-[16px] bg-[#F3F1EC] dark:bg-[#1E1E22] p-3.5 space-y-1.5"
                    >
                      <span
                        aria-hidden="true"
                        className={`absolute -left-[15px] top-4 h-2.5 w-2.5 rounded-full ${
                          i === 0 ? 'bg-[#D4A017] dark:bg-[#F5C542]' : 'bg-[#2236F0] dark:bg-[#C9CEFF]'
                        }`}
                      />
                      <p className="font-mono text-[10px] text-[#5E5B55] dark:text-[#A9A7A1]">
                        {step.period}
                      </p>
                      <p className="text-[14px] font-semibold text-foreground leading-snug">
                        {step.role}
                      </p>
                      {step.unit && (
                        <p className="text-[11.5px] text-[#2236F0] dark:text-[#C9CEFF] leading-snug">
                          {step.unit}
                        </p>
                      )}
                      <p className="text-[12.5px] text-[#5E5B55] dark:text-[#A9A7A1] leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              selectedExp.achievements?.length > 0 && (
                <div className="space-y-2">
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.04em] text-[#2236F0] dark:text-[#C9CEFF]">
                    Key contributions
                  </p>
                  <ul className="space-y-2">
                    {selectedExp.achievements.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-[13.5px] sm:text-[14px] leading-[1.5]">
                        <CheckCircle2
                          size={14}
                          className="mt-0.5 shrink-0 text-[#2236F0] dark:text-[#C9CEFF]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            )}

            <div className="flex flex-wrap gap-1.5 pt-1">
              {selectedExp.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-[#F3F1EC] dark:bg-[#1E1E22] px-2.5 py-1 font-mono text-[10.5px] text-[#5E5B55] dark:text-[#A9A7A1]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </QuickViewModal>

      {/* POPUP 2: Project Quick-View */}
      <QuickViewModal
        open={selectedProject !== null}
        onClose={() => setSelectedProject(null)}
        eyebrow={selectedProject ? `PROJECT · ${selectedProject.status}` : undefined}
        title={selectedProject?.title ?? ''}
        footer={
          selectedProject && (
            <>
              <span className="font-mono text-[11px] text-[#5E5B55] dark:text-[#A9A7A1]">
                {selectedProject.role}
              </span>
              <Link
                href={`/projects/${selectedProject.id}`}
                onClick={(e) => {
                  e.preventDefault()
                  const target = `/projects/${selectedProject.id}`
                  setSelectedProject(null)
                  openDetail(target)
                }}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#0F0F10] text-[#F3F1EC] dark:bg-[#F3F1EC] dark:text-[#0F0F10] px-5 py-2 text-[13px] font-semibold hover:opacity-90"
              >
                <span>Open case page</span>
                <ArrowUpRight size={14} />
              </Link>
            </>
          )
        }
      >
        {selectedProject && (
          <div className="space-y-4">
            <p className="text-[14px] sm:text-[15px] leading-[1.6] text-[#5E5B55] dark:text-[#A9A7A1]">
              {selectedProject.summary}
            </p>
            <ul className="space-y-2">
              {selectedProject.highlights.map((h, i) => (
                <li key={i} className="flex items-start gap-2.5 text-[13.5px] sm:text-[14px] leading-[1.5]">
                  <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-[#2236F0] dark:text-[#C9CEFF]" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-1.5">
              {selectedProject.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-[#F3F1EC] dark:bg-[#1E1E22] px-2.5 py-1 font-mono text-[10.5px] text-[#5E5B55] dark:text-[#A9A7A1]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </QuickViewModal>

      {/* POPUP 3: Award Quick-View */}
      <QuickViewModal
        open={selectedAward !== null}
        onClose={() => setSelectedAward(null)}
        eyebrow={selectedAward ? `AWARD · ${selectedAward.date}` : undefined}
        title={selectedAward?.title ?? ''}
        footer={
          selectedAward && (
            <>
              <span className="font-mono text-[11px] text-[#5E5B55] dark:text-[#A9A7A1]">
                {selectedAward.category}
              </span>
              <Link
                href="/achievement"
                onClick={() => setSelectedAward(null)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#0F0F10] text-[#F3F1EC] dark:bg-[#F3F1EC] dark:text-[#0F0F10] px-5 py-2 text-[13px] font-semibold hover:opacity-90"
              >
                <span>All achievements</span>
                <ArrowUpRight size={14} />
              </Link>
            </>
          )
        }
      >
        {selectedAward && (
          <div className="space-y-4">
            <p className="text-[14px] sm:text-[15px] leading-[1.6] text-[#5E5B55] dark:text-[#A9A7A1]">
              {selectedAward.description}
            </p>
            {selectedAward.details?.length > 0 && (
              <ul className="space-y-2">
                {selectedAward.details.map((d, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-[13.5px] sm:text-[14px] leading-[1.5]">
                    <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-[#2236F0] dark:text-[#C9CEFF]" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            )}
            <div className="flex flex-wrap gap-1.5">
              {selectedAward.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-[#F3F1EC] dark:bg-[#1E1E22] px-2.5 py-1 font-mono text-[10.5px] text-[#5E5B55] dark:text-[#A9A7A1]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </QuickViewModal>

      {/* POPUP 4: Journey Phase Quick-View */}
      <QuickViewModal
        open={selectedPhase !== null}
        onClose={() => setSelectedPhase(null)}
        eyebrow={selectedPhase ? `${selectedPhase.phase} · ${selectedPhase.period}` : undefined}
        title={selectedPhase?.title ?? ''}
        footer={
          selectedPhase && (
            <Link
              href={selectedPhase.link}
              onClick={() => setSelectedPhase(null)}
              className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-[#0F0F10] text-[#F3F1EC] dark:bg-[#F3F1EC] dark:text-[#0F0F10] px-5 py-2 text-[13px] font-semibold hover:opacity-90"
            >
              <span>{selectedPhase.linkLabel}</span>
              <ArrowUpRight size={14} />
            </Link>
          )
        }
      >
        {selectedPhase && (
          <div className="space-y-4">
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#E7E3DA] dark:bg-white/10">
              <div
                style={{ width: `${selectedPhase.progress}%` }}
                className="h-full rounded-full bg-gradient-to-r from-[#2236F0] to-[#C9CEFF]"
              />
            </div>
            <p className="text-[14.5px] sm:text-[15.5px] leading-[1.6] text-[#5E5B55] dark:text-[#A9A7A1]">
              {selectedPhase.detail}
            </p>
          </div>
        )}
      </QuickViewModal>
    </>
  )
}
