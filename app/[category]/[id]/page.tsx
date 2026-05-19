import Image from 'next/image'
import Link from 'next/link'
import { use } from 'react'
import { GlassCard } from '@/components/glass-card'
import { SupportingDocuments } from '@/components/supporting-documents'
import { NestedAccordionSection } from '@/components/nested-accordion-section'
import { AnimatedDetailWrapper, AnimatedSection } from '@/components/animated-detail-wrapper'
import { getItemById, getCategoryItems, type IPortfolioData } from '@/data/portfolio'
import { Calendar, MapPin, ExternalLink, ChevronLeft, CheckCircle2 } from 'lucide-react'
import type { Metadata } from 'next'

const categoryTitles: { [key: string]: string } = {
  education: 'Education',
  experience: 'Experience',
  organization: 'Organizations',
  certification: 'Certifications',
  volunteering: 'Volunteering',
  achievement: 'Achievements',
}

export async function generateStaticParams() {
  const categories = ['education', 'experience', 'organization', 'certification', 'volunteering', 'achievement']
  const params = []

  for (const category of categories) {
    const categoryKey = category as keyof Omit<IPortfolioData, 'profile'>
    const items = getCategoryItems(categoryKey)
    for (const item of items) {
      params.push({ category, id: item.id })
    }
  }

  return params
}

export async function generateMetadata({ params }: { params: Promise<{ category: string; id: string }> }): Promise<Metadata> {
  const resolvedParams = await params

  const item = getItemById(resolvedParams.category, resolvedParams.id) as any

  const rawTitle = item?.title || item?.school || item?.company || item?.organization || item?.name || 'Item'
  const title = typeof rawTitle === 'object' ? (rawTitle.name || "Detail") : String(rawTitle)

  return {
    title: `${title} | Portfolio`,
    description: item?.description || 'Portfolio detail page',
  }
}

