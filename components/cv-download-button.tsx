import { Download } from 'lucide-react'
import { cn } from '@/lib/utils'

interface CvDownloadButtonProps {
  variant?: 'default' | 'compact'
  className?: string
}

export function CvDownloadButton({ variant = 'default', className }: CvDownloadButtonProps) {
  if (variant === 'compact') {
    return (
      <a
        href="/documents/cv.pdf"
        download
        className={cn(
          'inline-flex items-center gap-1.5 rounded-full bg-[#0F0F10] text-[#F3F1EC] hover:bg-[#2236F0] dark:bg-[#F3F1EC] dark:text-[#0F0F10] dark:hover:bg-[#E7E3DA] px-4 py-2 text-[13px] font-semibold transition-colors',
          className
        )}
      >
        <Download size={14} />
        Download CV
      </a>
    )
  }

  return (
    <a
      href="/documents/cv.pdf"
      download
      className={cn(
        'inline-flex min-w-0 items-center gap-2.5 sm:gap-3 rounded-[20px] bg-[#0F0F10] text-[#F3F1EC] hover:bg-[#2236F0] dark:bg-[#F3F1EC] dark:text-[#0F0F10] dark:hover:bg-[#E7E3DA] px-4 sm:px-6 py-3.5 sm:py-4 transition-colors',
        className
      )}
    >
      <Download size={18} className="shrink-0" />
      <div className="min-w-0 text-left">
        <p className="text-[13px] sm:text-sm font-semibold whitespace-nowrap">Download CV</p>
        <p className="font-mono text-[9.5px] sm:text-[11px] opacity-70 whitespace-nowrap">PDF FORMAT</p>
      </div>
    </a>
  )
}
