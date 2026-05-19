'use client'

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { GlassCard } from './glass-card'
import { portfolioData } from '@/data/portfolio'
import { 
  ArrowRight, 
  BookOpen, 
  Briefcase, 
  Building2, 
  Award, 
  Heart, 
  Trophy, 
  FolderOpen,
  Calendar,
  MapPin,
  CheckCircle2,
  FileText
} from 'lucide-react'

// Spring physics for premium hover interactions
const cardHoverTransition = { type: 'spring', stiffness: 300, damping: 20 }

export function PreviewCards() {
  const latestExp = portfolioData.experience[0]
  const latestEdu = portfolioData.education[0]
  const latestOrg = portfolioData.organization[0]
  const volunteerCount = portfolioData.education.flatMap(edu => edu.volunteering || []).length
  const latestVol = portfolioData.education.flatMap(edu => edu.volunteering || [])[0]
  const achievementCount = portfolioData.education.flatMap(edu => edu.achievements || []).length
  const topAchievements = portfolioData.education.flatMap(edu => edu.achievements || []).slice(0, 2)
  const certsCount = portfolioData.certification.length

  // Hardcoded projects since they are not in portfolioData directly
  const featuredProjects = [
    { title: 'Do Not Disturb Coffee & Co', role: 'Founder, CEO', status: 'Ongoing' },
    { title: 'Undergraduate Thesis - Naval Architecture', role: 'Main Researcher', status: 'Published' }
  ]

  return (
    <section className="relative px-4 pt-16 md:pt-20 pb-20 md:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 space-y-4">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2"
          >
            <span className="h-px w-8 bg-primary/60" />
            <span className="text-xs font-semibold uppercase tracking-wider text-primary">Overview</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl font-black text-foreground tracking-tight"
          >
            My Portfolio
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="text-base text-foreground/60 max-w-xl"
          >
            Explore my journey across engineering, business operations, tech leadership, and academic research.
          </motion.p>
        </div>

        {/* Asymmetric Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* 1. EXPERIENCE CARD (Col Span 2) */}
          <Link href="/experience" className="md:col-span-2 group">
            <motion.div
              whileHover={{ y: -6, scale: 1.01 }}
              transition={cardHoverTransition}
              className="h-full"
            >
              <GlassCard className="h-full border-primary/10 hover:border-primary/40 relative overflow-hidden flex flex-col justify-between p-8 bg-gradient-to-br from-card/60 via-card/40 to-primary/3">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="rounded-xl bg-primary/10 p-2.5 text-primary">
                        <Briefcase size={22} />
                      </div>
                      <span className="text-sm font-semibold uppercase tracking-wider text-foreground/50">Experience</span>
                    </div>
                    <span className="rounded-full bg-primary/15 px-3 py-1 text-xs font-bold text-primary">
                      {portfolioData.experience.length} Roles
                    </span>
                  </div>

                  <div className="space-y-3">
                    <span className="inline-flex rounded-md bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                      Latest Role
                    </span>
                    <h3 className="text-2xl font-black text-foreground group-hover:text-primary transition-colors">
                      {latestExp.position}
                    </h3>
                    <p className="text-base font-bold text-foreground/80 flex items-center gap-2">
                      {latestExp.company}
                    </p>
                    <p className="text-sm text-foreground/60 leading-relaxed max-w-2xl">
                      {latestExp.description}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {latestExp.tags.slice(0, 4).map(tag => (
                    <span key={tag} className="rounded-full bg-background/50 border border-border/50 px-2.5 py-1 text-xs text-foreground/70 font-medium">
                      {tag}
                    </span>
                  ))}
                  <div className="ml-auto flex items-center gap-1.5 text-sm font-bold text-primary transition-all duration-300 group-hover:translate-x-1">
                    <span>View all experience</span>
                    <ArrowRight size={16} />
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          </Link>

          {/* 2. PROJECTS CARD (Col Span 1) */}
          <Link href="/projects" className="group">
            <motion.div
              whileHover={{ y: -6, scale: 1.01 }}
              transition={cardHoverTransition}
              className="h-full"
            >
              <GlassCard className="h-full border-primary/10 hover:border-primary/40 flex flex-col justify-between p-8 bg-gradient-to-br from-card/60 via-card/40 to-chart-3/3">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="rounded-xl bg-chart-3/15 p-2.5 text-chart-3">
                        <FolderOpen size={22} />
                      </div>
                      <span className="text-sm font-semibold uppercase tracking-wider text-foreground/50">Projects</span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                      Ventures & Thesis Research
                    </h3>
                    <div className="space-y-3">
                      {featuredProjects.map((p, i) => (
                        <div key={i} className="rounded-lg bg-background/30 border border-border/40 p-3 space-y-1">
                          <p className="text-sm font-bold text-foreground line-clamp-1">{p.title}</p>
                          <div className="flex justify-between text-xs text-foreground/60">
                            <span>{p.role}</span>
                            <span className="font-semibold text-primary">{p.status}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-1.5 text-sm font-bold text-primary transition-all duration-300 group-hover:translate-x-1">
                  <span>Explore projects</span>
                  <ArrowRight size={16} />
                </div>
              </GlassCard>
            </motion.div>
          </Link>

          {/* 3. EDUCATION CARD (Col Span 1) */}
          <Link href="/education" className="group">
            <motion.div
              whileHover={{ y: -6, scale: 1.01 }}
              transition={cardHoverTransition}
              className="h-full"
            >
              <GlassCard className="h-full border-primary/10 hover:border-primary/40 flex flex-col justify-between p-8">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="rounded-xl bg-indigo-500/10 p-2.5 text-indigo-500">
                        <BookOpen size={22} />
                      </div>
                      <span className="text-sm font-semibold uppercase tracking-wider text-foreground/50">Education</span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                      {latestEdu.school}
                    </h3>
                    <p className="text-sm font-semibold text-primary">{latestEdu.degree}</p>
                    <p className="text-xs text-foreground/60 flex items-center gap-1">
                      <Calendar size={12} /> {latestEdu.startDate} - {latestEdu.endDate}
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {latestEdu.tags.slice(0, 2).map(t => (
                        <span key={t} className="rounded bg-primary/5 px-2 py-0.5 text-xs text-primary font-medium">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-1.5 text-sm font-bold text-primary transition-all duration-300 group-hover:translate-x-1">
                  <span>View credentials</span>
                  <ArrowRight size={16} />
                </div>
              </GlassCard>
            </motion.div>
          </Link>

          {/* 4. CERTIFICATIONS CARD (Col Span 1) */}
          <Link href="/certification" className="group">
            <motion.div
              whileHover={{ y: -6, scale: 1.01 }}
              transition={cardHoverTransition}
              className="h-full"
            >
              <GlassCard className="h-full border-primary/10 hover:border-primary/40 flex flex-col justify-between p-8 bg-gradient-to-br from-card/60 via-card/40 to-accent/3">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="rounded-xl bg-accent/15 p-2.5 text-accent">
                        <Award size={22} />
                      </div>
                      <span className="text-sm font-semibold uppercase tracking-wider text-foreground/50">Certificates</span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="text-4xl font-black text-foreground">{certsCount}</div>
                    <h3 className="text-lg font-bold text-foreground">
                      Professional Credentials
                    </h3>
                    <p className="text-xs text-foreground/65 leading-relaxed">
                      Across Engineering, Energy Systems, Supply Chain, Operations, and Technical Tools.
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-1.5 text-sm font-bold text-primary transition-all duration-300 group-hover:translate-x-1">
                  <span>View certifications</span>
                  <ArrowRight size={16} />
                </div>
              </GlassCard>
            </motion.div>
          </Link>

          {/* 5. ORGANIZATIONS CARD (Col Span 1) */}
          <Link href="/organization" className="group">
            <motion.div
              whileHover={{ y: -6, scale: 1.01 }}
              transition={cardHoverTransition}
              className="h-full"
            >
              <GlassCard className="h-full border-primary/10 hover:border-primary/40 flex flex-col justify-between p-8">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="rounded-xl bg-amber-500/10 p-2.5 text-amber-500">
                        <Building2 size={22} />
                      </div>
                      <span className="text-sm font-semibold uppercase tracking-wider text-foreground/50">Organizations</span>
                    </div>
                    <span className="rounded-full bg-amber-500/15 px-3 py-1 text-xs font-bold text-amber-600 dark:text-amber-400">
                      {portfolioData.organization.length} Teams
                    </span>
                  </div>

                  <div className="space-y-3">
                    <p className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">Featured leadership</p>
                    <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors line-clamp-2">
                      {latestOrg.name}
                    </h3>
                    <p className="text-sm font-semibold text-foreground/80">{latestOrg.role}</p>
                    <p className="text-xs text-foreground/60">{latestOrg.startDate} - {latestOrg.endDate}</p>
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-1.5 text-sm font-bold text-primary transition-all duration-300 group-hover:translate-x-1">
                  <span>Explore teams</span>
                  <ArrowRight size={16} />
                </div>
              </GlassCard>
            </motion.div>
          </Link>

          {/* 6. ACHIEVEMENTS CARD (Col Span 2) */}
          <Link href="/achievement" className="md:col-span-2 group">
            <motion.div
              whileHover={{ y: -6, scale: 1.01 }}
              transition={cardHoverTransition}
              className="h-full"
            >
              <GlassCard className="h-full border-primary/10 hover:border-primary/40 flex flex-col justify-between p-8 bg-gradient-to-br from-card/60 via-card/40 to-chart-1/3">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="rounded-xl bg-chart-1/15 p-2.5 text-chart-1">
                        <Trophy size={22} />
                      </div>
                      <span className="text-sm font-semibold uppercase tracking-wider text-foreground/50">Achievements</span>
                    </div>
                    <span className="rounded-full bg-chart-1/15 px-3 py-1 text-xs font-bold text-chart-1">
                      {achievementCount} Awards
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {topAchievements.map((ach) => (
                      <div key={ach.id} className="space-y-2 border-l border-border/60 pl-3">
                        <span className="text-[10px] font-bold text-chart-1 uppercase tracking-wider">{ach.date}</span>
                        <h4 className="text-sm font-bold text-foreground group-hover:text-primary transition-colors line-clamp-2">
                          {ach.title}
                        </h4>
                        <p className="text-xs text-foreground/60 line-clamp-2">
                          {ach.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-1.5 text-sm font-bold text-primary transition-all duration-300 group-hover:translate-x-1">
                  <span>View all achievements</span>
                  <ArrowRight size={16} />
                </div>
              </GlassCard>
            </motion.div>
          </Link>

          {/* 7. VOLUNTEERING CARD (Col Span 1) */}
          <Link href="/volunteering" className="group">
            <motion.div
              whileHover={{ y: -6, scale: 1.01 }}
              transition={cardHoverTransition}
              className="h-full"
            >
              <GlassCard className="h-full border-primary/10 hover:border-primary/40 flex flex-col justify-between p-8">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="rounded-xl bg-red-500/10 p-2.5 text-red-500">
                        <Heart size={22} />
                      </div>
                      <span className="text-sm font-semibold uppercase tracking-wider text-foreground/50">Volunteering</span>
                    </div>
                    <span className="rounded-full bg-red-500/10 px-3 py-1 text-xs font-bold text-red-500">
                      {volunteerCount} Activities
                    </span>
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs font-bold text-red-500 uppercase tracking-wider">Social Impact</p>
                    <h3 className="text-base font-bold text-foreground group-hover:text-primary transition-colors line-clamp-2">
                      {latestVol?.organization}
                    </h3>
                    <p className="text-xs text-foreground/75 font-semibold line-clamp-1">{latestVol?.role}</p>
                    <p className="text-xs text-foreground/60 line-clamp-2">
                      {latestVol?.description}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-1.5 text-sm font-bold text-primary transition-all duration-300 group-hover:translate-x-1">
                  <span>Explore social impact</span>
                  <ArrowRight size={16} />
                </div>
              </GlassCard>
            </motion.div>
          </Link>

        </div>
      </div>
    </section>
  )
}
