'use client'

import React, { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import {
  Check,
  ExternalLink,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react'
import { toast } from 'sonner'
import { CvDownloadButton } from '@/components/cv-download-button'
import { cn } from '@/lib/utils'

export function Footer() {
  const pathname = usePathname()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [sendState, setSendState] = useState<'idle' | 'sending' | 'sent'>('idle')
  const [year, setYear] = useState<number>(2026)

  useEffect(() => {
    setYear(new Date().getFullYear())
  }, [])

  if (pathname === '/contact' || pathname === '/links') {
    return null
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (sendState === 'sending') return
    setSendState('sending')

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
      if (!response.ok) {
        const data = await response.json().catch(() => ({}))
        throw new Error(data.error || 'Failed to send message')
      }
      setEmail('')
      setName('')
      setMessage('')
      setSendState('sent')
      toast.success("Message sent! I'll get back to you soon.")
      window.setTimeout(() => setSendState('idle'), 2600)
    } catch (error) {
      console.error('Error sending message:', error)
      toast.error(
        error instanceof Error
          ? error.message
          : 'Failed to send message. Please try again.'
      )
      setSendState('idle')
    }
  }

  return (
    <footer className="relative z-10 f-ink px-4 sm:px-8 lg:px-14 pt-10 sm:pt-14 pb-3 sm:pb-4">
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
              <a
                href="https://wa.me/6281346864377"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#1C8D5B] text-white hover:bg-[#16734A] px-4 py-2 text-[13px] font-semibold transition-colors"
              >
                <MessageCircle size={14} />
                <span>WhatsApp</span>
              </a>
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

          {/* Quick Message Card — desktop only; mobile uses floating bottom-right Contact Center button */}
          <div className="hidden lg:block order-1 lg:order-2 lg:col-span-7 rounded-[22px] sm:rounded-[26px] bg-white dark:bg-[#18181B] p-4 sm:p-8 space-y-3 sm:space-y-4">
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
                  disabled={sendState === 'sending'}
                  suppressHydrationWarning
                  className="w-full rounded-[12px] sm:rounded-[14px] bg-[#F3F1EC] dark:bg-[#0F0F10] px-3 sm:px-4 py-2.5 sm:py-3 text-[13px] sm:text-[14px] text-[#0F0F10] dark:text-[#F3F1EC] placeholder:text-[#5E5B55]/70 dark:placeholder:text-[#A9A7A1]/60 focus:outline-none focus:ring-2 focus:ring-[#2236F0] dark:focus:ring-[#C9CEFF]"
                />
                <input
                  type="email"
                  placeholder="Your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={sendState === 'sending'}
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
                disabled={sendState === 'sending'}
                suppressHydrationWarning
                className="w-full rounded-[12px] sm:rounded-[14px] bg-[#F3F1EC] dark:bg-[#0F0F10] px-3 sm:px-4 py-2.5 sm:py-3 text-[13px] sm:text-[14px] text-[#0F0F10] dark:text-[#F3F1EC] placeholder:text-[#5E5B55]/70 dark:placeholder:text-[#A9A7A1]/60 focus:outline-none focus:ring-2 focus:ring-[#2236F0] dark:focus:ring-[#C9CEFF] resize-none"
              />
              <button
                type="submit"
                disabled={sendState === 'sending'}
                suppressHydrationWarning
                className={cn(
                  'group relative overflow-hidden w-full sm:w-auto inline-flex min-h-[42px] sm:min-h-[46px] items-center justify-center gap-2 rounded-full px-6 text-[13.5px] sm:text-[14px] font-semibold transition-all duration-300 active:scale-[0.97] cursor-pointer disabled:cursor-wait',
                  sendState === 'sent'
                    ? 'bg-[#1C8D5B] text-white'
                    : sendState === 'sending'
                      ? 'bg-[#2236F0] text-[#F3F1EC] btn-send-shimmer'
                      : 'bg-[#0F0F10] text-[#F3F1EC] hover:bg-[#2236F0] dark:bg-[#F3F1EC] dark:text-[#0F0F10] dark:hover:bg-[#C9CEFF]'
                )}
              >
                {sendState === 'sending' ? (
                  <>
                    <Loader2 size={15} className="animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : sendState === 'sent' ? (
                  <span className="inline-flex items-center gap-2 animate-send-check">
                    <Check size={16} strokeWidth={2.5} />
                    <span>Message sent!</span>
                  </span>
                ) : (
                  <>
                    <span>Send message</span>
                    <Send
                      size={14}
                      className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Slim copyright strip pinned tight at the bottom — NO divider line */}
        <div className="pt-2 text-center font-mono text-[10.5px] leading-none text-[#5E5B55] dark:text-[#A9A7A1]">
          <p>© {year} Farell Elghifari Putratama</p>
        </div>
      </div>
    </footer>
  )
}
