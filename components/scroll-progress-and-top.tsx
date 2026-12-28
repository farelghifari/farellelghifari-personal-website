'use client'

import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'

export function ScrollProgressAndTop() {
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

  if (!showTopButton) return null

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-[#F3F1EC] text-[#0F0F10] dark:bg-[#1E1E22] dark:text-[#F3F1EC] shadow-lg shadow-black/25 hover:-translate-y-0.5 hover:bg-[#2236F0] hover:text-[#F3F1EC] dark:hover:bg-[#C9CEFF] dark:hover:text-[#0F0F10] transition-all duration-200 cursor-pointer"
      aria-label="Back to top"
    >
      <ArrowUp size={18} />
    </button>
  )
}
