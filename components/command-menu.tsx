'use client'

import React, { useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useTheme } from 'next-themes'
import {
  Search,
  X,
  ArrowUpRight,
  Copy,
  Check,
  Download,
  Sun,
  Moon,
} from 'lucide-react'
import { toast } from 'sonner'
import { portfolioData } from '@/data/portfolio'
import { SpotlightCard } from '@/components/interactive-primitives'
import { useContactModal } from '@/components/contact-modal'

interface CommandMenuProps {
  open: boolean
  onClose: () => void
}

export function CommandMenu({ open, onClose }: CommandMenuProps) {
  const router = useRouter()
  const { openContact } = useContactModal()
  const { resolvedTheme, setTheme } = useTheme()
  const [query, setQuery] = useState('')
  const [copied, setCopied] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const routes = useMemo(
    () => [
      { idx: '01', label: 'Home', href: '/', meta: 'Overview & highlights' },
      {
        idx: '02',
        label: 'Experience',
        href: '/experience',
        meta: `${portfolioData.experience.length} roles`,
      },
      {
        idx: '03',
        label: 'Projects',
        href: '/projects',
        meta: 'Ventures & research',
      },
      {
        idx: '04',
        label: 'Education',
        href: '/education',
        meta: 'Diponegoro University',
      },
      {
        idx: '05',
        label: 'Certifications',
        href: '/certification',
        meta: `${portfolioData.certification.length} credentials`,
      },
      {
        idx: '06',
        label: 'Organizations',
        href: '/organization',
        meta: `${portfolioData.organization.length} teams`,
      },
      {
        idx: '07',
        label: 'Achievements',
        href: '/achievement',
        meta: `${portfolioData.education.flatMap((e) => e.achievements || []).length} awards`,
      },
      {
        idx: '08',
        label: 'Social Links',
        href: '/links',
        meta: 'LinkedIn, GitHub & IG',
      },
      {
        idx: '09',
        label: 'Volunteering',
        href: '/volunteering',
        meta: 'Community service',
      },
      {
        idx: '10',
        label: 'Contact',
        href: '/contact',
        meta: 'Email, phone & form',
      },
    ],
    []
  )

  const quickEntries = useMemo(() => {
    const exp = portfolioData.experience.map((r) => ({
      type: 'Experience',
      label: r.position,
      sub: r.company,
      href: '/experience',
    }))
    const ach = portfolioData.education
      .flatMap((e) => e.achievements || [])
      .map((a) => ({
        type: 'Award',
        label: a.title,
        sub: a.date,
        href: '/achievement',
      }))
    const proj = [
      {
        type: 'Project',
        label: 'Do Not Disturb Coffee & Co',
        sub: 'Founder, CEO & Owner',
        href: '/projects/business-1',
      },
      {
        type: 'Project',
        label: 'Undergraduate Thesis — Naval Architecture',
        sub: 'Diponegoro University',
        href: '/projects/engineering-1',
      },
      {
        type: 'Project',
        label: 'Research of Marine & Technology Diponegoro University',
        sub: 'Senior Electrical Engineer',
        href: '/projects/engineering-2',
      },
    ]
    return [...exp, ...proj, ...ach]
  }, [])

  useEffect(() => {
    if (!open) {
      setQuery('')
      return
    }
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.setTimeout(() => inputRef.current?.focus(), 40)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  const q = query.trim().toLowerCase()
  const filteredRoutes = q
    ? routes.filter(
        (r) =>
          r.label.toLowerCase().includes(q) || r.meta.toLowerCase().includes(q)
      )
    : routes

  const filteredQuick = q
    ? quickEntries.filter(
        (item) =>
          item.label.toLowerCase().includes(q) ||
          item.sub.toLowerCase().includes(q) ||
          item.type.toLowerCase().includes(q)
      )
    : []

  const navigate = (href: string) => {
    onClose()
    if (href === '/contact') {
      openContact()
      return
    }
    router.push(href)
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('farellelghifari@gmail.com')
      setCopied(true)
      toast.success('Email copied to clipboard')
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      toast.error('Could not copy email')
    }
  }

  if (!open) return null

  const isDark = resolvedTheme === 'dark'

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio index menu"
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 px-4 pt-[7vh] sm:pt-[9vh] pb-6 animate-fade-in"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[82vh] flex flex-col overflow-hidden rounded-[28px] bg-white text-[#0F0F10] dark:bg-[#151518] dark:text-[#F3F1EC] shadow-[0_40px_110px_-20px_rgba(0,0,0,0.8)] ring-1 ring-black/8 dark:ring-white/10 animate-modal-pop"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top search bar */}
        <div className="flex items-center gap-3 border-b border-[#E5E1D8] dark:border-[#242429] px-5 sm:px-6 py-4">
          <Search size={18} className="shrink-0 text-[#2236F0] dark:text-[#C9CEFF]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to page, role, project, or award..."
            className="w-full bg-transparent text-[15.5px] text-foreground placeholder:text-[#5E5B55]/70 dark:placeholder:text-[#A9A7A1]/60 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="rounded-full px-2.5 py-1 font-mono text-[11px] bg-[#F3F1EC] dark:bg-[#1E1E22] text-[#5E5B55] dark:text-[#A9A7A1] cursor-pointer"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F3F1EC] text-[#0F0F10] hover:bg-[#2236F0] hover:text-white dark:bg-[#1E1E22] dark:text-[#F3F1EC] dark:hover:bg-[#C9CEFF] dark:hover:text-[#0F0F10] transition-colors cursor-pointer"
            aria-label="Close menu"
          >
            <X size={15} />
          </button>
        </div>

        {/* Scrollable bento routes + search results */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
          {filteredRoutes.length > 0 && (
            <div className="space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.04em] text-[#5E5B55] dark:text-[#A9A7A1]">
                Navigation index
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
                {filteredRoutes.map((route) => (
                  <SpotlightCard
                    key={route.href}
                    role="button"
                    tabIndex={0}
                    onClick={() => navigate(route.href)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        navigate(route.href)
                      }
                    }}
                    className="group rounded-[18px] bg-[#F3F1EC] hover:bg-[#E8EBFF] dark:bg-[#18181B] dark:hover:bg-[#1E1E22] p-4 flex flex-col justify-between min-h-[92px] transition-colors cursor-pointer"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] text-[#2236F0] dark:text-[#C9CEFF]">
                        {route.idx}
                      </span>
                      <ArrowUpRight
                        size={14}
                        className="text-[#5E5B55] dark:text-[#A9A7A1] group-hover:text-[#2236F0] dark:group-hover:text-[#C9CEFF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                      />
                    </div>
                    <div className="pt-3">
                      <p className="font-[family-name:var(--font-display)] text-[17px] font-semibold leading-tight">
                        {route.label}
                      </p>
                      <p className="text-[11.5px] text-[#5E5B55] dark:text-[#A9A7A1] mt-0.5">
                        {route.meta}
                      </p>
                    </div>
                  </SpotlightCard>
                ))}
              </div>
            </div>
          )}

          {filteredQuick.length > 0 && (
            <div className="space-y-2.5">
              <p className="font-mono text-[11px] uppercase tracking-[0.04em] text-[#5E5B55] dark:text-[#A9A7A1]">
                Matching entries ({filteredQuick.length})
              </p>
              <div className="space-y-1.5">
                {filteredQuick.slice(0, 8).map((item, i) => (
                  <button
                    key={`${item.type}-${i}`}
                    type="button"
                    onClick={() => navigate(item.href)}
                    className="w-full flex items-center justify-between gap-3 rounded-[14px] bg-[#F3F1EC] hover:bg-[#E8EBFF] dark:bg-[#18181B] dark:hover:bg-[#1E1E22] px-4 py-3 text-left transition-colors cursor-pointer"
                  >
                    <div className="min-w-0">
                      <p className="text-[14px] font-semibold truncate">{item.label}</p>
                      <p className="text-[12px] text-[#5E5B55] dark:text-[#A9A7A1] truncate">
                        {item.sub}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full bg-white dark:bg-[#0F0F10] px-2.5 py-0.5 font-mono text-[10.5px] text-[#2236F0] dark:text-[#C9CEFF]">
                      {item.type}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {filteredRoutes.length === 0 && filteredQuick.length === 0 && (
            <div className="py-10 text-center space-y-2">
              <p className="text-[15px] font-medium">No matches for &ldquo;{query}&rdquo;</p>
              <p className="text-[13px] text-[#5E5B55] dark:text-[#A9A7A1]">
                Try searching &ldquo;Adaro&rdquo;, &ldquo;Coffee&rdquo;, &ldquo;Monaco&rdquo;, or &ldquo;Education&rdquo;.
              </p>
            </div>
          )}
        </div>

        {/* Bottom quick actions bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E1D8] dark:border-[#242429] bg-[#FAF9F6] dark:bg-[#0F0F10] px-5 sm:px-6 py-3.5">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#E7E3DA] hover:bg-[#DDD8CC] dark:bg-[#18181B] dark:hover:bg-[#242429] px-3.5 py-1.5 text-[12.5px] font-medium transition-colors cursor-pointer"
            >
              {copied ? <Check size={13} className="text-[#2236F0] dark:text-[#C9CEFF]" /> : <Copy size={13} />}
              <span>{copied ? 'Copied email' : 'Copy email'}</span>
            </button>
            <a
              href="/documents/cv.pdf"
              download
              className="inline-flex items-center gap-1.5 rounded-full bg-[#E7E3DA] hover:bg-[#DDD8CC] dark:bg-[#18181B] dark:hover:bg-[#242429] px-3.5 py-1.5 text-[12.5px] font-medium transition-colors"
            >
              <Download size={13} />
              <span>Download CV</span>
            </a>
            <button
              type="button"
              onClick={() => setTheme(isDark ? 'light' : 'dark')}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#E7E3DA] hover:bg-[#DDD8CC] dark:bg-[#18181B] dark:hover:bg-[#242429] px-3.5 py-1.5 text-[12.5px] font-medium transition-colors cursor-pointer"
            >
              {isDark ? <Sun size={13} /> : <Moon size={13} />}
              <span>{isDark ? 'Light' : 'Dark'}</span>
            </button>
          </div>
          <Link
            href="/links"
            onClick={onClose}
            className="text-[12.5px] font-medium text-[#2236F0] dark:text-[#C9CEFF] hover:underline"
          >
            Open Social Hub →
          </Link>
        </div>
      </div>
    </div>
  )
}
