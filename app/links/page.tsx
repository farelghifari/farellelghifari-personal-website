'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowLeft,
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  Building2,
  Check,
  Copy,
  Download,
  ExternalLink,
  FolderOpen,
  Github,
  Heart,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Share2,
  Trophy,
} from 'lucide-react'
import { toast } from 'sonner'
import { contactInfo } from '@/data/contact'
import { portfolioData } from '@/data/portfolio'
import { ThemeToggle } from '@/components/ui/theme-toggle'
import { Reveal, SpotlightCard } from '@/components/interactive-primitives'
import { useContactModal } from '@/components/contact-modal'

const socialDetails: Record<string, { handle: string; tagline: string }> = {
  LinkedIn: { handle: '/in/farell-elghifari', tagline: 'Career history & network' },
  GitHub: { handle: '@farelghifari', tagline: 'Code & technical projects' },
  Instagram: { handle: '@farelghifari_', tagline: 'Daily updates & ventures' },
  Email: { handle: 'farellelghifari@gmail.com', tagline: 'Direct inbox' },
}

const getSocialIcon = (iconName: string) => {
  switch (iconName) {
    case 'Linkedin':
      return <Linkedin size={19} />
    case 'Github':
      return <Github size={19} />
    case 'Instagram':
      return <Instagram size={19} />
    case 'Mail':
      return <Mail size={19} />
    default:
      return <ExternalLink size={19} />
  }
}

