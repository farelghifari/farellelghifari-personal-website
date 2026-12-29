'use client'

import React, { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Menu, X, LayoutGrid, Download, Copy, Check } from 'lucide-react'
import { toast } from 'sonner'
import { ThemeToggle } from '@/components/ui/theme-toggle'
import { CommandMenu } from '@/components/command-menu'
import { useContactModal } from '@/components/contact-modal'

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Education', href: '/education' },
  { label: 'Experience', href: '/experience' },
  { label: 'Organization', href: '/organization' },
  { label: 'Projects', href: '/projects' },
  { label: 'Certification', href: '/certification' },
]

function FpLogo({ size = 22 }: { size?: number }) {
  return (
    <span
      className="relative inline-flex shrink-0 items-center justify-center"
      style={{ height: size, width: Math.round(size * 1.1) }}
    >
      {/* Black FP monogram for light mode */}
      <img
        src="/images/fp-mark-light.png"
        alt="FP logo"
        width={Math.round(size * 1.1)}
        height={size}
        className="h-full w-auto object-contain block dark:hidden"
      />
      {/* Warm-white FP monogram for dark mode */}
      <img
        src="/images/fp-mark-dark.png"
        alt="FP logo"
        width={Math.round(size * 1.1)}
        height={size}
        className="h-full w-auto object-contain hidden dark:block"
      />
    </span>
  )
}

