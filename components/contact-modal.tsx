'use client'

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Github,
  Instagram,
  Linkedin,
  Loader,
  Mail,
  MapPin,
  Maximize2,
  MessageCircle,
  Phone,
  Send,
  X,
} from 'lucide-react'
import { toast } from 'sonner'
import { contactInfo } from '@/data/contact'
import { cn } from '@/lib/utils'

interface ContactModalOptions {
  subject?: string
  contextLabel?: string
}

interface ContactModalContextValue {
  isOpen: boolean
  openContact: (options?: ContactModalOptions) => void
  closeContact: () => void
}

const ContactModalContext = createContext<ContactModalContextValue | null>(null)

export function useContactModal() {
  const ctx = useContext(ContactModalContext)
  if (!ctx) {
    throw new Error('useContactModal must be used inside ContactProvider')
  }
  return ctx
}

export function ContactProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const [isOpen, setIsOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [contextLabel, setContextLabel] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [sendState, setSendState] = useState<'idle' | 'sending' | 'sent'>('idle')
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const openContact = useCallback((options?: ContactModalOptions) => {
    if (options?.subject) {
      setFormData((prev) => ({
        ...prev,
        subject: options.subject || '',
      }))
    }
    setContextLabel(options?.contextLabel || null)
    setIsOpen(true)
  }, [])

  const closeContact = useCallback(() => {
    setIsOpen(false)
  }, [])

  const handleExpandToPage = useCallback(() => {
    setIsOpen(false)
    router.push('/contact')
  }, [router])

  useEffect(() => {
    if (!isOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [isOpen])

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactInfo.email)
      setCopied(true)
      toast.success('Email copied to clipboard')
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      toast.error('Could not copy email')
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.subject.trim() ||
      !formData.message.trim()
    ) {
      toast.error('Please fill in all fields')
      return
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.email)) {
      toast.error('Please enter a valid email address')
      return
    }

    setSendState('sending')
    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      const data = await response.json()
      if (!response.ok) {
        throw new Error(data.error || 'Failed to send email')
      }
      toast.success("Message sent! I'll get back to you soon.")
      setFormData({ name: '', email: '', subject: '', message: '' })
      setSendState('sent')
      window.setTimeout(() => {
        setSendState('idle')
        setIsOpen(false)
      }, 1200)
    } catch (error) {
      console.error('Contact popup submit error:', error)
      toast.error(
        error instanceof Error
          ? error.message
          : 'Failed to send message. Please try again.'
      )
      setSendState('idle')
    }
  }

  const socialIcon = (icon: string) => {
    switch (icon) {
      case 'Linkedin':
        return <Linkedin size={14} />
      case 'Github':
        return <Github size={14} />
      case 'Instagram':
        return <Instagram size={14} />
      default:
        return <Mail size={14} />
    }
  }

  const inputClass =
    'w-full rounded-[13px] bg-[#F3F1EC] dark:bg-[#0F0F10] px-3.5 py-2.5 text-[14px] text-[#0F0F10] dark:text-[#F3F1EC] placeholder:text-[#5E5B55]/70 dark:placeholder:text-[#A9A7A1]/60 focus:outline-none focus:ring-2 focus:ring-[#2236F0] dark:focus:ring-[#C9CEFF] transition-shadow'

  return (
    <ContactModalContext.Provider value={{ isOpen, openContact, closeContact }}>
      {children}

      {mounted &&
        isOpen &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Quick contact"
            className="fixed inset-0 z-[95] flex items-center justify-center bg-black/72 p-3 sm:p-6 animate-fade-in"
            onClick={closeContact}
          >
            <div
              className="flex w-full max-w-3xl max-h-[90svh] flex-col overflow-hidden rounded-[24px] sm:rounded-[28px] bg-white text-[#0F0F10] dark:bg-[#151518] dark:text-[#F3F1EC] shadow-[0_40px_110px_-20px_rgba(0,0,0,0.82)] ring-1 ring-black/8 dark:ring-white/10 animate-modal-pop"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Top Header */}
              <div className="flex shrink-0 items-center justify-between gap-3 border-b border-[#E5E1D8] dark:border-[#242429] px-5 sm:px-6 py-4">
                <div className="min-w-0 space-y-0.5">
                  <div className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.04em] text-[#2236F0] dark:text-[#C9CEFF]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#2236F0] dark:bg-[#C9CEFF]" />
                    <span>DIRECT · {contactInfo.timezone}</span>
                  </div>
                  <h2 className="font-[family-name:var(--font-display)] text-[20px] sm:text-[24px] font-semibold leading-tight tracking-[-0.025em] truncate">
                    Get in touch
                  </h2>
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handleExpandToPage}
                    className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#F3F1EC] hover:bg-[#E8EBFF] hover:text-[#2236F0] dark:bg-[#1E1E22] dark:hover:bg-[#25252C] dark:hover:text-[#C9CEFF] px-3 sm:px-3.5 text-[12px] font-medium transition-colors cursor-pointer"
                    title="Open full contact page"
                  >
                    <Maximize2 size={13} />
                    <span className="hidden sm:inline">Expand to page</span>
                  </button>
                  <button
                    type="button"
                    onClick={closeContact}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F3F1EC] hover:bg-[#2236F0] hover:text-white dark:bg-[#1E1E22] dark:hover:bg-[#C9CEFF] dark:hover:text-[#0F0F10] transition-colors cursor-pointer"
                    aria-label="Close contact dialog"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>

              {/* Scrollable Body */}
              <div className="flex-1 overflow-y-auto p-5 sm:p-6">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                  {/* Form — first on mobile, right on desktop */}
                  <form
                    onSubmit={handleSubmit}
                    className="order-1 md:order-2 md:col-span-7 space-y-3.5"
                  >
                    {contextLabel && (
                      <div className="inline-flex max-w-full items-center gap-2 rounded-full bg-[#E8EBFF] dark:bg-[#2236F0]/20 px-3 py-1 font-mono text-[10.5px] text-[#2236F0] dark:text-[#C9CEFF]">
                        <span className="truncate">Re: {contextLabel}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label
                          htmlFor="modal-contact-name"
                          className="block font-mono text-[10.5px] uppercase tracking-[0.04em] text-[#5E5B55] dark:text-[#A9A7A1]"
                        >
                          Name
                        </label>
                        <input
                          id="modal-contact-name"
                          type="text"
                          placeholder="Your name"
                          value={formData.name}
                          onChange={(e) =>
                            setFormData((p) => ({ ...p, name: e.target.value }))
                          }
                          disabled={sendState === 'sending'}
                          className={inputClass}
                        />
                      </div>
                      <div className="space-y-1">
                        <label
                          htmlFor="modal-contact-email"
                          className="block font-mono text-[10.5px] uppercase tracking-[0.04em] text-[#5E5B55] dark:text-[#A9A7A1]"
                        >
                          Email
                        </label>
                        <input
                          id="modal-contact-email"
                          type="email"
                          placeholder="you@company.com"
                          value={formData.email}
                          onChange={(e) =>
                            setFormData((p) => ({ ...p, email: e.target.value }))
                          }
                          disabled={sendState === 'sending'}
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label
                        htmlFor="modal-contact-subject"
                        className="block font-mono text-[10.5px] uppercase tracking-[0.04em] text-[#5E5B55] dark:text-[#A9A7A1]"
                      >
                        Subject
                      </label>
                      <input
                        id="modal-contact-subject"
                        type="text"
                        placeholder="Role opportunity, collaboration, or inquiry"
                        value={formData.subject}
                        onChange={(e) =>
                          setFormData((p) => ({ ...p, subject: e.target.value }))
                        }
                        disabled={sendState === 'sending'}
                        className={inputClass}
                      />
                    </div>

                    <div className="space-y-1">
                      <label
                        htmlFor="modal-contact-message"
                        className="block font-mono text-[10.5px] uppercase tracking-[0.04em] text-[#5E5B55] dark:text-[#A9A7A1]"
                      >
                        Message
                      </label>
                      <textarea
                        id="modal-contact-message"
                        rows={4}
                        placeholder="Write a brief note..."
                        value={formData.message}
                        onChange={(e) =>
                          setFormData((p) => ({ ...p, message: e.target.value }))
                        }
                        disabled={sendState === 'sending'}
                        className={`${inputClass} resize-none`}
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={sendState === 'sending'}
                      className={cn(
                        'group relative overflow-hidden w-full flex min-h-[46px] items-center justify-center gap-2 rounded-full px-6 text-[14px] font-semibold transition-all duration-300 active:scale-[0.97] cursor-pointer disabled:cursor-wait',
                        sendState === 'sent'
                          ? 'bg-[#1C8D5B] text-white'
                          : sendState === 'sending'
                            ? 'bg-[#2236F0] text-[#F3F1EC] btn-send-shimmer'
                            : 'bg-[#0F0F10] text-[#F3F1EC] hover:bg-[#2236F0] dark:bg-[#F3F1EC] dark:text-[#0F0F10] dark:hover:bg-[#C9CEFF]'
                      )}
                    >
                      {sendState === 'sending' ? (
                        <>
                          <Loader size={16} className="animate-spin" />
                          <span>Sending...</span>
                        </>
                      ) : sendState === 'sent' ? (
                        <span className="inline-flex items-center gap-2 animate-send-check">
                          <Check size={17} strokeWidth={2.5} />
                          <span>Message sent!</span>
                        </span>
                      ) : (
                        <>
                          <Send
                            size={15}
                            className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          />
                          <span>Send message</span>
                        </>
                      )}
                    </button>
                  </form>

                  {/* Profile & Direct Details — second on mobile, left on desktop */}
                  <div className="order-2 md:order-1 md:col-span-5 rounded-[20px] bg-[#F3F1EC] dark:bg-[#1E1E22] p-4 sm:p-5 space-y-4">
                    <div className="flex items-center gap-3.5">
                      <div className="portrait-glass relative h-[72px] w-[54px] shrink-0 overflow-hidden rounded-[12px]">
                        <Image
                          src={contactInfo.profileImage}
                          alt="Farell Elghifari Putratama"
                          fill
                          sizes="54px"
                          className="z-[1] object-cover object-top drop-shadow-[0_8px_14px_rgba(10,16,32,0.28)]"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="font-[family-name:var(--font-display)] text-[15.5px] font-semibold leading-tight tracking-[-0.015em]">
                          Farell Elghifari Putratama
                        </p>
                        <p className="text-[12px] text-[#5E5B55] dark:text-[#A9A7A1] mt-1">
                          Engineering · Tech · Operations
                        </p>
                      </div>
                    </div>

                    <div className="space-y-2 border-t border-[#E5E1D8] dark:border-[#2B2B32] pt-3.5 text-[13px]">
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="group flex w-full items-center justify-between gap-2 rounded-[10px] hover:bg-white/70 dark:hover:bg-[#151518] px-2 py-1.5 -mx-2 transition-colors cursor-pointer text-left"
                      >
                        <span className="flex min-w-0 items-center gap-2 text-[#5E5B55] dark:text-[#A9A7A1] group-hover:text-foreground">
                          <Mail size={14} className="shrink-0 text-[#2236F0] dark:text-[#C9CEFF]" />
                          <span className="truncate">{contactInfo.email}</span>
                        </span>
                        <span className="shrink-0 text-[#5E5B55] dark:text-[#A9A7A1]">
                          {copied ? <Check size={13} className="text-[#2236F0] dark:text-[#C9CEFF]" /> : <Copy size={13} />}
                        </span>
                      </button>

                      <a
                        href={`tel:${contactInfo.phone}`}
                        className="flex items-center gap-2 rounded-[10px] hover:bg-white/70 dark:hover:bg-[#151518] px-2 py-1.5 -mx-2 text-[#5E5B55] dark:text-[#A9A7A1] hover:text-foreground transition-colors"
                      >
                        <Phone size={14} className="shrink-0 text-[#2236F0] dark:text-[#C9CEFF]" />
                        <span>{contactInfo.phone}</span>
                      </a>

                      <div className="flex items-center gap-2 px-2 py-1 -mx-2 text-[#5E5B55] dark:text-[#A9A7A1]">
                        <MapPin size={14} className="shrink-0 text-[#2236F0] dark:text-[#C9CEFF]" />
                        <span>{contactInfo.location}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5 border-t border-[#E5E1D8] dark:border-[#2B2B32] pt-3.5">
                      {contactInfo.socialLinks
                        .filter((s) => s.platform !== 'Email')
                        .map((s) => (
                          <a
                            key={s.platform}
                            href={s.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full bg-white dark:bg-[#151518] hover:bg-[#2236F0] hover:text-white dark:hover:bg-[#C9CEFF] dark:hover:text-[#0F0F10] px-3 py-1.5 text-[11.5px] font-medium transition-colors"
                          >
                            {socialIcon(s.icon)}
                            <span>{s.platform}</span>
                          </a>
                        ))}
                    </div>

                    <div className="space-y-2 pt-0.5">
                      <a
                        href="https://wa.me/6281346864377"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex min-h-[40px] items-center justify-center gap-2 rounded-full bg-[#1C8D5B] text-white hover:bg-[#16734A] px-3 text-[12.5px] font-semibold transition-colors"
                      >
                        <MessageCircle size={14} />
                        <span>Chat on WhatsApp</span>
                      </a>
                      <div className="grid grid-cols-2 gap-2">
                        <a
                          href="/documents/cv.pdf"
                          download
                          className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-full bg-[#0F0F10] text-[#F3F1EC] hover:bg-[#2236F0] dark:bg-[#F3F1EC] dark:text-[#0F0F10] dark:hover:bg-[#E7E3DA] px-3 text-[12px] font-semibold transition-colors"
                        >
                          <Download size={13} />
                          <span>CV</span>
                        </a>
                        <Link
                          href="/links"
                          onClick={closeContact}
                          className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-full bg-white dark:bg-[#151518] text-foreground hover:bg-[#E8EBFF] dark:hover:bg-[#25252C] px-3 text-[12px] font-medium transition-colors"
                        >
                          <ExternalLink size={13} />
                          <span>Links</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Mobile subtle footer link to full page */}
              <div className="flex sm:hidden shrink-0 items-center justify-between border-t border-[#E5E1D8] dark:border-[#242429] bg-[#FAF9F6] dark:bg-[#0F0F10] px-5 py-2.5 text-[11.5px]">
                <span className="text-[#5E5B55] dark:text-[#A9A7A1]">Prefer a full view?</span>
                <button
                  type="button"
                  onClick={handleExpandToPage}
                  className="inline-flex items-center gap-1 font-medium text-[#2236F0] dark:text-[#C9CEFF] cursor-pointer"
                >
                  <span>Expand to page</span>
                  <Maximize2 size={11} />
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </ContactModalContext.Provider>
  )
}

export function OpenContactButton({
  subject,
  contextLabel,
  className,
  children,
}: {
  subject?: string
  contextLabel?: string
  className?: string
  children: React.ReactNode
}) {
  const { openContact } = useContactModal()
  return (
    <button
      type="button"
      onClick={() => openContact({ subject, contextLabel })}
      className={cn('cursor-pointer', className)}
    >
      {children}
    </button>
  )
}