export default function LinksPage() {
  const { openContact } = useContactModal()
  const [year, setYear] = useState(2026)
  const [shared, setShared] = useState(false)
  const [copiedKey, setCopiedKey] = useState<string | null>(null)

  useEffect(() => {
    setYear(new Date().getFullYear())
  }, [])

  const experienceCount = portfolioData.experience.length
  const certCount = portfolioData.certification.length
  const orgCount = portfolioData.organization.length
  const achievementCount = portfolioData.education.flatMap((e) => e.achievements || []).length
  const volCount = portfolioData.education.flatMap((e) => e.volunteering || []).length

  const directory = [
    { idx: '01', label: 'Experience', href: '/experience', desc: `${experienceCount} professional roles`, icon: <Briefcase size={16} /> },
    { idx: '02', label: 'Projects', href: '/projects', desc: 'Ventures & research', icon: <FolderOpen size={16} /> },
    { idx: '03', label: 'Education', href: '/education', desc: 'Diponegoro University', icon: <BookOpen size={16} /> },
    { idx: '04', label: 'Certifications', href: '/certification', desc: `${certCount} credentials`, icon: <Award size={16} /> },
    { idx: '05', label: 'Organizations', href: '/organization', desc: `${orgCount} teams led`, icon: <Building2 size={16} /> },
    { idx: '06', label: 'Achievements', href: '/achievement', desc: `${achievementCount} awards`, icon: <Trophy size={16} /> },
    { idx: '07', label: 'Volunteering', href: '/volunteering', desc: `${volCount} initiatives`, icon: <Heart size={16} /> },
    { idx: '08', label: 'Contact', href: '/contact', desc: 'Direct message form', icon: <Mail size={16} /> },
  ]

  const highlights = [
    { tag: 'ROLE', title: 'Export Shipment Supervisor — PT Adaro Indonesia', href: '/experience' },
    { tag: 'AWARD', title: 'Innovation Prize — Monaco Energy Boat Challenge 2023', href: '/achievement' },
    { tag: 'VENTURE', title: 'Do Not Disturb Coffee & Co — Founder & CEO', href: '/projects/business-1' },
  ]

  const handleShare = async () => {
    const url = window.location.href
    if (navigator.share) {
      try {
        await navigator.share({ title: portfolioData.profile.name, url })
      } catch {
        // cancelled
      }
    } else {
      await navigator.clipboard.writeText(url)
      setShared(true)
      toast.success('Profile link copied')
      window.setTimeout(() => setShared(false), 1800)
    }
  }

  const copyValue = async (key: string, value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedKey(key)
      toast.success(`${label} copied`)
      window.setTimeout(() => setCopiedKey(null), 1800)
    } catch {
      toast.error('Copy failed')
    }
  }

  return (
    <div className="f-ink min-h-screen px-3.5 sm:px-6 lg:px-10 pt-[70px] sm:pt-20 pb-10">
      {/* Minimal floating top bar */}
      <div className="fixed top-3.5 inset-x-0 z-40 px-4 pointer-events-none">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-2">
          <Link
            href="/"
            className="pointer-events-auto inline-flex h-[46px] items-center gap-2 rounded-full bg-white text-[#0F0F10] hover:bg-[#E7E3DA] dark:bg-[#18181B] dark:text-[#F3F1EC] dark:hover:bg-[#1E1E22] px-4 text-[13.5px] font-medium shadow-md ring-1 ring-black/6 dark:ring-white/8 transition-colors"
          >
            <ArrowLeft size={15} />
            <span>Portfolio</span>
          </Link>

          <div className="pointer-events-auto flex items-center gap-2">
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex h-[46px] items-center gap-2 rounded-full bg-white text-[#0F0F10] hover:bg-[#E7E3DA] dark:bg-[#18181B] dark:text-[#F3F1EC] dark:hover:bg-[#1E1E22] px-4 text-[13.5px] font-medium shadow-md ring-1 ring-black/6 dark:ring-white/8 transition-colors cursor-pointer"
            >
              {shared ? <Check size={15} className="text-[#2236F0] dark:text-[#C9CEFF]" /> : <Share2 size={15} />}
              <span className="hidden sm:inline">{shared ? 'Copied' : 'Share'}</span>
            </button>
            <div className="flex h-[46px] w-[46px] items-center justify-center rounded-full bg-white dark:bg-[#18181B] shadow-md ring-1 ring-black/6 dark:ring-white/8">
              <ThemeToggle />
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-3xl space-y-4 sm:space-y-6">
        {/* Profile Header Card */}
        <Reveal>
          <div className="rounded-[24px] sm:rounded-[30px] bg-white dark:bg-[#18181B] p-5 sm:p-10 space-y-4 sm:space-y-6">
            <div className="flex items-center gap-4 sm:gap-6">
              <div className="portrait-glass relative w-[68px] sm:w-[96px] aspect-[3/4] shrink-0 overflow-hidden rounded-[16px] sm:rounded-[20px]">
                <Image
                  src={contactInfo.profileImage}
                  alt={portfolioData.profile.name}
                  fill
                  priority
                  className="z-[1] object-cover object-top drop-shadow-[0_10px_18px_rgba(10,16,32,0.28)]"
                  sizes="112px"
                />
              </div>

              <div className="space-y-1.5 sm:space-y-2.5 min-w-0">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-[#F3F1EC] dark:bg-[#0F0F10] px-2.5 py-0.5 sm:px-3 sm:py-1 font-mono text-[9.5px] sm:text-[10.5px] tracking-[0.04em] text-[#5E5B55] dark:text-[#A9A7A1]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#2236F0] dark:bg-[#C9CEFF]" />
                  <span>PORTFOLIO · {contactInfo.timezone}</span>
                </div>
                <h1 className="font-[family-name:var(--font-display)] text-[clamp(20px,5.2vw,38px)] font-semibold leading-[1.08] tracking-[-0.03em] text-foreground">
                  {portfolioData.profile.name}
                </h1>
                <p className="text-[12.5px] sm:text-[14.5px] text-[#2236F0] dark:text-[#C9CEFF] font-medium line-clamp-2 sm:line-clamp-none">
                  {portfolioData.profile.title}
                </p>
              </div>
            </div>

            <p className="text-[13px] sm:text-[15px] leading-[1.55] text-[#5E5B55] dark:text-[#A9A7A1]">
              {contactInfo.bio}
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-0.5">
              <button
                type="button"
                onClick={() => copyValue('email', contactInfo.email, 'Email')}
                className="inline-flex min-h-[38px] sm:min-h-[44px] items-center gap-1.5 rounded-full bg-[#0F0F10] text-[#F3F1EC] hover:bg-[#2236F0] dark:bg-[#F3F1EC] dark:text-[#0F0F10] dark:hover:bg-[#E7E3DA] px-4 sm:px-5 text-[12.5px] sm:text-[13.5px] font-semibold transition-colors cursor-pointer"
              >
                {copiedKey === 'email' ? <Check size={13} /> : <Copy size={13} />}
                <span>{copiedKey === 'email' ? 'Copied' : 'Copy email'}</span>
              </button>
              <button
                type="button"
                onClick={() => copyValue('phone', contactInfo.phone, 'Phone')}
                className="inline-flex min-h-[38px] sm:min-h-[44px] items-center gap-1.5 rounded-full bg-[#F3F1EC] text-[#0F0F10] hover:bg-[#E7E3DA] dark:bg-[#0F0F10] dark:text-[#F3F1EC] dark:hover:bg-[#242429] px-3.5 sm:px-5 text-[12px] sm:text-[13.5px] font-medium transition-colors cursor-pointer"
              >
                {copiedKey === 'phone' ? <Check size={13} className="text-[#2236F0] dark:text-[#C9CEFF]" /> : <Phone size={13} />}
                <span>{contactInfo.phone}</span>
              </button>
              <a
                href="/documents/cv.pdf"
                download
                className="inline-flex min-h-[38px] sm:min-h-[44px] items-center gap-1.5 rounded-full bg-[#F3F1EC] text-[#0F0F10] hover:bg-[#E7E3DA] dark:bg-[#0F0F10] dark:text-[#F3F1EC] dark:hover:bg-[#242429] px-3.5 sm:px-5 text-[12px] sm:text-[13.5px] font-medium transition-colors"
              >
                <Download size={13} />
                <span>CV</span>
              </a>
            </div>
          </div>
        </Reveal>

        {/* Social Channels 2x2 Grid — stays 2x2 on mobile! */}
        <Reveal delay={50}>
          <div className="space-y-2.5 sm:space-y-3">
            <p className="font-mono text-[10.5px] sm:text-[11.5px] uppercase tracking-[0.04em] text-[#2236F0] dark:text-[#C9CEFF] px-1">
              01 / Social channels
            </p>
            <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5">
              {contactInfo.socialLinks.map((link) => {
                const detail = socialDetails[link.platform] || {
                  handle: link.platform,
                  tagline: link.label,
                }
                return (
                  <SpotlightCard key={link.platform} className="rounded-[20px] sm:rounded-[24px]">
                    <a
                      href={link.url}
                      target={link.url.startsWith('mailto:') ? undefined : '_blank'}
                      rel={link.url.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                      className="group relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-4 rounded-[20px] sm:rounded-[24px] bg-white dark:bg-[#18181B] hover:bg-[#FAF9F6] dark:hover:bg-[#1E1E22] p-4 sm:p-6 transition-all duration-200 hover:-translate-y-0.5 h-full"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-4 min-w-0">
                        <div className="flex h-10 w-10 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-[12px] sm:rounded-[16px] bg-[#F3F1EC] dark:bg-[#0F0F10] text-[#0F0F10] dark:text-[#C9CEFF] group-hover:bg-[#2236F0] group-hover:text-white dark:group-hover:bg-[#C9CEFF] dark:group-hover:text-[#0F0F10] transition-colors">
                          {getSocialIcon(link.icon)}
                        </div>
                        <div className="min-w-0">
                          <p className="font-[family-name:var(--font-display)] text-[15.5px] sm:text-[18px] font-semibold leading-tight">
                            {link.platform}
                          </p>
                          <p className="font-mono text-[10px] sm:text-[11.5px] text-[#5E5B55] dark:text-[#A9A7A1] truncate mt-0.5">
                            {detail.handle}
                          </p>
                          <p className="hidden sm:block text-[12px] text-[#5E5B55]/80 dark:text-[#A9A7A1]/80 mt-0.5">
                            {detail.tagline}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight
                        size={15}
                        className="hidden sm:block shrink-0 text-[#5E5B55] dark:text-[#A9A7A1] group-hover:text-[#2236F0] dark:group-hover:text-[#C9CEFF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                      />
                    </a>
                  </SpotlightCard>
                )
              })}
            </div>
          </div>
        </Reveal>

        {/* Quick Stats Strip — 4 columns compact even on mobile! */}
        <Reveal delay={80}>
          <div className="grid grid-cols-4 gap-2 sm:gap-3">
            {[
              { value: String(experienceCount).padStart(2, '0'), label: 'Roles', href: '/experience' },
              { value: String(certCount), label: 'Certs', href: '/certification' },
              { value: String(orgCount).padStart(2, '0'), label: 'Teams', href: '/organization' },
              { value: String(achievementCount).padStart(2, '0'), label: 'Awards', href: '/achievement' },
            ].map((stat) => (
              <Link
                key={stat.label}
                href={stat.href}
                className="rounded-[18px] sm:rounded-[22px] bg-white dark:bg-[#18181B] hover:bg-[#E8EBFF] dark:hover:bg-[#1E1E22] p-3 sm:p-5 text-center sm:text-left transition-colors"
              >
                <p className="font-[family-name:var(--font-display)] text-[22px] sm:text-[32px] font-semibold leading-none tracking-[-0.03em] text-[#2236F0] dark:text-[#C9CEFF]">
                  {stat.value}
                </p>
                <p className="mt-1 sm:mt-2 font-mono text-[9px] sm:text-[11px] uppercase tracking-[0.04em] text-[#5E5B55] dark:text-[#A9A7A1]">
                  {stat.label}
                </p>
              </Link>
            ))}
          </div>
        </Reveal>

        {/* Portfolio Directory Grid — 2 columns even on mobile! */}
        <Reveal delay={110}>
          <div className="space-y-2.5 sm:space-y-3">
            <p className="font-mono text-[10.5px] sm:text-[11.5px] uppercase tracking-[0.04em] text-[#2236F0] dark:text-[#C9CEFF] px-1">
              02 / Explore portfolio
            </p>
            <div className="grid grid-cols-2 gap-2 sm:gap-3">
              {directory.map((item) => (
                <SpotlightCard key={item.href} className="rounded-[18px] sm:rounded-[20px]">
                  <Link
                    href={item.href}
                    onClick={
                      item.href === '/contact'
                        ? (e) => {
                            e.preventDefault()
                            openContact()
                          }
                        : undefined
                    }
                    className="group relative z-10 flex items-center gap-2.5 sm:gap-3.5 rounded-[18px] sm:rounded-[20px] bg-white dark:bg-[#18181B] hover:bg-[#FAF9F6] dark:hover:bg-[#1E1E22] p-3 sm:p-4 transition-colors"
                  >
                    <span className="flex h-8 w-8 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-[10px] sm:rounded-[12px] bg-[#F3F1EC] dark:bg-[#0F0F10] text-[#5E5B55] dark:text-[#A9A7A1] group-hover:text-[#2236F0] dark:group-hover:text-[#C9CEFF] transition-colors">
                      {item.icon}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span className="hidden sm:inline font-mono text-[10.5px] text-[#2236F0] dark:text-[#C9CEFF]">
                          {item.idx}
                        </span>
                        <span className="text-[12.5px] sm:text-[14.5px] font-semibold truncate">{item.label}</span>
                      </div>
                      <p className="hidden sm:block text-[12.5px] text-[#5E5B55] dark:text-[#A9A7A1] truncate">
                        {item.desc}
                      </p>
                    </div>
                  </Link>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Latest Highlights */}
        <Reveal delay={180}>
          <div className="f-navy rounded-[28px] p-6 sm:p-8 space-y-5">
            <p className="font-mono text-[11.5px] uppercase tracking-[0.04em] text-[#C9CEFF]">
              03 / Recent highlights
            </p>
            <div className="space-y-2.5">
              {highlights.map((h) => (
                <Link
                  key={h.title}
                  href={h.href}
                  className="group flex items-center justify-between gap-4 rounded-[16px] bg-white/8 hover:bg-white/14 px-4 py-3.5 transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="shrink-0 rounded-full bg-[#C9CEFF]/18 px-2.5 py-0.5 font-mono text-[10px] text-[#C9CEFF]">
                      {h.tag}
                    </span>
                    <span className="text-[14px] font-medium text-[#F3F1EC] truncate">
                      {h.title}
                    </span>
                  </div>
                  <ArrowUpRight size={15} className="shrink-0 text-[#C9CEFF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Footer */}
        <div className="pt-4 pb-6 flex flex-wrap items-center justify-between gap-3 font-mono text-[11.5px] text-[#5E5B55] dark:text-[#A9A7A1]">
          <Link href="/" className="hover:text-[#0F0F10] dark:hover:text-[#F3F1EC] transition-colors">
            ← Back to full portfolio
          </Link>
          <span>© {year} {portfolioData.profile.name}</span>
        </div>
      </div>
    </div>
  )
}
