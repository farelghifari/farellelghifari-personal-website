"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { GlassCard } from "./glass-card";
import { ArrowRight, MessageSquare } from "lucide-react";

interface HeroSectionProps {
  name: string;
  title: string;
  bio: string;
  profileImage: string;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

export function HeroSection({
  name,
  title,
  bio,
  profileImage,
}: HeroSectionProps) {
  return (
    <motion.section
      className="relative flex items-center justify-center px-4 pt-20 pb-4 md:pt-28 md:pb-6 overflow-hidden"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Background Decorative Mesh Grids */}
      <div className="absolute inset-0 pointer-events-none -z-10 opacity-30 dark:opacity-20">
        <svg className="absolute w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-foreground/10" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="mx-auto max-w-6xl w-full">
        <div className="grid gap-12 md:gap-16 md:grid-cols-12 items-center">
          {/* Text Content */}
          <motion.div
            className="flex flex-col justify-center gap-6 order-2 md:order-1 md:col-span-7"
            variants={itemVariants}
          >
            {/* Top Badge */}
            <motion.div 
              className="inline-flex items-center gap-2 self-start rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary border border-primary/20"
              variants={itemVariants}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              Multidisciplinary Engineer
            </motion.div>

            <motion.h1
              className="text-4xl sm:text-5xl md:text-5xl lg:text-6xl font-black leading-tight text-foreground text-balance tracking-tight"
              variants={itemVariants}
            >
            Hi, I'm{" "}
            <span className="text-primary">
              {name}
            </span>
          </motion.h1>

          <motion.h2
            className="text-lg sm:text-xl md:text-2xl font-bold text-foreground/80 leading-relaxed border-l-2 border-primary/40 pl-4 py-1"
            variants={itemVariants}
          >
            {title}
          </motion.h2>

          <motion.p
            className="text-base sm:text-lg leading-relaxed text-foreground/75 text-pretty"
            variants={itemVariants}
          >
            {bio}
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 pt-4"
            variants={itemVariants}
          >
            <motion.a
              href="/experience"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-primary text-primary-foreground px-8 py-3.5 font-semibold shadow-lg shadow-primary/20 transition-all duration-300 hover:bg-primary/95 hover:shadow-xl hover:shadow-primary/30"
            >
              <span>Explore Portfolio</span>
              <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
            </motion.a>
            <motion.a
              href="/contact"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group inline-flex items-center justify-center gap-2 rounded-xl border border-foreground/15 bg-background/30 backdrop-blur-sm px-8 py-3.5 font-semibold text-foreground transition-all duration-300 hover:bg-foreground/5 hover:border-foreground/25"
            >
              <span>Get in Touch</span>
              <MessageSquare size={18} className="text-foreground/60 transition-transform duration-300 group-hover:scale-110" />
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Profile Image with Dynamic Neon Border Frame */}
        <motion.div
          className="flex items-center justify-center order-1 md:order-2 md:col-span-5 relative"
          variants={itemVariants}
        >
          <div className="relative w-full max-w-sm aspect-[4/5] p-1">
            {/* Background glowing frame decoration */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-primary/20 via-accent/25 to-indigo-500/20 opacity-30 blur-xl" />
            
            <GlassCard className="relative w-full h-full p-0 overflow-hidden border border-border/80 shadow-2xl shadow-black/20 dark:shadow-black/40 rounded-2xl">
              <Image
                src={profileImage}
                alt={name}
                fill
                priority
                className="object-cover object-top transition-transform duration-700 ease-out hover:scale-[1.03]"
                sizes="(max-width: 768px) 100vw, 384px"
              />
            </GlassCard>
          </div>
        </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
