'use client'

import React from 'react'
import Link from 'next/link'
import { cn } from '@/lib/utils'

interface GlassButtonProps {
  href: string
  label: string
  icon?: React.ReactNode
  external?: boolean
  className?: string
}

export function GlassButton({ href, label, icon, external, className }: GlassButtonProps) {
  const baseStyles = cn(
    'flex items-center justify-center gap-2.5 rounded-full bg-[#F3F1EC] text-[#0F0F10] dark:bg-[#0F0F10] dark:text-[#F3F1EC] px-5 py-2.5',
    'font-medium transition-colors duration-150',
    'hover:bg-[#2236F0] hover:text-[#F3F1EC] dark:hover:bg-[#C9CEFF] dark:hover:text-[#0F0F10]',
    className
  )

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={baseStyles}
      >
        {icon && <span className="shrink-0">{icon}</span>}
        <span>{label}</span>
      </a>
    )
  }

  return (
    <Link href={href} className={baseStyles}>
      {icon && <span className="shrink-0">{icon}</span>}
      <span>{label}</span>
    </Link>
  )
}
