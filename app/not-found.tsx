import Link from 'next/link'
import { OpenContactButton } from '@/components/contact-modal'

export default function NotFound() {
  return (
    <div className="f-ink flex min-h-screen flex-col items-center justify-center px-5">
      <div className="w-full max-w-lg rounded-[30px] bg-white dark:bg-[#18181B] p-10 sm:p-14 text-center space-y-7">
        <div className="space-y-3">
          <div className="font-[family-name:var(--font-display)] text-[clamp(64px,12vw,104px)] font-semibold leading-none tracking-[-0.04em] text-[#2236F0] dark:text-[#C9CEFF]">
            404
          </div>
          <h1 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-foreground">
            Page not found
          </h1>
          <p className="text-[15px] text-[#5E5B55] dark:text-[#A9A7A1] max-w-sm mx-auto">
            The page you&apos;re looking for doesn&apos;t exist or may have been moved.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 justify-center">
          <Link
            href="/"
            className="inline-flex min-h-[48px] items-center rounded-full bg-[#0F0F10] text-[#F3F1EC] hover:bg-[#2236F0] dark:bg-[#F3F1EC] dark:text-[#0F0F10] dark:hover:bg-[#E7E3DA] px-7 text-[14px] font-semibold transition-colors"
          >
            Go home
          </Link>
          <OpenContactButton
            className="inline-flex min-h-[48px] items-center rounded-full bg-[#E7E3DA] text-[#0F0F10] hover:bg-[#DDD8CC] dark:bg-[#1E1E22] dark:text-[#F3F1EC] dark:hover:bg-[#2A2A30] px-7 text-[14px] font-medium transition-colors"
          >
            Contact me
          </OpenContactButton>
        </div>
      </div>
    </div>
  )
}
