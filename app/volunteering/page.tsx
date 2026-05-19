"use client";

import React from 'react';
import Link from 'next/link';
import { portfolioData } from '@/data/portfolio';
import { AccordionItem } from '@/components/accordion-item';
import { motion } from 'framer-motion';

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

export default function VolunteeringPage() {
  // Get all volunteering items from education entries
  const allVolunteering = portfolioData.education.flatMap(edu => 
    (edu.volunteering || []).map(vol => ({
      ...vol,
      startDate: vol.startDate,
      endDate: vol.endDate,
    }))
  )

  if (allVolunteering.length === 0) {
    return (
      <div className="relative min-h-[calc(100vh-80px)] overflow-hidden ">
        <div className="flex min-h-[calc(100vh-80px)] flex-col items-center justify-center px-4">
          <h1 className="mb-4 text-4xl font-bold text-foreground">No volunteering yet</h1>
          <p className="mb-8 text-foreground/60">Check back soon!</p>
          <Link
            href="/"
            className="flex items-center gap-2 rounded-lg bg-primary text-primary-foreground px-6 py-3 font-medium transition-all hover:bg-primary/90"
          >
            Back Home
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="relative overflow-hidden min-h-[calc(100vh-80px)]">
      <section className="px-4 py-32 md:px-6">
        <motion.div 
          initial="initial"
          animate="animate"
          variants={containerVariants}
          className="mx-auto max-w-4xl"
        >
          {/* Header */}
          <motion.div variants={fadeInUp} className="mb-12 space-y-4 md:mb-16">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground text-balance">
              Volunteering Experiences
            </h1>
            <p className="max-w-2xl text-lg text-foreground/70 md:text-xl">
              Community service and mentorship initiatives
            </p>
            <p className="text-sm text-foreground/60 font-medium">
              {allVolunteering.length} item{allVolunteering.length !== 1 ? 's' : ''}
            </p>
          </motion.div>

          {/* List */}
          <div className="space-y-4">
            {allVolunteering.map((item: any, index: number) => (
              <AccordionItem
                key={item.id}
                id={item.id}
                title={item.organization}
                subtitle={item.role}
                summary={item.description}
                details={item.impact || []}
                tags={item.tags || []}
                images={item.images || []}
                logo={item.logo}
                startDate={item.startDate}
                endDate={item.endDate}
                variants={fadeInUp}
              />
            ))}
          </div>
        </motion.div>
      </section>
    </div>
  )
}
