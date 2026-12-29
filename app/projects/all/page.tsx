'use client'

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { GlassCard } from '@/components/glass-card'
import { useDetailPopup } from '@/components/detail-popup-modal'
import { ArrowLeft, Briefcase, FlaskConical, ExternalLink } from 'lucide-react'

interface Project {
  id: string
  title: string
  role: string
  status: string
  summary: string
  tags: string[]
  type: 'business' | 'engineering'
  externalUrl?: string
}

const allProjects: Project[] = [
  {
    id: 'business-1',
    title: 'Do Not Disturb Coffee & Co',
    role: 'Founder, CEO & Owner',
    status: 'Ongoing',
    summary:
      'Founded and operating a specialty coffee business, overseeing brand development, supply chain management, financial planning, and team leadership.',
    tags: ['Entrepreneurship', 'Business Operations', 'Leadership', 'Brand Development', 'F&B'],
    type: 'business',
  },
  {
    id: 'engineering-1',
    title: 'Undergraduate Thesis - Naval Architecture',
    role: 'Researcher, Diponegoro University',
    status: 'Published',
    summary:
      'In-depth engineering analysis on marine vessel systems, focusing on systematic evaluation of structural and operational parameters. Published in an accredited academic journal.',
    tags: ['Naval Architecture', 'Marine Engineering', 'Research', 'Academic Publication'],
    type: 'engineering',
  },
  {
    id: 'engineering-2',
    title: 'Research of Marine & Technology Diponegoro University',
    role: 'Senior Electrical Engineer & Safety Consultant',
    status: 'Completed',
    summary:
      'RMT Solar Boat Team is a solar boat team from Indonesia based at Diponegoro University, developing innovative solar-powered vessel prototypes for international competitions. The team designed and built the Diponegoro 1.0 solar boat project, representing Indonesia at the Monaco Energy Boat Challenge 2023. The project focused on sustainable maritime technology by integrating solar energy systems, efficient propulsion, and engineering innovation. The team was awarded the Innovation Prize: Upcycling for the Ocean for developing boat components using recycled materials derived from used COVID-19 face masks, demonstrating a commitment to circular economy principles and environmentally responsible marine engineering.',
    tags: ['Marine Technology', 'Academic Research', 'Engineering Analysis'],
    type: 'engineering',
  },
]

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

export default function ProjectsAllPage() {
  const { openDetail } = useDetailPopup()
  const businessProjects = allProjects.filter((p) => p.type === 'business')
  const engineeringProjects = allProjects.filter((p) => p.type === 'engineering')

  const ProjectCard = ({ project }: { project: Project }) => {
    const cardContent = (
      <GlassCard className="h-full transition-all hover:glass-card-item-hover hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5">
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-bold text-foreground mb-2 line-clamp-2 tracking-tight">{project.title}</h3>
            <p className="text-primary font-semibold text-sm mb-2">{project.role}</p>
            <span className="inline-block rounded-full bg-primary/10 border border-primary/20 px-3 py-1 text-xs font-semibold text-primary">
              {project.status}
            </span>
          </div>

          <p className="text-foreground/70 line-clamp-3 text-sm leading-relaxed">
            {project.summary}
          </p>

          {project.tags && project.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-2">
              {project.tags.slice(0, 2).map((tag: string) => (
                <span
                  key={tag}
                  className="rounded-lg bg-primary/5 border border-primary/15 px-2.5 py-1 text-xs text-primary font-medium"
                >
                  {tag}
                </span>
              ))}
              {project.tags.length > 2 && (
                <span className="text-xs text-foreground/50 self-center ml-1">+{project.tags.length - 2} more</span>
              )}
            </div>
          )}
        </div>
      </GlassCard>
    )

    const wrapperClass = "block transition-transform duration-300 hover:scale-[1.01]"

    if (project.externalUrl) {
      return (
        <a href={project.externalUrl} target="_blank" rel="noopener noreferrer" className={wrapperClass}>
          {cardContent}
        </a>
      )
    }

    return (
      <Link
        href={`/projects/${project.id}`}
        onClick={(e) => {
          e.preventDefault()
          openDetail(`/projects/${project.id}`)
        }}
        className={wrapperClass}
      >
        {cardContent}
      </Link>
    )
  }

  return (
    <div className="relative overflow-hidden min-h-[calc(100vh-80px)]">
      <section className="px-4 py-24 md:py-32 md:px-6">
        <motion.div 
          initial="initial"
          animate="animate"
          variants={containerVariants}
          className="mx-auto max-w-4xl"
        >
          {/* Back Button */}
          <motion.div variants={fadeInUp}>
            <Link
              href="/projects"
              className="mb-8 inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-semibold"
            >
              <ArrowLeft size={20} />
              Back to Projects
            </Link>
          </motion.div>

          {/* Header */}
          <motion.div variants={fadeInUp} className="mb-12 space-y-4">
            <h1 className="text-5xl md:text-6xl font-black text-foreground text-balance tracking-tight leading-tight">
              All Projects
            </h1>
            <p className="max-w-2xl text-lg text-foreground/75 md:text-xl">
              Business ventures, engineering research, and technical initiatives
            </p>
            <p className="text-sm text-foreground/50 font-medium">
              {allProjects.length} item{allProjects.length !== 1 ? 's' : ''}
            </p>
          </motion.div>

          {/* Business & Leadership Projects */}
          {businessProjects.length > 0 && (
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
              <div className="grid grid-cols-1 gap-6">
                {businessProjects.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            </motion.div>
          )}

          {/* Engineering & Research Projects */}
          {engineeringProjects.length > 0 && (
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
              <div className="grid grid-cols-1 gap-6">
                {engineeringProjects.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            </motion.div>
          )}
        </motion.div>
      </section>
    </div>
  )
}
