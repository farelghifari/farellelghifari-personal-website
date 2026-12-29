'use client'

import React, { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Maximize2 } from 'lucide-react'
import { QuickViewModal } from '@/components/interactive-primitives'
import { OpenContactButton, useContactModal } from '@/components/contact-modal'

interface HeroSectionProps {
  name: string
  title: string
  bio: string
  profileImage: string
}

const rotatingWords = ['technology', 'energy', 'operations', 'ventures']
const heroTags = [
  { label: 'Naval Architecture', wordIdx: 0 },
  { label: 'Energy Systems', wordIdx: 1 },
  { label: 'Export Logistics', wordIdx: 2 },
  { label: 'Software & Ops', wordIdx: 3 },
]

export function HeroSection({
  name,
  title,
  bio,
  profileImage,
}: HeroSectionProps) {
  const { openContact } = useContactModal()
  const [wordIndex, setWordIndex] = useState(0)
  const [profileOpen, setProfileOpen] = useState(false)

  const parallaxRef = useRef<HTMLDivElement>(null)
  const rafRef = useRef<number | null>(null)

  useEffect(() => {
    const id = window.setInterval(() => {
      setWordIndex((prev) => (prev + 1) % rotatingWords.length)
    }, 2600)
    return () => window.clearInterval(id)
  }, [])

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!parallaxRef.current || window.innerWidth < 1024) return
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    rafRef.current = requestAnimationFrame(() => {
      if (!parallaxRef.current) return
      parallaxRef.current.style.transform = `perspective(900px) rotateY(${nx * 6}deg) rotateX(${-ny * 5}deg) translate3d(${nx * 10}px, ${ny * 8}px, 0)`
    })
  }

  const handleMouseLeave = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    if (parallaxRef.current) {
      parallaxRef.current.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg) translate3d(0,0,0)'
    }
  }

  return (
    <section
      id="top"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="f-ink relative flex min-h-0 lg:min-h-[100svh] flex-col justify-between px-4 sm:px-8 lg:px-14 pt-20 sm:pt-24 lg:pt-28 pb-12 sm:pb-16 lg:pb-20"
    >
      {/* Clean top status bar */}
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-2 font-mono text-[10.5px] sm:text-[12px] tracking-[0.03em] text-[#5E5B55] dark:text-[#A9A7A1] whitespace-nowrap">
        <span className="inline-flex items-center gap-2">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#2236F0] dark:bg-[#C9CEFF]" />
          <span className="sm:hidden">PROFESSIONAL PORTFOLIO</span>
          <span className="hidden sm:inline">PORTFOLIO · ENGINEERING &amp; BUSINESS</span>
        </span>
        <span className="sm:hidden">JAKARTA, ID</span>
        <span className="hidden sm:inline">JAKARTA · UTC+7</span>
      </div>

      {/* Main focal frame */}
      <div className="mx-auto my-auto w-full max-w-[1440px] py-6 sm:py-10 lg:py-16">
        {/* MOBILE / TABLET (< lg): full-width 3:4 pas foto portrait + clean spacing below */}
        <div className="lg:hidden space-y-7">
          {/* Full-width 3:4 pas foto portrait (aligned flush with content edges) */}
          <div className="w-full">
            <div className="relative">
              <span className="pointer-events-none absolute -top-2 -left-2 h-4 w-4 border-t-2 border-l-2 border-[#2236F0]/45 dark:border-[#C9CEFF]/38 rounded-tl-md" />
              <span className="pointer-events-none absolute -top-2 -right-2 h-4 w-4 border-t-2 border-r-2 border-[#2236F0]/45 dark:border-[#C9CEFF]/38 rounded-tr-md" />
              <span className="pointer-events-none absolute -bottom-2 -left-2 h-4 w-4 border-b-2 border-l-2 border-[#2236F0]/45 dark:border-[#C9CEFF]/38 rounded-bl-md" />
              <span className="pointer-events-none absolute -bottom-2 -right-2 h-4 w-4 border-b-2 border-r-2 border-[#2236F0]/45 dark:border-[#C9CEFF]/38 rounded-br-md" />

              <button
                type="button"
                onClick={() => setProfileOpen(true)}
                className="portrait-glass relative block aspect-[3/4] w-full overflow-hidden rounded-[22px] active:scale-[0.99] transition-transform cursor-pointer text-left"
                aria-label="Open profile snapshot popup"
              >
                <Image
                  src={profileImage}
                  alt={name}
                  fill
                  priority
                  className="z-[1] object-cover object-top drop-shadow-[0_18px_30px_rgba(10,16,32,0.34)]"
                  sizes="(max-width: 1024px) 100vw, 372px"
                />
                <div className="z-[3] absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2 rounded-full bg-[#0F0F10]/78 backdrop-blur-md px-3 py-1 font-mono text-[9.5px] tracking-[0.04em] text-[#F3F1EC] border border-white/10">
                  <span className="truncate">B.ENG · DIPONEGORO UNIVERSITY</span>
                  <span className="shrink-0 text-[#C9CEFF]">FEP</span>
                </div>
              </button>
            </div>
          </div>

          <div className="space-y-3 text-left">
            <h1 className="font-[family-name:var(--font-display)] text-[clamp(28px,7.5vw,44px)] font-semibold leading-[1.05] tracking-[-0.03em] text-[#0F0F10] dark:text-[#F3F1EC]">
              <span className="block">{name}.</span>
              <span className="block text-[#5E5B55] dark:text-[#A9A7A1] text-[0.76em] mt-1">
                Engineering, business
              </span>
              <span className="flex items-baseline gap-x-[0.2em] text-[#5E5B55] dark:text-[#A9A7A1] text-[0.76em]">
                <span className="shrink-0">&amp;</span>
                <span className="relative flex-1 min-w-0 h-[1.2em] overflow-hidden align-bottom text-[#2236F0] dark:text-[#C9CEFF]">
                  <span
                    className="flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
                    style={{ transform: `translate3d(0, -${wordIndex * 1.2}em, 0)` }}
                  >
                    {rotatingWords.map((word) => (
                      <span key={word} className="block h-[1.2em] leading-[1.2em] whitespace-nowrap">
                        {word}.
                      </span>
                    ))}
                  </span>
                </span>
              </span>
            </h1>

            <p className="text-[13.5px] sm:text-[15px] leading-[1.52] text-[#5E5B55] dark:text-[#A9A7A1]">
              {bio}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <Link
              href="/experience"
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-[#0F0F10] text-[#F3F1EC] dark:bg-[#F3F1EC] dark:text-[#0F0F10] px-4 text-[13px] font-semibold active:scale-[0.97] transition-transform"
            >
              <span>Experience</span>
              <ArrowRight size={14} />
            </Link>
            <OpenContactButton
              className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#E7E3DA] text-[#0F0F10] dark:bg-[#18181B] dark:text-[#F3F1EC] px-4 text-[13px] font-medium active:scale-[0.97] transition-transform"
            >
              Get in touch
            </OpenContactButton>
          </div>
        </div>

        {/* DESKTOP (lg+) */}
        <div className="hidden lg:grid lg:grid-cols-12 items-center gap-8 xl:gap-10">
          <div className="lg:col-span-7 space-y-8">
            <h1 className="font-[family-name:var(--font-display)] text-[clamp(34px,4.55vw,66px)] font-semibold leading-[1.04] tracking-[-0.035em] text-[#0F0F10] dark:text-[#F3F1EC]">
              <span className="block">{name}.</span>
              <span className="block text-[#5E5B55] dark:text-[#A9A7A1]">
                Engineering, business
              </span>
              <span className="flex items-baseline gap-x-[0.22em] text-[#5E5B55] dark:text-[#A9A7A1]">
                <span className="shrink-0">&amp;</span>
                <span className="relative flex-1 min-w-0 h-[1.18em] overflow-hidden align-bottom text-[#2236F0] dark:text-[#C9CEFF]">
                  <span
                    className="flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
                    style={{ transform: `translate3d(0, -${wordIndex * 1.18}em, 0)` }}
                  >
                    {rotatingWords.map((word) => (
                      <span
                        key={word}
                        className="block h-[1.18em] leading-[1.18em] whitespace-nowrap"
                      >
                        {word}.
                      </span>
                    ))}
                  </span>
                </span>
              </span>
            </h1>

            <p className="max-w-[50ch] text-[clamp(16px,1.4vw,19px)] leading-[1.55] text-[#5E5B55] dark:text-[#A9A7A1]">
              {bio}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/experience"
                className="group inline-flex min-h-[50px] items-center gap-2.5 rounded-full bg-[#0F0F10] text-[#F3F1EC] hover:bg-[#2236F0] dark:bg-[#F3F1EC] dark:text-[#0F0F10] dark:hover:bg-[#E7E3DA] px-7 text-[14.5px] font-semibold transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.97]"
              >
                <span>Explore experience</span>
                <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
              <OpenContactButton
                className="inline-flex min-h-[50px] items-center rounded-full bg-[#E7E3DA] text-[#0F0F10] hover:bg-[#DDD8CC] dark:bg-[#18181B] dark:text-[#F3F1EC] dark:hover:bg-[#242429] px-7 text-[14.5px] font-medium transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.97]"
              >
                Get in touch
              </OpenContactButton>
            </div>
          </div>

          <div className="lg:col-span-5 flex items-center justify-center lg:justify-start lg:pl-2 xl:pl-4 relative">
            <div
              ref={parallaxRef}
              className="relative w-full max-w-[366px] transition-transform duration-300 ease-out will-change-transform"
            >
              {/* Subtle drafting crosshair & maritime coordinate mark */}
              <span
                aria-hidden="true"
                className="pointer-events-none hidden xl:block absolute -right-11 top-1/2 -translate-y-1/2 font-mono text-[9.5px] tracking-[0.14em] text-[#5E5B55]/70 dark:text-[#A9A7A1]/55 [writing-mode:vertical-rl] whitespace-nowrap"
              >
                6.2088° S · 106.8456° E
              </span>

              <span className="pointer-events-none absolute -top-2.5 -left-2.5 h-5 w-5 border-t-2 border-l-2 border-[#2236F0]/45 dark:border-[#C9CEFF]/38 rounded-tl-md" />
              <span className="pointer-events-none absolute -top-2.5 -right-2.5 h-5 w-5 border-t-2 border-r-2 border-[#2236F0]/45 dark:border-[#C9CEFF]/38 rounded-tr-md" />
              <span className="pointer-events-none absolute -bottom-2.5 -left-2.5 h-5 w-5 border-b-2 border-l-2 border-[#2236F0]/45 dark:border-[#C9CEFF]/38 rounded-bl-md" />
              <span className="pointer-events-none absolute -bottom-2.5 -right-2.5 h-5 w-5 border-b-2 border-r-2 border-[#2236F0]/45 dark:border-[#C9CEFF]/38 rounded-br-md" />

              <button
                type="button"
                onClick={() => setProfileOpen(true)}
                className="portrait-glass group relative block aspect-[3/4] w-full overflow-hidden rounded-[24px] cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-[#C9CEFF]"
                aria-label="Open profile snapshot popup"
              >
                <Image
                  src={profileImage}
                  alt={name}
                  fill
                  priority
                  className="z-[1] object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03] drop-shadow-[0_22px_36px_rgba(10,16,32,0.38)]"
                  sizes="366px"
                />
                <div className="z-[3] absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#0F0F10]/68 backdrop-blur-md text-[#F3F1EC] border border-white/12 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <Maximize2 size={13} />
                </div>
                <div className="z-[3] absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 rounded-full bg-[#0F0F10]/78 backdrop-blur-md px-3.5 py-1.5 font-mono text-[10px] tracking-[0.04em] text-[#F3F1EC] border border-white/10">
                  <span className="truncate">B.ENG · DIPONEGORO UNIVERSITY</span>
                  <span className="shrink-0 text-[#C9CEFF]">FEP</span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom clickable domain pills — cleanly wrapped & centered on mobile (zero crop) */}
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-center lg:justify-between gap-4">
        <div className="flex w-full lg:w-auto flex-wrap items-center justify-center lg:justify-start gap-1.5 sm:gap-2 pb-0.5">
          {heroTags.map((tag) => {
            const active = wordIndex === tag.wordIdx
            return (
              <button
                key={tag.label}
                type="button"
                onClick={() => setWordIndex(tag.wordIdx)}
                className={`shrink-0 rounded-full px-3 sm:px-3.5 py-1.5 font-mono text-[10.5px] sm:text-[11.5px] tracking-[0.01em] transition-all duration-200 cursor-pointer active:scale-95 ${
                  active
                    ? 'bg-[#2236F0] text-[#F3F1EC] dark:bg-[#C9CEFF] dark:text-[#0F0F10]'
                    : 'bg-[#E7E3DA] text-[#0F0F10] hover:bg-[#DDD8CC] dark:bg-[#18181B] dark:text-[#F3F1EC] dark:hover:bg-[#242429]'
                }`}
              >
                {tag.label}
              </button>
            )
          })}
        </div>

        <span className="hidden lg:inline shrink-0 font-mono text-[11.5px] tracking-[0.02em] text-[#5E5B55] dark:text-[#A9A7A1]">
          ENG / OPS / BIZ
        </span>
      </div>

      {/* Profile Quick-View Popup */}
      <QuickViewModal
        open={profileOpen}
        onClose={() => setProfileOpen(false)}
        eyebrow="PROFILE OVERVIEW"
        title={name}
        footer={
          <>
            <span className="font-mono text-[11.5px] text-[#5E5B55] dark:text-[#A9A7A1]">
              JAKARTA · UTC+7
            </span>
            <div className="flex items-center gap-2">
              <a
                href="/documents/cv.pdf"
                download
                className="rounded-full bg-[#E7E3DA] text-[#0F0F10] dark:bg-[#1E1E22] dark:text-[#F3F1EC] px-4 py-2 text-[13px] font-medium hover:opacity-90"
              >
                Download CV
              </a>
              <button
                type="button"
                onClick={() => {
                  setProfileOpen(false)
                  openContact()
                }}
                className="rounded-full bg-[#0F0F10] text-[#F3F1EC] dark:bg-[#F3F1EC] dark:text-[#0F0F10] px-4 py-2 text-[13px] font-semibold hover:opacity-90 cursor-pointer"
              >
                Contact
              </button>
            </div>
          </>
        }
      >
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-start">
          <div className="portrait-glass sm:col-span-5 relative aspect-[3/4] max-w-[180px] sm:max-w-none overflow-hidden rounded-[18px]">
            <Image
              src={profileImage}
              alt={name}
              fill
              className="z-[1] object-cover object-top drop-shadow-[0_14px_24px_rgba(10,16,32,0.32)]"
              sizes="260px"
            />
          </div>
          <div className="sm:col-span-7 space-y-3.5">
            <p className="text-[14.5px] sm:text-[15.5px] font-semibold text-[#2236F0] dark:text-[#C9CEFF]">
              {title}
            </p>
            <p className="text-[13.5px] sm:text-[14.5px] leading-[1.6] text-[#5E5B55] dark:text-[#A9A7A1]">
              {bio}
            </p>
            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <div className="rounded-[14px] bg-[#F3F1EC] dark:bg-[#18181B] p-3">
                <p className="font-mono text-[10px] text-[#5E5B55] dark:text-[#A9A7A1]">EDUCATION</p>
                <p className="text-[13px] font-semibold mt-0.5">Diponegoro University</p>
              </div>
              <div className="rounded-[14px] bg-[#F3F1EC] dark:bg-[#18181B] p-3">
                <p className="font-mono text-[10px] text-[#5E5B55] dark:text-[#A9A7A1]">DEGREE</p>
                <p className="text-[13px] font-semibold mt-0.5">Naval Architecture</p>
              </div>
            </div>
          </div>
        </div>
      </QuickViewModal>
    </section>
  )
}
