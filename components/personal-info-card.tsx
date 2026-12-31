'use client'

import React from 'react'
import Image from 'next/image'
import { GlassCard } from './glass-card'
import { GlassButton } from './glass-button'
import { ProtectedPhone, SaveVCardButton } from './protected-phone'
import type { IContactInfo } from '@/data/contact'
import * as Icons from 'lucide-react'

interface PersonalInfoCardProps {
  contactInfo: IContactInfo
}

export function PersonalInfoCard({ contactInfo }: PersonalInfoCardProps) {
  const getIcon = (iconName: string) => {
    const iconMap: { [key: string]: React.ReactNode } = {
      Linkedin: <Icons.Linkedin size={16} />,
      Github: <Icons.Github size={16} />,
      Instagram: <Icons.Instagram size={16} />,
      Mail: <Icons.Mail size={16} />,
      Dribbble: <Icons.Dribbble size={16} />,
      ExternalLink: <Icons.ExternalLink size={16} />,
    }
    return iconMap[iconName] || <Icons.Link size={16} />
  }

  return (
    <GlassCard hover={false} className="space-y-6">
      <div className="portrait-glass relative mx-auto aspect-[3/4] w-full max-w-[280px] overflow-hidden rounded-[20px]">
        <Image
          src={contactInfo.profileImage}
          alt={contactInfo.bio}
          fill
          className="z-[1] object-cover object-top drop-shadow-[0_18px_28px_rgba(10,16,32,0.34)]"
          sizes="(max-width: 1024px) 95vw, 520px"
        />
      </div>

      <p className="text-[15px] leading-[1.6] text-[#5E5B55] dark:text-[#A9A7A1]">
        {contactInfo.bio}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-[#E5E1D8] dark:border-[#242429] pt-5">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.04em] text-[#5E5B55] dark:text-[#A9A7A1]">Email</p>
          <a
            href={`mailto:${contactInfo.email}`}
            className="text-[14.5px] font-medium text-foreground hover:text-[#2236F0] dark:hover:text-[#C9CEFF] transition-colors"
          >
            {contactInfo.email}
          </a>
        </div>

        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.04em] text-[#5E5B55] dark:text-[#A9A7A1] mb-0.5">Phone</p>
          <ProtectedPhone variant="inline" className="text-[14px] font-medium text-foreground" />
        </div>

        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.04em] text-[#5E5B55] dark:text-[#A9A7A1]">Location</p>
          <p className="text-[14.5px] font-medium text-foreground">{contactInfo.location}</p>
        </div>

        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.04em] text-[#5E5B55] dark:text-[#A9A7A1]">Timezone</p>
          <p className="text-[14.5px] font-medium text-foreground">{contactInfo.timezone}</p>
        </div>
      </div>

      <div className="space-y-3 border-t border-[#E5E1D8] dark:border-[#242429] pt-5">
        <p className="font-mono text-[11px] uppercase tracking-[0.04em] text-[#5E5B55] dark:text-[#A9A7A1]">Connect</p>
        <a
          href="/api/contact/whatsapp"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#1C8D5B] text-white hover:bg-[#16734A] px-5 text-[13.5px] font-semibold transition-colors"
        >
          <Icons.MessageCircle size={16} />
          <span>Chat on WhatsApp</span>
        </a>
        <SaveVCardButton
          email={contactInfo.email}
          location={contactInfo.location}
          variant="full"
        />
        <div className="grid grid-cols-2 gap-2.5">
          {contactInfo.socialLinks.map((link) => (
            <GlassButton
              key={link.platform}
              href={link.url}
              label={link.platform}
              icon={getIcon(link.icon)}
              external={true}
              className="text-[13.5px]"
            />
          ))}
        </div>
      </div>
    </GlassCard>
  )
}
