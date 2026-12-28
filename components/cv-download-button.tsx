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
        'inline-flex items-center gap-3 rounded-[20px] bg-[#0F0F10] text-[#F3F1EC] hover:bg-[#2236F0] dark:bg-[#F3F1EC] dark:text-[#0F0F10] dark:hover:bg-[#E7E3DA] px-6 py-4 transition-colors',
        className
      )}
    >
      <Download size={19} />
      <div className="text-left">
        <p className="text-sm font-semibold">Download CV</p>
        <p className="font-mono text-[11px] opacity-70">PDF FORMAT</p>
      </div>
    </a>
  )
}
