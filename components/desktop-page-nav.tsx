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

  const currentIndex = orderedPages.findIndex(
    (p) => p.href !== '/' && pathname.startsWith(p.href)
  )
  const idx = currentIndex >= 0 ? currentIndex : 0

  const prevPage = idx > 0 ? orderedPages[idx - 1] : null
  const nextPage = idx < orderedPages.length - 1 ? orderedPages[idx + 1] : null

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

  if (pathname === '/links' || pathname === '/') return null

  return (
    <div className="fixed top-[80px] left-1/2 -translate-x-1/2 z-30 hidden xl:flex items-center justify-between pointer-events-none w-full max-w-6xl px-6">
      <div className="w-36 flex justify-start">
        {prevPage && (
          <Link
            href={prevPage.href}
            className="pointer-events-auto inline-flex items-center gap-2 rounded-full bg-white text-[#5E5B55] hover:text-[#0F0F10] dark:bg-[#18181B] dark:text-[#A9A7A1] dark:hover:text-[#F3F1EC] px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.04em] shadow-sm transition-transform duration-200 hover:-translate-x-0.5"
          >
            <ArrowLeft size={13} />
            <span>{prevPage.label}</span>
          </Link>
        )}
      </div>

      <div className="flex-1" />

      <div className="w-36 flex justify-end">
        {nextPage && (
          <Link
            href={nextPage.href}
            className="pointer-events-auto inline-flex items-center gap-2 rounded-full bg-white text-[#5E5B55] hover:text-[#0F0F10] dark:bg-[#18181B] dark:text-[#A9A7A1] dark:hover:text-[#F3F1EC] px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.04em] shadow-sm transition-transform duration-200 hover:translate-x-0.5"
          >
            <span>{nextPage.label}</span>
            <ArrowRight size={13} />
          </Link>
        )}
      </div>
    </div>
  )
}
