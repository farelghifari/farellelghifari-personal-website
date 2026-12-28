'use client'

import React from 'react'
import { cn } from '@/lib/utils'

interface GlassCardProps {
  children: React.ReactNode
  className?: string
  hover?: boolean
}

export function GlassCard({ children, className, hover = true }: GlassCardProps) {
  return (
    <div
      className={cn(
        'relative rounded-[26px] bg-white dark:bg-[#18181B] p-6 sm:p-7',
        'transition-all duration-200',
        hover && 'hover:bg-[#FAF9F6] dark:hover:bg-[#1E1E22] hover:-translate-y-0.5',
        className
      )}
    >
      {children}
    </div>
  )
}
