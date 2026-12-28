import { PersonalInfoCard } from '@/components/personal-info-card'
import { ContactForm } from '@/components/contact-form'
import { CvDownloadButton } from '@/components/cv-download-button'
import { ViewLinksButton } from '@/components/view-links-button'
import { contactInfo } from '@/data/contact'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact | Farell Elghifari Putratama',
  description: 'Get in touch with Farell Elghifari Putratama. Share opportunities, collaborations, or say hello!',
}

export default function ContactPage() {
  return (
    <div className="f-ink min-h-[calc(100vh-80px)] px-4 sm:px-8 lg:px-14 pt-22 sm:pt-32 pb-16 sm:pb-24">
      <div className="mx-auto max-w-6xl space-y-6 sm:space-y-12">
        <div className="f-navy rounded-[22px] sm:rounded-[28px] p-5 sm:p-10 flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6">
          <div className="space-y-2 sm:space-y-3">
            <span className="inline-flex items-center gap-2 font-mono text-[10.5px] sm:text-[11.5px] tracking-[0.04em] text-[#C9CEFF]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C9CEFF]" />
              DIRECT · {contactInfo.timezone}
            </span>
            <h1 className="font-[family-name:var(--font-display)] text-[clamp(24px,5vw,60px)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#F3F1EC]">
              Get in touch with Farell Elghifari Putratama.
            </h1>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            <CvDownloadButton variant="compact" />
            <ViewLinksButton variant="compact" />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-start">
          <div className="space-y-6 order-2 lg:order-1">
            <PersonalInfoCard contactInfo={contactInfo} />
            <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
              <CvDownloadButton className="w-full justify-center px-3 sm:px-6" />
              <ViewLinksButton className="w-full justify-center px-3 sm:px-6" />
            </div>
          </div>

          <div className="space-y-6 order-1 lg:order-2">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  )
}
