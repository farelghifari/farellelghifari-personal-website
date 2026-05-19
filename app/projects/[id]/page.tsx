'use client'

import Link from 'next/link'
import { useParams, useRouter } from 'next/navigation'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { GlassCard } from '@/components/glass-card'
import { SupportingDocuments } from '@/components/supporting-documents'
import { ArrowLeft, ExternalLink, ChevronLeft, ChevronRight, Briefcase, FileText, Activity, Tags, CheckCircle2 } from 'lucide-react'
import { useState } from 'react'

const containerVariants = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05
    }
  }
}

const fadeInUp = {
  initial: { opacity: 0, y: 15 },
  animate: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } 
  }
}

interface Project {
  id: string
  title: string
  role: string
  status: string
  summary: string
  description?: string
  tags: string[]
  images?: string[]
  externalUrl?: string
  supportingDocuments?: Array<{
    id: string
    title: string
    type: 'pdf' | 'youtube' | 'link' | 'external' 
    url: string
  }>
}

const allProjects: Project[] = [
  {
    id: 'business-1',
    title: 'Do Not Disturb Coffee & Co',
    role: 'Founder, CEO & Owner',
    status: 'Ongoing',
    summary:
      'Founded and operating a specialty coffee business, overseeing brand development, supply chain management, financial planning, and team leadership.',
    description: `Do Not Disturb Coffee & Co is a specialty coffee business founded with a passion for delivering high-quality coffee experiences. As the founder and CEO, I oversee all aspects of the business including:

• Brand Development & Strategy - Creating a distinctive brand identity in the specialty coffee market
• Supply Chain Management - Sourcing premium coffee beans and managing supplier relationships
• Financial Planning & Operations - Managing budgets, financial forecasting, and operational efficiency
• Team Leadership - Building and leading a talented team of baristas and staff
• Customer Experience - Ensuring exceptional service and customer satisfaction
• Product Development - Developing unique blends and beverages

The business focuses on sustainable sourcing, ethical trading practices, and community engagement through coffee culture.`,
    tags: ['Entrepreneurship', 'Business Operations', 'Leadership', 'Brand Development', 'F&B'],
    images: [
      // '/images/projects/business-1/cafe-interior.jpg',
      // '/images/projects/business-1/coffee-preparation.jpg',
      // '/images/projects/business-1/storefront.jpg'
    ],
    supportingDocuments: [
      // {
      //   id: 'doc-biz-1-1',
      //   title: 'Business Plan',
      //   type: 'pdf',
      //   url: '/documents/projects/business-plan.pdf'
      // },
      // {
      //   id: 'doc-biz-1-2',
      //   title: 'Cafe Tour Video',
      //   type: 'youtube',
      //   url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
      // }
    ]
  },
  {
    id: 'engineering-1',
    title: 'Undergraduate Thesis - Naval Architecture',
    role: 'Researcher, Diponegoro University (UNDIP)',
    status: 'Published',
    summary:
      'In-depth engineering analysis on marine vessel systems, focusing on systematic evaluation of structural and operational parameters. Published in an accredited academic journal.',
    description: `This undergraduate thesis represents a comprehensive engineering analysis of marine vessel systems. The research focused on:

• Structural Analysis - Evaluating the structural integrity and design parameters of marine vessels
• Operational Parameters - Analyzing vessel performance under various operational conditions
• Systematic Evaluation - Using rigorous engineering methodologies to assess vessel systems
• Data Collection & Analysis - Gathering and analyzing technical data from maritime operations
• Academic Publication - Publishing findings in an accredited academic journal

The thesis was published in an accredited academic journal, contributing to the field of naval architecture and marine engineering. The research bridged theoretical study with practical application in marine vessel design and operations.`,
    tags: ['Naval Architecture', 'Marine Engineering', 'Research', 'Academic Publication'],
    images: [
      // '/images/projects/engineering-1/vessel-design.jpg',
      // '/images/projects/engineering-1/analysis-diagram.jpg',
      // '/images/projects/engineering-1/research-lab.jpg'
    ],
    supportingDocuments: [
      {
        id: 'doc-eng-1-1',
        title: 'Published Paper',
        type: 'link',
        url: 'https://doi.org/10.12962/j25481479.v10i1.4732'
      },
      // {
      //   id: 'doc-eng-1-2',
      //   title: 'Research DOI',
      //   type: 'external',
      //   url: 'https://doi.org/10.12962/j25481479.v10i1.4732'
      // },
    ],
    externalUrl: 'https://doi.org/10.12962/j25481479.v10i1.4732',
  },
  {
    id: 'engineering-2',
    title: 'Research of Marine & Technology - Diponegoro University',
    role: 'Senior Electrical Engineer & Safety Consultant',
    status: 'Completed',
    summary:
      'RMT Solar Boat Team is a solar boat team from Indonesia based at Diponegoro University, developing innovative solar-powered vessel prototypes for international competitions. The team designed and built the Diponegoro 1.0 solar boat project, representing Indonesia at the Monaco Energy Boat Challenge 2023. The project focused on sustainable maritime technology by integrating solar energy systems, efficient propulsion, and engineering innovation. The team was awarded the Innovation Prize: Upcycling for the Ocean for developing boat components using recycled materials derived from used COVID-19 face masks, demonstrating a commitment to circular economy principles and environmentally responsible marine engineering.',
    description: `This collaborative research project at Diponegoro University focused on advancing marine engineering knowledge through rigorous academic investigation. Key aspects include:

• Team Collaboration - Working with research team members and academic advisors
• Technical Analysis - Conducting in-depth analysis of marine engineering systems
• Data-Driven Investigation - Using empirical data and quantitative methods
• System Evaluation - Assessing performance and efficiency of marine technology
• Documentation - Preparing technical papers and research reports
• Knowledge Transfer - Contributing to academic understanding of marine systems

The project successfully bridged the gap between theoretical study and applied engineering, providing practical insights for marine technology development.`,
    tags: ['Marine Technology', 'Academic Research', 'Engineering Analysis'],
    images: [
      // '/images/projects/engineering-2/team-lab-work.jpg',
      // '/images/projects/engineering-2/experiment-setup.jpg',
      // '/images/projects/engineering-2/data-presentation.jpg'
    ],
    supportingDocuments: [
      // {
      //   id: 'doc-eng-2-1',
      //   title: 'Research Report',
      //   type: 'pdf',
      //   url: '/documents/projects/marine-research-report.pdf'
      // }
    ]
  },
]

