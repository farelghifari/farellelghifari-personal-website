'use client'

import React, { useState } from 'react'
import { GlassCard } from './glass-card'
import { toast } from 'sonner'
import { Send, Loader, Check } from 'lucide-react'
import { cn } from '@/lib/utils'

interface FormData {
  name: string
  email: string
  subject: string
  message: string
}

export function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [sendState, setSendState] = useState<'idle' | 'sending' | 'sent'>('idle')
  const isLoading = sendState === 'sending'

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.name.trim() || !formData.email.trim() || !formData.subject.trim() || !formData.message.trim()) {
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
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to send email')
      }

      toast.success("Message sent successfully! I'll get back to you soon.")
      setFormData({ name: '', email: '', subject: '', message: '' })
      setSendState('sent')
      window.setTimeout(() => setSendState('idle'), 2600)
    } catch (error) {
      console.error('Form submission error:', error)
      toast.error(
        error instanceof Error ? error.message : 'Failed to send message. Please try again.'
      )
      setSendState('idle')
    }
  }

  const inputClass =
    'w-full rounded-[14px] bg-[#F3F1EC] dark:bg-[#0F0F10] px-4 py-3 text-[14.5px] text-[#0F0F10] dark:text-[#F3F1EC] placeholder:text-[#5E5B55]/70 dark:placeholder:text-[#A9A7A1]/60 focus:outline-none focus:ring-2 focus:ring-[#2236F0] dark:focus:ring-[#C9CEFF] transition-shadow'

  return (
    <GlassCard hover={false}>
      <form onSubmit={handleSubmit} className="space-y-5">
        <h3 className="font-[family-name:var(--font-display)] text-2xl font-semibold tracking-[-0.02em] text-foreground">
          Send a message
        </h3>

        <div className="space-y-1.5">
          <label htmlFor="name" className="block font-mono text-[11px] uppercase tracking-[0.04em] text-[#5E5B55] dark:text-[#A9A7A1]">
            Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Your name"
            className={inputClass}
            disabled={isLoading}
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="email" className="block font-mono text-[11px] uppercase tracking-[0.04em] text-[#5E5B55] dark:text-[#A9A7A1]">
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="your.email@example.com"
            className={inputClass}
            disabled={isLoading}
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="subject" className="block font-mono text-[11px] uppercase tracking-[0.04em] text-[#5E5B55] dark:text-[#A9A7A1]">
            Subject
          </label>
          <input
            type="text"
            id="subject"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            placeholder="What is this about?"
            className={inputClass}
            disabled={isLoading}
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="message" className="block font-mono text-[11px] uppercase tracking-[0.04em] text-[#5E5B55] dark:text-[#A9A7A1]">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Your message here..."
            rows={5}
            className={`${inputClass} resize-none`}
            disabled={isLoading}
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className={cn(
            'group relative overflow-hidden w-full flex min-h-[50px] items-center justify-center gap-2 rounded-full px-6 font-semibold transition-all duration-300 active:scale-[0.97] cursor-pointer disabled:cursor-wait',
            sendState === 'sent'
              ? 'bg-[#1C8D5B] text-white'
              : sendState === 'sending'
                ? 'bg-[#2236F0] text-[#F3F1EC] btn-send-shimmer'
                : 'bg-[#0F0F10] text-[#F3F1EC] hover:bg-[#2236F0] dark:bg-[#F3F1EC] dark:text-[#0F0F10] dark:hover:bg-[#C9CEFF]'
          )}
        >
          {sendState === 'sending' ? (
            <>
              <Loader size={18} className="animate-spin" />
              <span>Sending...</span>
            </>
          ) : sendState === 'sent' ? (
            <span className="inline-flex items-center gap-2 animate-send-check">
              <Check size={18} strokeWidth={2.5} />
              <span>Message sent!</span>
            </span>
          ) : (
            <>
              <Send
                size={16}
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
              <span>Send message</span>
            </>
          )}
        </button>
      </form>
    </GlassCard>
  )
}
