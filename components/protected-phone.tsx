'use client'

import React, { useState } from 'react'
import { Check, Copy, Eye, EyeOff, Phone, UserPlus } from 'lucide-react'
import {
  downloadVCard,
  getMaskedPhone,
  resolvePhoneDigits,
  resolvePhoneFormatted,
} from '@/lib/contact-privacy'
import { cn } from '@/lib/utils'

interface ProtectedPhoneProps {
  variant?: 'inline' | 'modal' | 'pill'
  className?: string
}

export function ProtectedPhone({
  variant = 'inline',
  className,
}: ProtectedPhoneProps) {
  const [revealed, setRevealed] = useState(false)
  const [copied, setCopied] = useState(false)
  const [fullNumber, setFullNumber] = useState<string | null>(null)
  const [telHref, setTelHref] = useState<string | null>(null)

  const handleToggleReveal = () => {
    if (!revealed) {
      setFullNumber(resolvePhoneFormatted())
      setTelHref(`tel:+${resolvePhoneDigits()}`)
      setRevealed(true)
    } else {
      setRevealed(false)
    }
  }

  const handleCopy = async () => {
    const val = resolvePhoneFormatted()
    try {
      await navigator.clipboard.writeText(val)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      setRevealed(true)
      setFullNumber(val)
      setTelHref(`tel:+${resolvePhoneDigits()}`)
    }
  }

  const display = revealed && fullNumber ? fullNumber : getMaskedPhone()

  if (variant === 'pill') {
    return (
      <div className={cn('inline-flex items-center gap-1', className)}>
        <button
          type="button"
          onClick={revealed ? handleCopy : handleToggleReveal}
          className="inline-flex min-h-[38px] sm:min-h-[44px] items-center gap-1.5 rounded-full bg-[#F3F1EC] text-[#0F0F10] hover:bg-[#E7E3DA] dark:bg-[#0F0F10] dark:text-[#F3F1EC] dark:hover:bg-[#242429] px-3.5 sm:px-5 text-[12px] sm:text-[13.5px] font-medium transition-colors cursor-pointer"
          aria-label={revealed ? 'Copy phone number' : 'Reveal phone number'}
        >
          {copied ? (
            <Check size={13} className="text-[#2236F0] dark:text-[#C9CEFF]" />
          ) : (
            <Phone size={13} />
          )}
          <span className="tabular-nums">{copied ? 'Copied' : display}</span>
          {!revealed && !copied && (
            <span className="ml-0.5 font-mono text-[10px] uppercase tracking-[0.04em] text-[#2236F0] dark:text-[#C9CEFF]">
              Show
            </span>
          )}
        </button>
        {revealed && (
          <button
            type="button"
            onClick={handleToggleReveal}
            aria-label="Hide phone number"
            className="inline-flex h-[38px] w-[38px] sm:h-[44px] sm:w-[44px] items-center justify-center rounded-full bg-[#F3F1EC] text-[#5E5B55] hover:text-foreground dark:bg-[#0F0F10] dark:text-[#A9A7A1] dark:hover:text-foreground transition-colors cursor-pointer"
          >
            <EyeOff size={13} />
          </button>
        )}
      </div>
    )
  }

  return (
    <div
      className={cn(
        'flex flex-wrap items-center gap-2',
        variant === 'modal' &&
          'rounded-[10px] px-2 py-1.5 -mx-2 hover:bg-white/70 dark:hover:bg-[#151518] transition-colors justify-between',
        className
      )}
    >
      <div className="flex items-center gap-2.5 min-w-0">
        <Phone
          size={variant === 'modal' ? 14 : 15}
          className="shrink-0 text-[#2236F0] dark:text-[#C9CEFF]"
        />
        {revealed && telHref ? (
          <a
            href={telHref}
            className="tabular-nums text-foreground hover:text-[#2236F0] dark:hover:text-[#C9CEFF] transition-colors"
          >
            {display}
          </a>
        ) : (
          <span className="tabular-nums select-none">{display}</span>
        )}
      </div>

      <div className="flex items-center gap-1 shrink-0">
        <button
          type="button"
          onClick={handleToggleReveal}
          className="inline-flex items-center gap-1 rounded-full bg-black/[0.05] hover:bg-[#E8EBFF] hover:text-[#2236F0] dark:bg-white/[0.07] dark:hover:bg-[#242429] dark:hover:text-[#C9CEFF] px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.04em] text-[#5E5B55] dark:text-[#A9A7A1] transition-colors cursor-pointer"
          aria-label={revealed ? 'Hide phone number' : 'Reveal phone number'}
        >
          {revealed ? <EyeOff size={10} /> : <Eye size={10} />}
          <span>{revealed ? 'Hide' : 'Show'}</span>
        </button>

        {revealed && (
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 rounded-full bg-black/[0.05] hover:bg-[#E8EBFF] hover:text-[#2236F0] dark:bg-white/[0.07] dark:hover:bg-[#242429] dark:hover:text-[#C9CEFF] px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.04em] text-[#5E5B55] dark:text-[#A9A7A1] transition-colors cursor-pointer"
            aria-label="Copy phone number"
          >
            {copied ? <Check size={10} /> : <Copy size={10} />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
        )}
      </div>
    </div>
  )
}

interface SaveVCardButtonProps {
  email?: string
  location?: string
  variant?: 'footer' | 'compact' | 'full'
  className?: string
}

export function SaveVCardButton({
  email = 'farellelghifari@gmail.com',
  location = 'Jakarta, Indonesia',
  variant = 'footer',
  className,
}: SaveVCardButtonProps) {
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    downloadVCard({
      email,
      location,
      website: 'https://www.linkedin.com/in/farell-elghifari/',
    })
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <button
      type="button"
      onClick={handleSave}
      className={cn(
        'inline-flex items-center justify-center gap-1.5 rounded-full transition-colors cursor-pointer',
        variant === 'full' &&
          'w-full min-h-[42px] bg-[#F3F1EC] hover:bg-[#E8EBFF] hover:text-[#2236F0] dark:bg-[#0F0F10] dark:hover:bg-[#242429] dark:hover:text-[#C9CEFF] px-4 text-[13px] font-medium text-foreground',
        variant === 'footer' &&
          'bg-[#E7E3DA] text-[#0F0F10] hover:bg-[#DDD8CC] dark:bg-[#18181B] dark:text-[#F3F1EC] dark:hover:bg-[#242429] px-4 py-2 text-[13px] font-medium',
        variant === 'compact' &&
          'min-h-[38px] bg-white dark:bg-[#151518] text-foreground hover:bg-[#E8EBFF] dark:hover:bg-[#25252C] px-3 text-[12px] font-medium',
        className
      )}
    >
      {saved ? <Check size={13} className="text-[#2236F0] dark:text-[#C9CEFF]" /> : <UserPlus size={13} />}
      <span>{saved ? 'Saved .vcf' : 'Save Contact'}</span>
    </button>
  )
}