export default function ProjectDetailPage() {
  const params = useParams()
  const router = useRouter()
  const projectId = params.id as string
  const [imageIndex, setImageIndex] = useState(0)

  const project = allProjects.find((p) => p.id === projectId)
  const currentImage = project?.images?.[imageIndex]

  if (!project) {
    return (
      <div className="relative min-h-[calc(100vh-80px)] overflow-hidden">
        <div className="flex min-h-[calc(100vh-80px)] flex-col items-center justify-center px-4">
          <h1 className="mb-4 text-4xl font-bold text-foreground">Project not found</h1>
          <Link
            href="/projects"
            className="flex items-center gap-2 rounded-xl bg-primary text-primary-foreground px-6 py-3 font-semibold transition-all hover:bg-primary/90"
          >
            Back to Projects
          </Link>
        </div>
      </div>
    )
  }

  const renderDescription = (description: string) => {
    const lines = description.split('\n');
    const introParagraphs: string[] = [];
    const bulletPoints: string[] = [];
    const outroParagraphs: string[] = [];
    let isBulletSection = false;

    lines.forEach(line => {
      const trimmed = line.trim();
      if (trimmed.startsWith('•')) {
        isBulletSection = true;
        bulletPoints.push(trimmed.substring(1).trim());
      } else if (trimmed) {
        if (isBulletSection) {
          outroParagraphs.push(trimmed);
        } else {
          introParagraphs.push(trimmed);
        }
      }
    });

    return (
      <div className="space-y-6">
        {introParagraphs.length > 0 && (
          <div className="space-y-3">
            {introParagraphs.map((para, i) => (
              <p key={i} className="text-foreground/80 leading-relaxed text-sm sm:text-base">
                {para}
              </p>
            ))}
          </div>
        )}

        {bulletPoints.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-foreground/50 pt-2">Key Areas & Responsibilities</h3>
            <div className="grid gap-3">
              {bulletPoints.map((bullet, i) => {
                const parts = bullet.split(/ - | – /);
                const title = parts[0];
                const detail = parts.slice(1).join(' - ');
                return (
                  <div key={i} className="flex gap-4 p-4 rounded-2xl border border-border/40 bg-background/20 dark:bg-card/10 hover:border-primary/20 hover:bg-background/30 transition-all shadow-sm">
                    <CheckCircle2 className="text-primary w-5 h-5 flex-shrink-0 mt-0.5" />
                    <div className="space-y-0.5">
                      <h4 className="font-bold text-foreground text-sm sm:text-base">{title}</h4>
                      {detail && <p className="text-xs sm:text-sm text-foreground/70 leading-relaxed">{detail}</p>}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {outroParagraphs.length > 0 && (
          <div className="border-t border-border/40 pt-4 mt-6">
            {outroParagraphs.map((para, i) => (
              <p key={i} className="text-foreground/75 italic leading-relaxed text-xs sm:text-sm">
                {para}
              </p>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="relative overflow-hidden min-h-[calc(100vh-80px)]">
      <section className="px-4 py-24 md:py-32 md:px-6">
        <motion.div
          initial="initial"
          animate="animate"
          variants={containerVariants}
          className="mx-auto max-w-6xl"
        >
          {/* Back Button */}
          <motion.div variants={fadeInUp}>
            <Link
              href="/projects"
              className="mb-8 inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-semibold"
            >
              <ChevronLeft size={20} />
              <span>Back to Projects</span>
            </Link>
          </motion.div>

          {/* Title Header */}
          <motion.div variants={fadeInUp} className="mb-10">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-foreground text-balance tracking-tight leading-tight">
              {project.title}
            </h1>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Column: Details & Images */}
            <motion.div variants={fadeInUp} className="lg:col-span-8 space-y-6">
              
              {/* Image Gallery */}
              {project.images && project.images.length > 0 && (
                <GlassCard className="border-border/60 p-4 sm:p-6 overflow-hidden">
                  <h2 className="mb-4 text-xs font-bold uppercase tracking-wider text-foreground/50">Gallery</h2>
                  <div className="relative w-full">
                    <div className="relative aspect-video overflow-hidden rounded-xl bg-background/30 border border-border/40 shadow-inner">
                      <Image
                        src={currentImage!}
                        alt={`${project.title} - Image ${imageIndex + 1}`}
                        fill
                        className="w-full h-full object-cover"
                      />
                    </div>
                    
                    {/* Navigation Buttons */}
                    {project.images.length > 1 && (
                      <>
                        <button
                          onClick={() => setImageIndex((prev) => (prev === 0 ? project.images!.length - 1 : prev - 1))}
                          className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-black/50 border border-white/10 hover:bg-black/70 hover:border-white/30 backdrop-blur p-2 text-white transition-all"
                        >
                          <ChevronLeft size={20} />
                        </button>
                        <button
                          onClick={() => setImageIndex((prev) => (prev === project.images!.length - 1 ? 0 : prev + 1))}
                          className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-black/50 border border-white/10 hover:bg-black/70 hover:border-white/30 backdrop-blur p-2 text-white transition-all"
                        >
                          <ChevronRight size={20} />
                        </button>
                        
                        {/* Image Counter */}
                        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-black/75 backdrop-blur-sm px-3 py-1 text-xs font-medium text-white">
                          {imageIndex + 1} / {project.images.length}
                        </div>
                      </>
                    )}
                  </div>
                </GlassCard>
              )}

              {/* Summary Card */}
              <GlassCard className="border-border/60 p-5 sm:p-6">
                <h2 className="mb-3 text-xs font-bold uppercase tracking-wider text-foreground/50">Project Overview</h2>
                <p className="leading-relaxed text-foreground/80 text-sm sm:text-base font-medium">
                  {project.summary}
                </p>
              </GlassCard>

              {/* Details Case Study Card */}
              {project.description && (
                <GlassCard className="border-border/60 p-5 sm:p-6">
                  <h2 className="mb-4 text-xs font-bold uppercase tracking-wider text-foreground/50">Case Study & Responsibilities</h2>
                  {renderDescription(project.description)}
                </GlassCard>
              )}
            </motion.div>

            {/* Right Column: Metadata Sidebar */}
            <motion.div variants={fadeInUp} className="lg:col-span-4 space-y-6">
              
              {/* Specs Sidebar Card */}
              <div className="rounded-2xl glass-card-item p-5 sm:p-6 border border-border/80 shadow-md space-y-6">
                <h3 className="text-xs font-bold uppercase tracking-wider text-foreground/50 pb-2 border-b border-border/40">Project Specifications</h3>
                
                {/* Role */}
                <div className="space-y-1">
                  <span className="text-[11px] font-bold text-foreground/45 uppercase tracking-wider flex items-center gap-1.5">
                    <Briefcase size={12} className="text-primary/70" /> Role / Position
                  </span>
                  <p className="font-bold text-foreground text-sm sm:text-base">{project.role}</p>
                </div>

                {/* Status */}
                <div className="space-y-1">
                  <span className="text-[11px] font-bold text-foreground/45 uppercase tracking-wider flex items-center gap-1.5">
                    <Activity size={12} className="text-primary/70" /> Status
                  </span>
                  <div>
                    <span className="inline-flex rounded-full bg-primary/10 border border-primary/20 px-3 py-0.5 text-xs font-bold text-primary">
                      {project.status}
                    </span>
                  </div>
                </div>

                {/* Tags */}
                {project.tags && project.tags.length > 0 && (
                  <div className="space-y-2">
                    <span className="text-[11px] font-bold text-foreground/45 uppercase tracking-wider flex items-center gap-1.5">
                      <Tags size={12} className="text-primary/70" /> Scope & Tags
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag: string) => (
                        <span key={tag} className="px-2.5 py-1 rounded-lg bg-primary/5 border border-primary/15 text-primary text-xs font-medium">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Attachments & Documents */}
              {project.supportingDocuments && project.supportingDocuments.length > 0 && (
                <div className="rounded-2xl glass-card-item p-5 sm:p-6 border border-border/80 shadow-md space-y-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-foreground/50 pb-2 border-b border-border/40">Supporting Evidence</h3>
                  <SupportingDocuments documents={project.supportingDocuments} />
                </div>
              )}

              {/* Call to Action Button */}
              {project.externalUrl && (
                <a
                  href={project.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full rounded-xl bg-primary hover:bg-primary/95 text-primary-foreground px-6 py-3.5 font-bold transition-all shadow-md shadow-primary/10 group/btn"
                >
                  <span>View Full Research</span>
                  <ExternalLink size={18} className="transition-transform duration-300 group-hover/btn:scale-110" />
                </a>
              )}

            </motion.div>
          </div>
        </motion.div>
      </section>
    </div>
  )
}