export function Navbar() {
  const pathname = usePathname()
  const { openContact, isOpen: contactOpen } = useContactModal()
  const [isOpen, setIsOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [brandExpanded, setBrandExpanded] = useState(false)
  const [logoBurst, setLogoBurst] = useState(0)
  const [copied, setCopied] = useState(false)
  /* Optimistic active highlight so clicked nav pill changes color instantaneously */
  const [pendingHref, setPendingHref] = useState<string | null>(null)
  const [tappedHref, setTappedHref] = useState<string | null>(null)
  const [tapSeq, setTapSeq] = useState(0)

  const brandDesktopRef = useRef<HTMLDivElement>(null)
  const brandMobileRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setPendingHref(null)
  }, [pathname])

  const handleBrandToggle = () => {
    setLogoBurst((n) => n + 1)
    setBrandExpanded((v) => !v)
  }

  const handleNavClick = (href: string) => {
    setPendingHref(href)
    setTappedHref(href)
    setTapSeq((n) => n + 1)
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setMenuOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  /* Collapse expanded brand name on outside click */
  useEffect(() => {
    if (!brandExpanded) return
    const onClick = (e: MouseEvent) => {
      const target = e.target as Node
      if (
        !brandDesktopRef.current?.contains(target) &&
        !brandMobileRef.current?.contains(target)
      ) {
        setBrandExpanded(false)
      }
    }
    window.addEventListener('mousedown', onClick)
    return () => window.removeEventListener('mousedown', onClick)
  }, [brandExpanded])

  if (pathname === '/links') {
    return null
  }

  const currentHref = pendingHref ?? pathname
  const isActive = (href: string) => {
    if (href === '/') return currentHref === '/'
    return currentHref.startsWith(href)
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

  const glassPill =
    'bg-white/78 dark:bg-[#0F0F10]/72 backdrop-blur-md shadow-[0_8px_28px_-12px_rgba(0,0,0,0.22)] dark:shadow-[0_10px_30px_-12px_rgba(0,0,0,0.72)] ring-1 ring-black/7 dark:ring-white/10'

  return (
    <>
      {/* Soft top masked blur scrim so scrolling content melts cleanly behind navbar */}
      <div
        aria-hidden="true"
        className="nav-top-scrim pointer-events-none fixed inset-x-0 top-0 z-30 h-24 lg:h-28"
      />

      {/* Desktop: floating split-pill header */}
      <header className="fixed top-3.5 inset-x-0 z-40 hidden lg:block px-4 pointer-events-none">
        <div className="mx-auto flex max-w-[1412px] items-center justify-between gap-2.5">
          {/* Left FP logo pill — elastic spring reaction & smooth slide-out full name */}
          <div
            ref={brandDesktopRef}
            className={cn(
              'pointer-events-auto inline-flex h-[52px] items-center rounded-full text-[#0F0F10] dark:text-[#F3F1EC] backdrop-blur-md shadow-[0_8px_28px_-12px_rgba(0,0,0,0.22)] dark:shadow-[0_10px_30px_-12px_rgba(0,0,0,0.72)] ring-1 transition-all duration-300 ease-[cubic-bezier(0.34,1.28,0.64,1)] hover:-translate-y-px',
              brandExpanded
                ? 'bg-white/90 dark:bg-[#0F0F10]/88 pl-1.5 pr-5 ring-[#2236F0]/45 dark:ring-[#C9CEFF]/40'
                : 'bg-white/78 dark:bg-[#0F0F10]/72 px-1.5 ring-black/7 dark:ring-white/10 hover:ring-[#2236F0]/40 dark:hover:ring-[#C9CEFF]/35'
            )}
          >
            <button
              type="button"
              onClick={handleBrandToggle}
              className="group relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full cursor-pointer focus-visible:outline-none"
              aria-label={brandExpanded ? 'Collapse name' : 'Show full name'}
              aria-expanded={brandExpanded}
            >
              {logoBurst > 0 && (
                <span
                  key={`desk-ring-${logoBurst}`}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-full ring-2 ring-[#2236F0]/70 dark:ring-[#C9CEFF]/70 animate-fp-ripple"
                />
              )}
              <span
                key={`desk-logo-${logoBurst}`}
                className={cn(
                  'inline-flex items-center justify-center transition-transform duration-200 group-hover:scale-108',
                  logoBurst > 0 && 'animate-fp-pop'
                )}
              >
                <FpLogo size={20} />
              </span>
            </button>

            <div className={cn('brand-drawer h-10', brandExpanded && 'is-open')}>
              <div className="brand-drawer-inner h-full">
                <Link
                  href="/"
                  onClick={() => handleNavClick('/')}
                  tabIndex={brandExpanded ? 0 : -1}
                  className="brand-name-text h-full pl-1.5 font-[family-name:var(--font-display)] text-[14px] xl:text-[14.5px] font-semibold leading-none tracking-[-0.02em] whitespace-nowrap hover:text-[#2236F0] dark:hover:text-[#C9CEFF] transition-colors"
                >
                  Farell Elghifari Putratama
                </Link>
              </div>
            </div>
          </div>

          {/* Right independent pill cluster */}
          <div className="pointer-events-auto flex items-center gap-2">
            <nav
              aria-label="Primary navigation"
              className={cn('flex min-h-[52px] items-center gap-0.5 rounded-full px-1.5 xl:px-2', glassPill)}
            >
              {navItems.map((item) => {
                const active = isActive(item.href)
                const isTapped = tappedHref === item.href
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => handleNavClick(item.href)}
                    className={cn(
                      'rounded-full px-2.5 xl:px-3.5 py-2 text-[13px] xl:text-[13.5px] font-medium transition-all duration-200 whitespace-nowrap active:scale-95',
                      active
                        ? 'bg-[#2236F0] text-[#F3F1EC] dark:bg-[#C9CEFF] dark:text-[#0F0F10] font-semibold shadow-sm'
                        : 'text-[#5E5B55] hover:bg-[#2236F0]/10 hover:text-[#2236F0] dark:text-[#A9A7A1] dark:hover:bg-[#C9CEFF]/12 dark:hover:text-[#C9CEFF]'
                    )}
                  >
                    <span
                      key={isTapped ? `${item.href}-${tapSeq}` : item.href}
                      className={cn('inline-block', isTapped && 'animate-nav-tap')}
                    >
                      {item.label}
                    </span>
                  </Link>
                )
              })}
            </nav>

            {/* Icon-only bento menu popup trigger — turns cobalt/periwinkle when open */}
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              className={cn(
                'flex h-[52px] w-[52px] items-center justify-center rounded-full backdrop-blur-md shadow-[0_8px_28px_-12px_rgba(0,0,0,0.22)] dark:shadow-[0_10px_30px_-12px_rgba(0,0,0,0.72)] ring-1 hover:-translate-y-px active:scale-[0.94] transition-all duration-200 cursor-pointer',
                menuOpen
                  ? 'bg-[#2236F0] text-[#F3F1EC] ring-[#2236F0] dark:bg-[#C9CEFF] dark:text-[#0F0F10] dark:ring-[#C9CEFF]'
                  : 'bg-white/78 text-[#2236F0] ring-black/7 hover:bg-[#E8EBFF] dark:bg-[#0F0F10]/72 dark:text-[#C9CEFF] dark:ring-white/10 dark:hover:bg-[#1E1E22]'
              )}
              aria-label="Open menu"
              aria-expanded={menuOpen}
            >
              <LayoutGrid size={17} />
            </button>

            <div className={cn('flex h-[52px] w-[52px] items-center justify-center rounded-full', glassPill)}>
              <ThemeToggle />
            </div>

            <button
              type="button"
              onClick={() => openContact()}
              className={cn(
                'inline-flex h-[52px] items-center justify-center rounded-full px-5 xl:px-6 text-[13.5px] font-semibold transition-all duration-200 hover:-translate-y-px active:scale-[0.95] whitespace-nowrap shadow-[0_8px_24px_-12px_rgba(0,0,0,0.3)] cursor-pointer',
                isActive('/contact') || contactOpen
                  ? 'bg-[#2236F0] text-[#F3F1EC] dark:bg-[#C9CEFF] dark:text-[#0F0F10]'
                  : 'bg-[#0F0F10] text-[#F3F1EC] hover:bg-[#2236F0] dark:bg-[#F3F1EC] dark:text-[#0F0F10] dark:hover:bg-[#C9CEFF]'
              )}
            >
              Contact
            </button>
          </div>
        </div>
      </header>

      {/* Mobile / Tablet header — frosted pill backing over top blur scrim */}
      <header className="fixed top-3 inset-x-3 z-40 lg:hidden">
        <div className={cn('flex h-[52px] w-full items-center justify-between gap-2 rounded-full pl-2.5 pr-1.5', glassPill)}>
          <div
            ref={brandMobileRef}
            className="flex min-w-0 items-center"
          >
            <button
              type="button"
              onClick={handleBrandToggle}
              className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
              aria-label={brandExpanded ? 'Collapse name' : 'Show full name'}
              aria-expanded={brandExpanded}
            >
              {logoBurst > 0 && (
                <span
                  key={`mob-ring-${logoBurst}`}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-full ring-2 ring-[#2236F0]/70 dark:ring-[#C9CEFF]/70 animate-fp-ripple"
                />
              )}
              <span
                key={`mob-logo-${logoBurst}`}
                className={cn(
                  'inline-flex items-center justify-center',
                  logoBurst > 0 && 'animate-fp-pop'
                )}
              >
                <FpLogo size={19} />
              </span>
            </button>

            <div className={cn('brand-drawer h-9 min-w-0', brandExpanded && 'is-open')}>
              <div className="brand-drawer-inner h-full">
                <Link
                  href="/"
                  onClick={() => handleNavClick('/')}
                  tabIndex={brandExpanded ? 0 : -1}
                  className="brand-name-text h-full pl-1.5 font-[family-name:var(--font-display)] text-[12.5px] sm:text-[14px] font-semibold leading-none tracking-[-0.02em] text-[#0F0F10] dark:text-[#F3F1EC] whitespace-nowrap truncate"
                >
                  Farell Elghifari Putratama
                </Link>
              </div>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-0.5">
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              className={cn(
                'flex h-9 w-9 items-center justify-center rounded-full transition-all duration-150 active:scale-90 cursor-pointer',
                menuOpen
                  ? 'bg-[#2236F0] text-[#F3F1EC] dark:bg-[#C9CEFF] dark:text-[#0F0F10]'
                  : 'text-[#2236F0] dark:text-[#C9CEFF] hover:bg-black/5 dark:hover:bg-white/10'
              )}
              aria-label="Open menu"
              aria-expanded={menuOpen}
            >
              <LayoutGrid size={17} />
            </button>
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setIsOpen((v) => !v)}
              className={cn(
                'flex h-9 w-9 items-center justify-center rounded-full transition-all duration-150 active:scale-90 cursor-pointer',
                isOpen
                  ? 'bg-[#2236F0] text-[#F3F1EC] dark:bg-[#C9CEFF] dark:text-[#0F0F10]'
                  : 'text-foreground/80 hover:bg-black/5 dark:hover:bg-white/10'
              )}
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isOpen}
            >
              {isOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Bento Menu Popup */}
      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-30 bg-black/60 backdrop-blur-[2px] lg:hidden animate-fade-in"
            onClick={() => setIsOpen(false)}
          />
          <div className="fixed top-[74px] left-3 right-3 z-40 lg:hidden animate-modal-pop">
            <div className="rounded-[26px] bg-white/95 dark:bg-[#151518]/95 backdrop-blur-md p-3 shadow-2xl ring-1 ring-black/8 dark:ring-white/10 space-y-2.5">
              <div className="grid grid-cols-2 gap-1.5">
                {navItems.map((item, i) => {
                  const active = isActive(item.href)
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => {
                        handleNavClick(item.href)
                        setIsOpen(false)
                      }}
                      className={cn(
                        'rounded-[16px] px-3.5 py-3 text-[14px] font-medium transition-all duration-150 active:scale-95 flex flex-col gap-1',
                        active
                          ? 'bg-[#2236F0] text-[#F3F1EC] dark:bg-[#C9CEFF] dark:text-[#0F0F10]'
                          : 'bg-[#F3F1EC] text-[#0F0F10] dark:bg-[#18181B] dark:text-[#A9A7A1]'
                      )}
                    >
                      <span
                        className={cn(
                          'font-mono text-[10px]',
                          active
                            ? 'text-[#F3F1EC]/80 dark:text-[#0F0F10]/70'
                            : 'text-[#2236F0] dark:text-[#C9CEFF]'
                        )}
                      >
                        0{i + 1}
                      </span>
                      <span>{item.label}</span>
                    </Link>
                  )
                })}
                <Link
                  href="/achievement"
                  onClick={() => {
                    handleNavClick('/achievement')
                    setIsOpen(false)
                  }}
                  className={cn(
                    'rounded-[16px] px-3.5 py-3 text-[14px] font-medium transition-all duration-150 active:scale-95 flex flex-col gap-1',
                    isActive('/achievement')
                      ? 'bg-[#2236F0] text-[#F3F1EC] dark:bg-[#C9CEFF] dark:text-[#0F0F10]'
                      : 'bg-[#F3F1EC] text-[#0F0F10] dark:bg-[#18181B] dark:text-[#A9A7A1]'
                  )}
                >
                  <span className={cn('font-mono text-[10px]', isActive('/achievement') ? 'text-[#F3F1EC]/80 dark:text-[#0F0F10]/70' : 'text-[#2236F0] dark:text-[#C9CEFF]')}>07</span>
                  <span>Achievements</span>
                </Link>
                <Link
                  href="/links"
                  onClick={() => {
                    handleNavClick('/links')
                    setIsOpen(false)
                  }}
                  className="rounded-[16px] bg-[#F3F1EC] dark:bg-[#18181B] px-3.5 py-3 text-[14px] font-medium active:scale-95 transition-transform flex flex-col gap-1"
                >
                  <span className="font-mono text-[10px] text-[#2236F0] dark:text-[#C9CEFF]">08</span>
                  <span>Social Links</span>
                </Link>
              </div>

              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center justify-center gap-1.5 rounded-[14px] bg-[#E7E3DA] dark:bg-[#18181B] px-3 py-2.5 text-[12.5px] font-medium cursor-pointer active:scale-95 transition-transform"
                >
                  {copied ? <Check size={13} /> : <Copy size={13} />}
                  <span>{copied ? 'Copied' : 'Copy email'}</span>
                </button>
                <a
                  href="/documents/cv.pdf"
                  download
                  className="inline-flex items-center justify-center gap-1.5 rounded-[14px] bg-[#E7E3DA] dark:bg-[#18181B] px-3 py-2.5 text-[12.5px] font-medium active:scale-95 transition-transform"
                >
                  <Download size={13} />
                  <span>Download CV</span>
                </a>
              </div>

              <button
                type="button"
                onClick={() => {
                  setIsOpen(false)
                  openContact()
                }}
                className={cn(
                  'block w-full rounded-[16px] px-4 py-3 text-center text-[14.5px] font-semibold transition-colors active:scale-95 cursor-pointer',
                  isActive('/contact') || contactOpen
                    ? 'bg-[#2236F0] text-[#F3F1EC] dark:bg-[#C9CEFF] dark:text-[#0F0F10]'
                    : 'bg-[#0F0F10] text-[#F3F1EC] dark:bg-[#F3F1EC] dark:text-[#0F0F10]'
                )}
              >
                Contact
              </button>
            </div>
          </div>
        </>
      )}

      {/* Bento Menu Popup */}
      <CommandMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  )
}
