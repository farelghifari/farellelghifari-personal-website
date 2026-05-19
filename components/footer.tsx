'use client'

import React, { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { Mail, Phone, MapPin, ExternalLink, MessageSquare, Send } from 'lucide-react'
import { CvDownloadButton } from '@/components/cv-download-button'

export function Footer() {
  const pathname = usePathname()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [year, setYear] = useState<number>(2024)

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
          message
        })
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
    <footer className="relative border-t border-border/40 bg-background/30 dark:bg-zinc-950/20 backdrop-blur-xl mt-24">
      {/* Decorative top ambient glow line */}
      <div className="absolute top-0 left-1/4 right-1/4 h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-12 md:gap-8 md:grid-cols-12 items-start">
          
          {/* Brand & Contact Info - Left Column */}
          <div className="space-y-6 md:col-span-6 lg:col-span-5">
            <div className="space-y-3">
              <h2 className="text-xl font-black text-foreground tracking-tight flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-primary" />
                Farell Elghifari
              </h2>
              <p className="text-sm text-foreground/60 leading-relaxed max-w-sm">
                Multidisciplinary engineer, developer, and builder exploring the intersection of business, technology, and operations.
              </p>
            </div>

            <div className="space-y-4 pt-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-foreground/40">Connect</h3>
              <div className="space-y-3">
                <a 
                  href="mailto:farellelghifari@gmail.com" 
                  className="group flex items-center gap-3 text-sm text-foreground/70 hover:text-primary transition-colors w-fit"
                >
                  <div className="p-2.5 rounded-xl bg-primary/5 border border-primary/10 group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-all">
                    <Mail size={16} />
                  </div>
                  <span className="font-medium group-hover:underline">farellelghifari@gmail.com</span>
                </a>
                
                <a 
                  href="tel:+6281346864377" 
                  className="group flex items-center gap-3 text-sm text-foreground/70 hover:text-primary transition-colors w-fit"
                >
                  <div className="p-2.5 rounded-xl bg-primary/5 border border-primary/10 group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-all">
                    <Phone size={16} />
                  </div>
                  <span className="font-medium group-hover:underline">+62 813 4686 4377</span>
                </a>

                <div className="flex items-center gap-3 text-sm text-foreground/70 w-fit">
                  <div className="p-2.5 rounded-xl bg-primary/5 border border-primary/10 text-primary">
                    <MapPin size={16} />
                  </div>
                  <span className="font-medium">Jakarta, Indonesia</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-3">
              <Link
                href="/links"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary/10 border border-primary/20 text-primary hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all font-semibold text-xs uppercase tracking-wider"
              >
                <span>Social Links</span>
                <ExternalLink size={13} />
              </Link>
              <CvDownloadButton variant="compact" />
            </div>
          </div>

          {/* Quick Message Form - Right Column */}
          <div className="md:col-span-6 lg:col-span-7 bg-background/20 dark:bg-card/10 border border-border/40 p-6 sm:p-8 rounded-2xl shadow-xl backdrop-blur-md space-y-4">
            <div className="space-y-1">
              <h3 className="text-base font-bold text-foreground tracking-tight flex items-center gap-2">
                <MessageSquare size={18} className="text-primary" />
                Quick Message
              </h3>
              <p className="text-xs text-foreground/50">Drop a brief message to get in touch quickly.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3" suppressHydrationWarning>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Your Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  suppressHydrationWarning
                  className="w-full px-4 py-2.5 rounded-xl bg-background/40 border border-border/50 text-foreground text-sm placeholder:text-foreground/40 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  suppressHydrationWarning
                  className="w-full px-4 py-2.5 rounded-xl bg-background/40 border border-border/50 text-foreground text-sm placeholder:text-foreground/40 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                />
              </div>
              <textarea
                placeholder="Write your message here..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                rows={3}
                suppressHydrationWarning
                className="w-full px-4 py-2.5 rounded-xl bg-background/40 border border-border/50 text-foreground text-sm placeholder:text-foreground/40 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none"
              />
              <button
                type="submit"
                disabled={isSubmitting}
                suppressHydrationWarning
                className="group w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-primary text-primary-foreground font-bold hover:bg-primary/95 shadow-md shadow-primary/10 transition-all text-sm disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span>Sending...</span>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </>
                )}
              </button>
            </form>
          </div>

        </div>

        {/* Bottom copyright section */}
        <div className="border-t border-border/40 mt-16 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-foreground/50">
          <p>© {year} Farell Elghifari Putratama. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="mailto:farellelghifari@gmail.com" className="hover:underline">Contact</a>
            <span>•</span>
            <Link href="/links" className="hover:underline">Links</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
