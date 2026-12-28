'use client'

import React, { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { Mail, Phone, MapPin, Send, ExternalLink } from 'lucide-react'
import { CvDownloadButton } from '@/components/cv-download-button'

export function Footer() {
  const pathname = usePathname()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [year, setYear] = useState<number>(2026)

  useEffect(() => {
    setYear(new Date().getFullYear())
  }, [])

  if (pathname === '/contact' || pathname === '/links') {
    return null
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          subject: 'Quick Message from Portfolio',
          message,
        }),
      })
      if (response.ok) {
        setEmail('')
        setName('')
        setMessage('')
        alert('Message sent successfully!')
      }
    } catch (error) {
      console.error('Error sending message:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <footer className="f-ink px-4 sm:px-8 lg:px-14 pt-10 sm:pt-14 pb-3 sm:pb-4">
      <div className="mx-auto max-w-[1440px] space-y-6 sm:space-y-8">
        <div className="grid gap-7 sm:gap-10 lg:grid-cols-12 items-start">
          {/* Brand & Info — second on mobile, left on desktop */}
          <div className="order-2 lg:order-1 space-y-4 sm:space-y-6 lg:col-span-5">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-[#2236F0] dark:bg-[#C9CEFF]" />
                <span className="font-[family-name:var(--font-display)] text-[17px] sm:text-[20px] font-semibold tracking-[-0.02em]">
                  Farell Elghifari Putratama
                </span>
              </div>
              <p className="max-w-sm text-[13px] sm:text-[14px] leading-[1.55] text-[#5E5B55] dark:text-[#A9A7A1]">
                Multidisciplinary engineer bridging naval architecture, energy systems, operations, technology, and business.
              </p>
            </div>

            <div className="space-y-2 text-[13px] sm:text-[14px] text-[#5E5B55] dark:text-[#A9A7A1]">
              <a
                href="mailto:farellelghifari@gmail.com"
                className="flex w-fit items-center gap-2.5 hover:text-[#0F0F10] dark:hover:text-[#F3F1EC] transition-colors"
              >
                <Mail size={15} className="text-[#2236F0] dark:text-[#C9CEFF]" />
                <span>farellelghifari@gmail.com</span>
              </a>
              <a
                href="tel:+6281346864377"
                className="flex w-fit items-center gap-2.5 hover:text-[#0F0F10] dark:hover:text-[#F3F1EC] transition-colors"
              >
                <Phone size={15} className="text-[#2236F0] dark:text-[#C9CEFF]" />
                <span>+62 813 4686 4377</span>
              </a>
              <div className="flex w-fit items-center gap-2.5">
                <MapPin size={15} className="text-[#2236F0] dark:text-[#C9CEFF]" />
                <span>Jakarta, Indonesia</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                href="/links"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#E7E3DA] text-[#0F0F10] hover:bg-[#DDD8CC] dark:bg-[#18181B] dark:text-[#F3F1EC] dark:hover:bg-[#242429] px-4 py-2 text-[13px] font-medium transition-colors"
              >
                <span>Social Links</span>
                <ExternalLink size={13} />
              </Link>
              <CvDownloadButton variant="compact" />
            </div>
          </div>

          {/* Quick Message Card — first on mobile, right on desktop */}
          <div className="order-1 lg:order-2 lg:col-span-7 rounded-[22px] sm:rounded-[26px] bg-white dark:bg-[#18181B] p-4 sm:p-8 space-y-3 sm:space-y-4">
            <div className="space-y-0.5 sm:space-y-1">
              <h3 className="font-[family-name:var(--font-display)] text-[17px] sm:text-[19px] font-semibold tracking-[-0.02em]">
                Quick message
              </h3>
              <p className="text-[12.5px] sm:text-[13.5px] text-[#5E5B55] dark:text-[#A9A7A1]">
                Drop a short note — it goes straight to my inbox.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-2.5 sm:space-y-3" suppressHydrationWarning>
              <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                <input
                  type="text"
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  suppressHydrationWarning
                  className="w-full rounded-[12px] sm:rounded-[14px] bg-[#F3F1EC] dark:bg-[#0F0F10] px-3 sm:px-4 py-2.5 sm:py-3 text-[13px] sm:text-[14px] text-[#0F0F10] dark:text-[#F3F1EC] placeholder:text-[#5E5B55]/70 dark:placeholder:text-[#A9A7A1]/60 focus:outline-none focus:ring-2 focus:ring-[#2236F0] dark:focus:ring-[#C9CEFF]"
                />
                <input
                  type="email"
                  placeholder="Your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  suppressHydrationWarning
                  className="w-full rounded-[12px] sm:rounded-[14px] bg-[#F3F1EC] dark:bg-[#0F0F10] px-3 sm:px-4 py-2.5 sm:py-3 text-[13px] sm:text-[14px] text-[#0F0F10] dark:text-[#F3F1EC] placeholder:text-[#5E5B55]/70 dark:placeholder:text-[#A9A7A1]/60 focus:outline-none focus:ring-2 focus:ring-[#2236F0] dark:focus:ring-[#C9CEFF]"
                />
              </div>
              <textarea
                placeholder="Write your message..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                rows={2}
                suppressHydrationWarning
                className="w-full rounded-[12px] sm:rounded-[14px] bg-[#F3F1EC] dark:bg-[#0F0F10] px-3 sm:px-4 py-2.5 sm:py-3 text-[13px] sm:text-[14px] text-[#0F0F10] dark:text-[#F3F1EC] placeholder:text-[#5E5B55]/70 dark:placeholder:text-[#A9A7A1]/60 focus:outline-none focus:ring-2 focus:ring-[#2236F0] dark:focus:ring-[#C9CEFF] resize-none"
              />
              <button
                type="submit"
                disabled={isSubmitting}
                suppressHydrationWarning
                className="w-full sm:w-auto inline-flex min-h-[42px] sm:min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#0F0F10] text-[#F3F1EC] hover:bg-[#2236F0] dark:bg-[#F3F1EC] dark:text-[#0F0F10] dark:hover:bg-[#E7E3DA] px-6 text-[13.5px] sm:text-[14px] font-semibold transition-colors disabled:opacity-50 cursor-pointer"
              >
                <span>{isSubmitting ? 'Sending...' : 'Send message'}</span>
                <Send size={14} />
              </button>
            </form>
          </div>
        </div>

        {/* Slim copyright strip pinned tight at the bottom */}
        <div className="border-t border-[#DDD8CC] dark:border-[#1E1E22] pt-3 text-center font-mono text-[10.5px] leading-none text-[#5E5B55] dark:text-[#A9A7A1]">
          <p>© {year} Farell Elghifari Putratama</p>
        </div>
      </div>
    </footer>
  )
}
