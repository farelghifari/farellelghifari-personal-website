import { ExternalLink } from 'lucide-react'
import Link from 'next/link'
import { cn } from '@/lib/utils'

interface ViewLinksButtonProps {
  variant?: 'default' | 'compact'
  className?: string
}

export function ViewLinksButton({ variant = 'default', className }: ViewLinksButtonProps) {
  if (variant === 'compact') {
    return (
      <Link
        href="/links"
        className={cn(
          'inline-flex items-center gap-1.5 rounded-full bg-[#E7E3DA] text-[#0F0F10] hover:bg-[#DDD8CC] dark:bg-[#18181B] dark:text-[#F3F1EC] dark:hover:bg-[#242429] px-4 py-2 text-[13px] font-medium transition-colors',
          className
        )}
      >
        <ExternalLink size={14} />
        View Links
      </Link>
    )
  }

  return (
    <Link
      href="/links"
      className={cn(
        'inline-flex min-w-0 items-center gap-2.5 sm:gap-3 rounded-[20px] bg-white text-[#0F0F10] hover:bg-[#E7E3DA] dark:bg-[#18181B] dark:text-[#F3F1EC] dark:hover:bg-[#242429] px-4 sm:px-6 py-3.5 sm:py-4 transition-colors',
        className
      )}
    >
      <ExternalLink size={18} className="shrink-0" />
      <div className="min-w-0 text-left">
        <p className="text-[13px] sm:text-sm font-semibold whitespace-nowrap">View Links</p>
        <p className="font-mono text-[9.5px] sm:text-[11px] opacity-60 whitespace-nowrap">ALL PROFILES</p>
      </div>
    </Link>
  )
}