export default function DetailPage({ params }: { params: Promise<{ category: string; id: string }> }) {
  const resolvedParams = use(params)
  const item = getItemById(resolvedParams.category, resolvedParams.id)
  const categoryTitle = categoryTitles[resolvedParams.category] || resolvedParams.category

  if (!item) {
    return (
      <div className="relative min-h-[calc(100vh-80px)] overflow-hidden">
        <div className="flex min-h-[calc(100vh-80px)] flex-col items-center justify-center px-4">
          <h1 className="mb-4 text-4xl font-bold text-foreground">Item not found</h1>
          <Link
            href={`/${resolvedParams.category}`}
            className="flex items-center gap-2 rounded-xl bg-primary text-primary-foreground px-6 py-3 font-semibold transition-all hover:bg-primary/90"
          >
            Back to {categoryTitle}
          </Link>
        </div>
      </div>
    )
  }

  const rawTitle = (item as any)?.title || (item as any)?.school || (item as any)?.company || (item as any)?.organization || (item as any)?.name || 'Detail';
  const itemTitle = typeof rawTitle === 'object'
    ? (rawTitle.name || rawTitle.title || "Detail Item")
    : String(rawTitle);

  return (
    <div className="relative overflow-hidden min-h-[calc(100vh-80px)]">
      <section className="px-4 py-32 md:px-6">
        <AnimatedDetailWrapper className="mx-auto max-w-4xl">
          {/* Back Button */}
          <AnimatedSection delay={0}>
            <Link
              href={`/${resolvedParams.category}`}
              className="mb-8 inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-semibold"
            >
              <ChevronLeft size={20} />
              <span>Back to {categoryTitle}</span>
            </Link>
          </AnimatedSection>

          {/* Header */}
          <AnimatedSection delay={1} className="mb-12 space-y-4">
            <h1 className="text-4xl md:text-5xl font-black text-foreground text-balance tracking-tight">
              {itemTitle}
            </h1>

            {/* Meta Info */}
            <div className="flex flex-wrap gap-6 text-foreground/70 text-sm sm:text-base">
              {(item as any).startDate && (
                <div className="flex items-center gap-2">
                  <Calendar size={18} className="text-primary" />
                  <span>
                    {(item as any).startDate} - {(item as any).endDate || 'Present'}
                  </span>
                </div>
              )}
              {(item as any).school && (
                <div className="flex items-center gap-2">
                  <MapPin size={18} className="text-primary" />
                  <span>
                    {typeof (item as any).school === 'object' ? (item as any).school.name : String((item as any).school)}
                  </span>
                </div>
              )}

              {(item as any).company && (
                <div className="flex items-center gap-2">
                  <MapPin size={18} className="text-primary" />
                  <span>
                    {typeof (item as any).company === 'object' ? (item as any).company.name : String((item as any).company)}
                  </span>
                </div>
              )}
            </div>
            
            {(item as any).tags && (item as any).tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-4">
                {(item as any).tags.map((tag: string) => (
                  <span key={tag} className="px-3 py-1.5 rounded-xl bg-primary/10 border border-primary/20 text-primary text-xs font-semibold">
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </AnimatedSection>

          {/* Main Content */}
          <div className="grid gap-8 md:grid-cols-3">
            {/* Left - Description */}
            <AnimatedSection delay={2} className="md:col-span-2 space-y-8">
              {/* Description */}
              <GlassCard className="border-border/40 p-6 sm:p-8 space-y-3">
                <h2 className="text-xs font-bold uppercase tracking-widest text-primary">Overview</h2>
                <div className="border-l-2 border-primary bg-primary/5 dark:bg-primary/2 p-5 rounded-r-2xl text-foreground/80 leading-relaxed text-sm sm:text-base">
                  {(item as any).description}
                </div>
              </GlassCard>

              {/* Responsibilities / Details */}
              {(item as any).details && (item as any).details.length > 0 && (
                <GlassCard className="border-border/40 p-6 sm:p-8 space-y-4">
                  <h2 className="text-xs font-bold uppercase tracking-widest text-primary">Details</h2>
                  <ul className="space-y-3">
                    {(item as any).details.map((point: any, i: number) => (
                      <li key={i} className="flex gap-3.5 text-foreground/80 leading-relaxed text-sm sm:text-base border border-border/40 bg-background/20 p-4 rounded-xl hover:border-primary/20 transition-all">
                        <CheckCircle2 size={16} className="text-primary mt-0.5 flex-shrink-0" />
                        <span>
                          {typeof point === 'object'
                            ? (point.title || point.organization || point.description)
                            : String(point)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              )}

              {/* Responsibilities for Organization / Experience */}
              {(item as any).responsibilities && (item as any).responsibilities.length > 0 && (
                <GlassCard className="border-border/40 p-6 sm:p-8 space-y-4">
                  <h2 className="text-xs font-bold uppercase tracking-widest text-primary">Responsibilities</h2>
                  <ul className="space-y-3">
                    {(item as any).responsibilities.map((point: any, i: number) => (
                      <li key={i} className="flex gap-3.5 text-foreground/80 leading-relaxed text-sm sm:text-base border border-border/40 bg-background/20 p-4 rounded-xl hover:border-primary/20 transition-all">
                        <CheckCircle2 size={16} className="text-primary mt-0.5 flex-shrink-0" />
                        <span>
                          {typeof point === 'object'
                            ? (point.title || point.organization || point.description)
                            : String(point)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              )}

              {/* Volunteering List */}
              {(item as any).volunteering && (item as any).volunteering.length > 0 && (
                <NestedAccordionSection
                  title="Volunteering Details"
                  items={(item as any).volunteering.map((v: any) => ({
                    id: v.id,
                    title: v.organization,
                    subtitle: v.role,
                    description: v.description,
                    details: v.impact,
                    tags: v.tags,
                  }))}
                  variant="volunteering"
                />
              )}

              {/* Achievements List */}
              {(item as any).achievements && (item as any).achievements.length > 0 && (
                resolvedParams.category === "education" ? (
                  <NestedAccordionSection
                    title="Academic & Competition Achievements"
                    items={(item as any).achievements.map((a: any) => ({
                      id: a.id,
                      title: a.title,
                      subtitle: `${a.category} • ${a.date}`,
                      description: a.description,
                      details: a.details,
                      tags: a.tags,
                    }))}
                    variant="achievements"
                  />
                ) : (
                  <GlassCard className="border-border/40 p-6 sm:p-8 space-y-4">
                    <h2 className="text-xs font-bold uppercase tracking-widest text-primary">Achievements</h2>
                    <ul className="space-y-3">
                      {(item as any).achievements.map((point: any, i: number) => (
                        <li key={i} className="flex gap-3.5 text-foreground/80 leading-relaxed text-sm sm:text-base border border-border/40 bg-background/20 p-4 rounded-xl hover:border-primary/20 transition-all">
                          <CheckCircle2 size={16} className="text-primary mt-0.5 flex-shrink-0" />
                          <span>
                            {typeof point === 'object'
                              ? (point.title || point.organization || point.description)
                              : String(point)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </GlassCard>
                )
              )}

              {/* Images */}
              {(item as any).images && (item as any).images.length > 0 && (
                <GlassCard className="border-border/60 p-6">
                  <h2 className="mb-4 text-xs font-bold uppercase tracking-wider text-foreground/50">Gallery</h2>
                  <div className="grid gap-4 md:grid-cols-2">
                    {(item as any).images.map((image: string, i: number) => (
                      <div key={i} className="relative aspect-video overflow-hidden rounded-xl border border-border/40">
                        <Image
                          src={image}
                          alt={`${itemTitle} - Image ${i + 1}`}
                          fill
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                </GlassCard>
              )}

              {/* Supporting Documents */}
              {(item as any).supportingDocuments && (item as any).supportingDocuments.length > 0 && (
                <SupportingDocuments documents={(item as any).supportingDocuments} />
              )}
            </AnimatedSection>

            {/* Right - Sidebar */}
            <AnimatedSection delay={3} className="space-y-6">
              {/* Additional Info */}
              <GlassCard className="border-border/60 p-6">
                <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-foreground/50">Information</h3>
                <div className="space-y-4">
                  {[
                    { label: 'Degree', value: (item as any).degree },
                    { label: 'Field', value: (item as any).field },
                    { label: 'Position', value: (item as any).position },
                    { label: 'Role', value: (item as any).role },
                    { label: 'Issuer', value: (item as any).issuer },
                    { label: 'Cause', value: (item as any).cause },
                    { label: 'Category', value: (item as any).category },
                  ].map((info) => (
                    info.value && (
                      <div key={info.label} className="border-b border-border/40 pb-2 last:border-0 last:pb-0">
                        <p className="text-xs text-foreground/50">{info.label}</p>
                        <div className="text-foreground font-bold text-sm sm:text-base mt-0.5">
                          {typeof info.value === 'object'
                            ? (info.value.name || info.value.title || "Detail Available")
                            : String(info.value)}
                        </div>
                      </div>
                    )
                  ))}
                </div>
              </GlassCard>

              {/* External Link */}
              {(item as any).credentialUrl && (
                <a
                  href={(item as any).credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full rounded-xl bg-primary/5 hover:bg-primary/10 border border-primary/25 hover:border-primary text-primary px-6 py-3.5 font-bold transition-all group/btn"
                >
                  <span>View Credential</span>
                  <ExternalLink size={18} className="transition-transform duration-300 group-hover/btn:scale-110" />
                </a>
              )}
              {(item as any).externalLink && (
                <a
                  href={(item as any).externalLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full rounded-xl bg-primary/5 hover:bg-primary/10 border border-primary/25 hover:border-primary text-primary px-6 py-3.5 font-bold transition-all group/btn"
                >
                  <span>Learn More</span>
                  <ExternalLink size={18} className="transition-transform duration-300 group-hover/btn:scale-110" />
                </a>
              )}
            </AnimatedSection>
          </div>
        </AnimatedDetailWrapper>
      </section>
    </div>
  )
}
