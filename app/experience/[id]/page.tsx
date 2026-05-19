'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { portfolioData } from '@/data/portfolio'
import { ChevronLeft } from 'lucide-react'
import { SupportingDocuments } from '@/components/supporting-documents'
import { GlassCard } from '@/components/glass-card'

export default function ExperienceDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const [experience, setExperience] = useState<any>(null)
  const [imageIndex, setImageIndex] = useState(0)

  React.useEffect(() => {
    params.then(({ id }) => {
      const foundExperience = portfolioData.experience.find(exp => exp.id === id)
      setExperience(foundExperience || null)
    })
  }, [params])

  if (!experience) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <GlassCard className="p-8">
          <p className="text-lg text-foreground/70">Experience not found</p>
          <Link href="/experience" className="text-primary hover:text-primary/80 mt-4 inline-block font-semibold">
            ← Back to Experience
          </Link>
        </GlassCard>
      </div>
    )
  }

  const currentImage = experience.images?.[imageIndex] || null

  return (
    <main className="min-h-screen pt-24 md:pt-32 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-8">
        {/* Back Button */}
        <Link
          href="/experience"
          className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-semibold"
        >
          <ChevronLeft size={20} />
          <span>Back to Experience</span>
        </Link>

        {/* Experience Header */}
        <div className="space-y-4">
          <div className="flex flex-col gap-2">
            <h1 className="text-4xl md:text-5xl font-black text-foreground text-balance tracking-tight">
              {experience.position}
            </h1>
            <p className="text-xl text-primary font-bold">{experience.company}</p>
            <p className="text-sm text-foreground/60">{experience.startDate} - {experience.endDate}</p>
          </div>
          <div className='flex flex-wrap gap-2'>
            {experience.tags.map((tag: string) => (
              <span
                key={tag}
                className="px-3.5 py-1.5 rounded-xl bg-primary/10 border border-primary/20 text-primary text-xs font-semibold"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Image Carousel */}
            {currentImage && (
              <GlassCard className="overflow-hidden p-0 border-border/60">
                <div className="space-y-4">
                  <div className="relative w-full aspect-video rounded-t-2xl overflow-hidden bg-muted/30">
                    <Image
                      src={currentImage}
                      alt={`${experience.position} - Image ${imageIndex + 1}`}
                      fill
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Image Navigation */}
                  {experience.images && experience.images.length > 1 && (
                    <div className="p-4 flex items-center justify-center gap-2">
                      {experience.images.map((_: string | object, index: number) => (
                        <button
                          key={index}
                          onClick={() => setImageIndex(index)}
                          className={`h-2 rounded-full transition-all duration-200 ${
                            index === imageIndex
                              ? 'bg-primary w-8'
                              : 'bg-primary/30 w-2 hover:bg-primary/50'
                          }`}
                          aria-label={`Go to image ${index + 1}`}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </GlassCard>
            )}

            {/* Description */}
            <GlassCard className="border-border/60 p-6 sm:p-8">
              <div className="space-y-4">
                <h2 className="text-xl font-bold text-foreground uppercase tracking-wider text-foreground/50">Experience Overview</h2>
                <p className="text-foreground/80 leading-relaxed whitespace-pre-wrap text-sm sm:text-base">
                  {experience.description}
                </p>
              </div>
            </GlassCard>

            {/* Key Achievements */}
            {experience.achievements && experience.achievements.length > 0 && (
              <GlassCard className="border-border/60 p-6 sm:p-8">
                <div className="space-y-4">
                  <h2 className="text-xl font-bold text-foreground uppercase tracking-wider text-foreground/50">Key Achievements</h2>
                  <ul className="grid grid-cols-1 gap-3">
                    {experience.achievements.map((achievement: any, index: number) => (
                      <li key={index} className="flex gap-3 text-foreground/85 text-sm sm:text-base bg-background/20 border border-border/30 rounded-xl p-3.5 hover:border-primary/20 hover:bg-background/45 transition-all duration-200">
                        <span className="text-primary font-bold flex-shrink-0">✓</span>
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </GlassCard>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Info */}
            <GlassCard className="border-border/60 p-6">
              <div className="space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-foreground/50">Role Details</h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-xs text-foreground/50">Company</p>
                    <p className="text-foreground font-bold text-sm sm:text-base">{experience.company}</p>
                  </div>
                  <div>
                    <p className="text-xs text-foreground/50">Position</p>
                    <p className="text-foreground font-bold text-sm sm:text-base">{experience.position}</p>
                  </div>
                  <div>
                    <p className="text-xs text-foreground/50">Duration</p>
                    <p className="text-foreground font-bold text-sm sm:text-base">{experience.startDate} - {experience.endDate}</p>
                  </div>
                </div>
              </div>
            </GlassCard>

            {/* Supporting Documents */}
            {experience.supportingDocuments && experience.supportingDocuments.length > 0 && (
              <SupportingDocuments documents={experience.supportingDocuments} title="Role Documents" />
            )}
          </div>
        </div>
        </div>
      </div>
    </main>
  )
}
