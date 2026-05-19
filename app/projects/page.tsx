'use client'

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { GlassCard } from '@/components/glass-card'
import { Briefcase, FlaskConical, ExternalLink } from 'lucide-react'

interface ProjectCardProps {
  id: string
  title: string
  role: string
  status: string
  summary: string
  tags: string[]
  externalUrl?: string
}

const containerVariants = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1
    }
  }
};

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } 
  }
};

function ProjectCard({ id, title, role, status, summary, tags, externalUrl }: ProjectCardProps) {
  const cardContent = (
    <GlassCard className="flex h-full flex-col justify-between gap-5 transition-all hover:glass-card-item-hover hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5">
      <div className="space-y-4">
        <div className="flex flex-col gap-2">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-lg font-bold text-foreground text-balance tracking-tight">{title}</h3>
            <span className="flex-shrink-0 rounded-full bg-primary/10 border border-primary/20 px-3 py-1 text-xs font-semibold text-primary">
              {status}
            </span>
          </div>
          <p className="text-sm font-semibold text-primary">{role}</p>
        </div>

        <p className="text-sm leading-relaxed text-foreground/75">{summary}</p>
      </div>

      <div className="space-y-4">
        <div className="flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <span key={tag} className="rounded-lg bg-primary/5 border border-primary/15 px-2.5 py-1 text-xs font-medium text-primary">
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-primary group-hover:text-primary/80">
          Learn More
          <ExternalLink size={12} className="ml-1" />
        </div>
      </div>
    </GlassCard>
  )

  const wrapperClass = "block transition-transform duration-300 hover:scale-[1.01]"

  if (externalUrl) {
    return (
      <a
        href={externalUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={wrapperClass}
      >
        {cardContent}
      </a>
    )
  }

  return (
    <Link href={`/projects/${id}`} className={wrapperClass}>
      {cardContent}
    </Link>
  )
}

const businessProjects: ProjectCardProps[] = [
  {
    id: 'business-1',
    title: 'Do Not Disturb Coffee & Co',
    role: 'Founder, CEO & Owner',
    status: 'Ongoing',
    summary:
      'Founded and operating a specialty coffee business, overseeing brand development, supply chain management, financial planning, and team leadership.',
    tags: ['Entrepreneurship', 'Business Operations', 'Leadership', 'Brand Development', 'F&B'],
  },
]

const engineeringProjects: ProjectCardProps[] = [
  {
    id: 'engineering-1',
    title: 'Undergraduate Thesis Naval Architecture',
    role: 'Main Researcher, Diponegoro University',
    status: 'Published',
    summary:
      'In-depth engineering analysis on marine vessel systems, focusing on systematic evaluation of structural and operational parameters. Published in an accredited academic journal.',
    tags: ['Naval Architecture', 'Marine Engineering', 'Research', 'Academic Publication'],
  },
  {
    id: 'engineering-2',
    title: 'Research of Marine & Technology Diponegoro University',
    role: 'Senior Electrical Engineer & Safety Consultant',
    status: 'Completed',
    summary:
      'Collaborative academic research focusing on technical analysis and data-driven investigation of marine engineering systems, bridging theoretical study and applied engineering.',
    tags: ['Marine Technology', 'Academic Research', 'Engineering Analysis'],
  },
]

export default function ProjectsPage() {
  return (
    <div className="relative overflow-hidden min-h-[calc(100vh-80px)]">
      <section className="px-4 py-24 md:py-32 md:px-6">
        <motion.div 
          initial="initial"
          animate="animate"
          variants={containerVariants}
          className="mx-auto max-w-4xl"
        >
          {/* Header */}
          <motion.div variants={fadeInUp} className="mb-12 space-y-4 md:mb-16">
            <h1 className="text-5xl font-black text-foreground text-balance md:text-6xl tracking-tight leading-tight">
              Projects
            </h1>
            <p className="max-w-2xl text-lg text-foreground/70 md:text-xl">
              Business ventures, engineering research, and technical initiatives
            </p>
          </motion.div>

          {/* Business & Leadership Projects */}
          <motion.div variants={fadeInUp} className="mb-16">
            <div className="mb-8 flex items-center gap-3">
              <div className="rounded-xl bg-primary/10 border border-primary/20 p-2.5 text-primary">
                <Briefcase size={22} />
              </div>
              <div>
                <h2 className="text-2xl font-black text-foreground tracking-tight">Business & Leadership</h2>
                <p className="text-sm text-foreground/60">Entrepreneurial ventures and operational leadership</p>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {businessProjects.map((project) => (
                <ProjectCard key={project.id} {...project} />
              ))}
            </div>
          </motion.div>

          {/* Engineering & Research Projects */}
          <motion.div variants={fadeInUp}>
            <div className="mb-8 flex items-center gap-3">
              <div className="rounded-xl bg-primary/10 border border-primary/20 p-2.5 text-primary">
                <FlaskConical size={22} />
              </div>
              <div>
                <h2 className="text-2xl font-black text-foreground tracking-tight">Engineering & Research</h2>
                <p className="text-sm text-foreground/60">Academic research and technical engineering projects</p>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {engineeringProjects.map((project) => (
                <ProjectCard key={project.id} {...project} />
              ))}
            </div>
          </motion.div>
        </motion.div>
      </section>
    </div>
  )
}
