'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { ArrowUp, MessageCircle } from 'lucide-react'
import { useContactModal } from '@/components/contact-modal'

export function ScrollProgressAndTop() {
  const pathname = usePathname()
  const { openContact } = useContactModal()
  const [showTopButton, setShowTopButton] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const next = window.scrollY > 520
      setShowTopButton((prev) => (prev === next ? prev : next))
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const hideContactFab = pathname === '/contact' || pathname === '/links'

  return (
    <div className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-2.5">
      {showTopButton && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-[#F3F1EC] text-[#0F0F10] dark:bg-[#1E1E22] dark:text-[#F3F1EC] shadow-lg shadow-black/25 ring-1 ring-black/8 dark:ring-white/10 hover:-translate-y-0.5 hover:bg-[#2236F0] hover:text-[#F3F1EC] dark:hover:bg-[#C9CEFF] dark:hover:text-[#0F0F10] transition-all duration-200 cursor-pointer"
          aria-label="Back to top"
        >
          <ArrowUp size={17} />
        </button>
      )}

      {/* Floating Contact Center button — always accessible on mobile & desktop */}
      {!hideContactFab && (
        <button
          type="button"
          onClick={() => openContact()}
          className="lg:hidden group flex h-12 items-center gap-2 rounded-full bg-[#2236F0] text-[#F3F1EC] dark:bg-[#C9CEFF] dark:text-[#0F0F10] px-4 shadow-[0_12px_30px_-8px_rgba(34,54,240,0.65)] dark:shadow-[0_12px_30px_-8px_rgba(0,0,0,0.85)] active:scale-95 transition-all duration-200 cursor-pointer"
          aria-label="Open contact center"
        >
          <MessageCircle size={18} />
          <span className="text-[13px] font-semibold">Contact</span>
        </button>
      )}
    </div>
  )
}
