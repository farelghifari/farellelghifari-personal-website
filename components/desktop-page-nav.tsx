'use client'

import { useRouter, usePathname } from 'next/navigation'
import { useEffect } from 'react'
import Link from 'next/link'
import { ArrowLeft, ArrowRight } from 'lucide-react'

const orderedPages = [
  { label: 'Home', href: '/' },
  { label: 'Education', href: '/education' },
  { label: 'Experience', href: '/experience' },
  { label: 'Organization', href: '/organization' },
  { label: 'Projects', href: '/projects' },
  { label: 'Certification', href: '/certification' },
  { label: 'Contact', href: '/contact' },
]

export function DesktopPageNav() {
  const pathname = usePathname()
  const router = useRouter()

  // Cari index page sekarang
  const currentIndex = orderedPages.findIndex(
    (p) => p.href !== '/' && pathname.startsWith(p.href)
  )
  const idx = currentIndex >= 0 ? currentIndex : 0

  const prevPage = idx > 0 ? orderedPages[idx - 1] : null
  const nextPage = idx < orderedPages.length - 1 ? orderedPages[idx + 1] : null

  // Bind Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        document.activeElement?.tagName === 'INPUT' ||
        document.activeElement?.tagName === 'TEXTAREA' ||
        (document.activeElement as HTMLElement)?.isContentEditable
      ) {
        return
      }

      if (e.key === 'ArrowLeft' && prevPage) {
        router.push(prevPage.href)
      } else if (e.key === 'ArrowRight' && nextPage) {
        router.push(nextPage.href)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [prevPage, nextPage, router])

  // Jangan muncul di halaman links atau home
  if (pathname === '/links' || pathname === '/') return null

  return (
    <div className="fixed top-[84px] left-1/2 -translate-x-1/2 z-30 hidden lg:flex items-center justify-between pointer-events-none w-full max-w-5xl px-4 animate-fade-in-up">
      {/* Back button */}
      <div className="w-36 flex justify-start">
        {prevPage && (
          <Link
            href={prevPage.href}
            className="pointer-events-auto flex items-center gap-2 rounded-full border border-border/60 bg-card/40 hover:bg-card/65 backdrop-blur-xl px-4 py-2 text-xs font-semibold text-foreground/70 hover:text-primary shadow-sm hover:shadow-md hover:shadow-primary/3 transition-all duration-300 hover:border-primary/35 hover:-translate-x-0.5 active:scale-95 group"
          >
            <ArrowLeft size={14} className="transition-transform duration-300 group-hover:-translate-x-0.5" />
            <span>{prevPage.label}</span>
          </Link>
        )}
      </div>

      {/* Spacing */}
      <div className="flex-1" />

      {/* Next button */}
      <div className="w-36 flex justify-end">
        {nextPage && (
          <Link
            href={nextPage.href}
            className="pointer-events-auto flex items-center gap-2 rounded-full border border-border/60 bg-card/40 hover:bg-card/65 backdrop-blur-xl px-4 py-2 text-xs font-semibold text-foreground/70 hover:text-primary shadow-sm hover:shadow-md hover:shadow-primary/3 transition-all duration-300 hover:border-primary/35 hover:translate-x-0.5 active:scale-95 group"
          >
            <span>{nextPage.label}</span>
            <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
        )}
      </div>
    </div>
  )
}