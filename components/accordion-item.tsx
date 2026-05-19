"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { ChevronDown, ArrowRight, ChevronLeft, ChevronRight, X, Calendar, CheckCircle2, Maximize2, ExternalLink, FileText } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { NestedAccordionSection } from "./nested-accordion-section";
import { SkillsSection } from "./skills-section";
import { SupportingDocuments } from "./supporting-documents";
import type { SupportingDocument } from "@/data/portfolio";
import { scrollLockToElement } from "@/lib/scroll-lock"

interface VolunteeringItem {
  id: string;
  organization: string;
  role: string;
  description: string;
  impact: string[];
  tags: string[];
}

interface AchievementItem {
  id: string;
  title: string;
  date: string;
  category: string;
  description: string;
  details: string[];
  tags: string[];
}

interface AccordionItemProps {
  id: string;
  title: string;
  subtitle?: string;
  logo?: string;
  summary: string;
  details?: string[];
  responsibilities?: string[];
  tags?: string[];
  images?: string[];
  imageTitles?: string[]; // added
  startDate?: string;
  endDate?: string;
  volunteering?: VolunteeringItem[];
  achievements?: any[];
  skills?: string[];
  supportingDocuments?: SupportingDocument[];
  isPlaceholder?: boolean;
  detailLink?: string;
  category?: string;
  variants?: any;
  isOpen?: boolean;
  onToggle?: () => void;
}

export function AccordionItem({
  id,
  title,
  subtitle,
  logo,
  summary,
  details = [],
  responsibilities = [],
  tags = [],
  images = [],
  imageTitles = [], // added
  startDate,
  endDate,
  volunteering = [],
  achievements = [],
  skills = [],
  supportingDocuments = [],
  isPlaceholder = false,
  detailLink,
  category,
  variants,
  isOpen,
  onToggle,
}: AccordionItemProps) {

  const [internalOpen, setInternalOpen] = useState(false);
  const isExpanded = isOpen !== undefined ? isOpen : internalOpen;
  const toggle = onToggle || (() => setInternalOpen(!internalOpen));

  const [imageIndex, setImageIndex] = useState(0);
  const [viewerOpen, setViewerOpen] = useState(false);
  const [imageError, setImageError] = useState(false);

  const ref = useRef<HTMLDivElement>(null);
  const scrollToHeader = () => {
  if (!ref.current) return

    const offset = 120

    const top =
      ref.current.getBoundingClientRect().top +
      window.scrollY -
      offset

    window.scrollTo({
      top,
      behavior: "smooth"
    })
  }

  const dateRange =
    startDate && endDate ? `${startDate} - ${endDate}` : startDate || null;

  const currentImage = images[imageIndex] || null;

  const allKeyPoints = [
    ...details,
    ...responsibilities,
    ...(category !== "education" ? achievements : []),
  ].filter((p) => p && (typeof p === "string" || p.title));

  useEffect(() => {

  if (!isExpanded || !ref.current) return

  const el = ref.current

  const timer = setTimeout(() => {

    const rect = el.getBoundingClientRect()

    const offset = 110

    const target =
      window.scrollY +
      rect.top -
      offset

    window.scrollTo({
      top: target,
      behavior: "smooth"
    })

  }, 350)   // tunggu animasi accordion selesai

  return () => clearTimeout(timer)

}, [isExpanded])

  /* AUTO SLIDE (ONLY PREVIEW) */
  useEffect(() => {
    if (!isExpanded || images.length <= 1 || viewerOpen) return;

    const interval = setInterval(() => {
      setImageIndex((prev) => (prev + 1) % images.length);
    }, 8000);

    return () => clearInterval(interval);
  }, [isExpanded, images.length, viewerOpen]);

  const nextImage = () =>
    setImageIndex((prev) => (prev + 1) % images.length);

  const prevImage = () =>
    setImageIndex((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );

  return (
    <>
      <motion.div
        ref={ref}
        variants={variants}
        layout="position"
        transition={{ layout: { duration: 0.35, ease: [0.16, 1, 0.3, 1] } }}
        className={cn(
          "rounded-2xl glass-card-item overflow-hidden transition-all duration-300 shadow-sm",
          "hover:glass-card-item-hover hover:shadow-lg hover:shadow-primary/5 hover:scale-[1.01] hover:-translate-y-0.5 active:scale-[0.99]",
          isExpanded && "glass-card-item-hover shadow-lg shadow-primary/5"
        )}
      >

        {/* HEADER */}
        <button
          onClick={() => toggle()}
          className={cn(
            "group w-full px-5 sm:px-6 py-5 text-left transition-all duration-300",
            isExpanded 
              ? "border-b border-border/60 bg-gradient-to-r from-primary/10 via-primary/2 to-transparent" 
              : "hover:bg-primary/5 dark:hover:bg-primary/10"
          )}
        >
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 w-full sm:items-center">

            <div className="relative w-12 h-12 sm:w-14 sm:h-14 flex-shrink-0 overflow-hidden rounded-xl border border-border bg-background/50 shadow-sm flex items-center justify-center group-hover:border-primary/45 transition-colors">
              {logo && !imageError ? (
                <Image
                  src={logo}
                  alt={title}
                  fill
                  className="object-contain p-2 transition-transform duration-500 group-hover:scale-105"
                  onError={() => setImageError(true)}
                />
              ) : (
                <span className="text-lg sm:text-xl font-black text-primary uppercase">
                  {title?.charAt(0)}
                </span>
              )}
            </div>

            <div className="flex-1 min-w-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <h3
                  className={cn(
                    "font-bold transition-colors text-base sm:text-lg tracking-tight",
                    isExpanded
                      ? "text-primary"
                      : "text-foreground group-hover:text-primary"
                  )}
                >
                  {title}
                </h3>

                {subtitle && (
                  <p className="text-xs sm:text-sm text-foreground/80 font-medium">
                    {subtitle}
                  </p>
                )}

                {dateRange && (
                  <p className="text-[11px] sm:text-xs text-foreground/50 flex items-center gap-1.5 font-medium">
                    <Calendar size={12} className="text-primary/70" />
                    {dateRange}
                  </p>
                )}
              </div>

              <div className={cn(
                "flex items-center justify-center w-8 h-8 rounded-full border border-border/60 bg-background/50 text-foreground/50 shadow-sm transition-all duration-300 group-hover:text-primary group-hover:border-primary/30 ml-auto sm:ml-0",
                isExpanded && "bg-primary text-primary-foreground border-primary rotate-180"
              )}>
                <ChevronDown size={16} />
              </div>
            </div>
          </div>
        </button>

        {/* CONTENT */}
        <AnimatePresence mode="wait">
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0, y: 15 }}
              animate={{ height: "auto", opacity: 1, y: 0 }}
              exit={{ height: 0, opacity: 0, y: 10 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="p-5 sm:p-6 bg-background/25 dark:bg-black/15 flex flex-col gap-6">

                {/* Scribd Document & Evidence Viewer (Full width at the top if currentImage exists) */}
                {currentImage && (
                  <div className="w-full space-y-3 animate-fade-in-up">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-foreground/50 flex items-center gap-1.5 px-1">
                      <FileText size={13} className="text-primary" />
                      Document / Evidence Viewer
                    </h4>

                    {/* Scribd Document Viewer Frame */}
                    <div className="w-full bg-white dark:bg-zinc-950 border border-border/70 rounded-2xl overflow-hidden shadow-md flex flex-col">
                      
                      {/* Top Bar of the Doc Viewer */}
                      <div className="bg-muted/40 dark:bg-zinc-900/60 border-b border-border/40 px-4 py-3 flex items-center justify-between text-xs font-semibold text-foreground/75 select-none">
                        <div className="flex items-center gap-2 truncate">
                          <div className="w-2.5 h-2.5 rounded-full bg-red-500 flex-shrink-0" />
                          <span className="truncate">{title.replace(/\s+/g, '_')}_Evidence.pdf</span>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="text-foreground/45">
                            Page {imageIndex + 1} of {images.length}
                          </span>
                          <div className="h-3 w-px bg-border/50" />
                          <button
                            onClick={() => setViewerOpen(true)}
                            className="p-1 rounded hover:bg-foreground/5 text-foreground/60 hover:text-foreground transition-all flex items-center gap-1"
                            title="Zoom document fullscreen"
                          >
                            <Maximize2 size={13} />
                          </button>
                          <a
                            href={currentImage}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1 rounded hover:bg-foreground/5 text-foreground/60 hover:text-foreground transition-all flex items-center gap-1"
                            title="Open direct file link"
                          >
                            <ExternalLink size={13} />
                          </a>
                        </div>
                      </div>

                      {/* Main Canvas Area */}
                      <div className="relative w-full bg-zinc-50 dark:bg-zinc-900/50 flex justify-center items-center overflow-hidden min-h-[380px] md:min-h-[500px]">
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={currentImage}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="absolute inset-0 flex items-center justify-center p-4 md:p-6"
                          >
                            <Image
                              src={currentImage}
                              alt={title}
                              width={1200}
                              height={900}
                              className="object-contain max-h-[480px] md:max-h-[560px] cursor-zoom-in rounded shadow-sm transition-transform duration-300 hover:scale-[1.005]"
                              onClick={() => setViewerOpen(true)}
                            />
                          </motion.div>
                        </AnimatePresence>

                        {/* Slide Caption Overlay */}
                        {imageTitles?.[imageIndex] && (
                          <div className="absolute bottom-4 left-4 right-4 bg-black/75 backdrop-blur-md px-4 py-2.5 rounded-xl text-white max-w-lg shadow-lg pointer-events-none">
                            <p className="font-semibold text-xs sm:text-sm">
                              {imageTitles[imageIndex]}
                            </p>
                          </div>
                        )}

                        {/* Hover Overlay Help */}
                        <div 
                          onClick={() => setViewerOpen(true)}
                          className="absolute inset-0 bg-transparent hover:bg-black/5 flex items-center justify-center cursor-zoom-in opacity-0 hover:opacity-100 transition-opacity duration-300 group"
                        >
                          <span className="bg-black/70 backdrop-blur text-white px-3.5 py-2 rounded-xl text-xs font-semibold shadow flex items-center gap-1.5">
                            <Maximize2 size={12} />
                            Click to View Full Screen
                          </span>
                        </div>

                        {/* Page navigation controls */}
                        {images.length > 1 && (
                          <>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                prevImage();
                              }}
                              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 dark:bg-zinc-800/90 hover:bg-primary hover:text-primary-foreground border border-border/50 text-foreground shadow-md backdrop-blur p-2.5 rounded-full transition-all"
                            >
                              <ChevronLeft size={18} />
                            </button>

                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                nextImage();
                              }}
                              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 dark:bg-zinc-800/90 hover:bg-primary hover:text-primary-foreground border border-border/50 text-foreground shadow-md backdrop-blur p-2.5 rounded-full transition-all"
                            >
                              <ChevronRight size={18} />
                            </button>
                          </>
                        )}
                      </div>

                      {/* Thumbnails list at bottom (if multiple images) */}
                      {images.length > 1 && (
                        <div className="bg-muted/20 dark:bg-zinc-950 border-t border-border/40 p-3 flex gap-2 overflow-x-auto pb-2.5 scrollbar-thin">
                          {images.map((img, i) => (
                            <button
                              key={i}
                              onClick={() => setImageIndex(i)}
                              className={cn(
                                "relative w-20 h-14 rounded-lg overflow-hidden border transition-all flex-shrink-0",
                                i === imageIndex
                                  ? "border-primary ring-1 ring-primary shadow-sm"
                                  : "border-border/60 opacity-60 hover:opacity-100"
                              )}
                            >
                              <Image
                                src={img}
                                alt={imageTitles?.[i] || title}
                                fill
                                className="object-cover"
                              />
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Grid details (Overview, Achievements, etc.) below the document reader */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 w-full mt-4">

                  {/* Left Column - Text details */}
                  <div className="lg:col-span-7 space-y-8">

                    {/* OVERVIEW */}
                    <div className="space-y-3">
                      <h4 className="text-xs font-bold uppercase tracking-widest text-primary">
                        Overview
                      </h4>
                      <div className="border-l-2 border-primary bg-primary/5 dark:bg-primary/2 p-5 rounded-r-2xl text-foreground/80 leading-relaxed text-sm sm:text-base">
                        {summary}
                      </div>
                    </div>

                    {/* KEY POINTS */}
                    {allKeyPoints.length > 0 && (
                      <div className="space-y-4">
                        <h4 className="text-xs font-bold uppercase tracking-widest text-primary">
                          Key Achievements & Details
                        </h4>

                        <ul className="grid grid-cols-1 gap-3">
                          {allKeyPoints.map((point, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-3.5 text-sm text-foreground/85 leading-relaxed bg-background/20 dark:bg-card/10 border border-border/40 rounded-2xl p-4 hover:border-primary/30 hover:bg-background/30 transition-all shadow-sm"
                            >
                              <CheckCircle2 size={16} className="text-primary mt-0.5 flex-shrink-0" />
                              <span>
                                {typeof point === "string"
                                  ? point
                                  : point.title}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* VOLUNTEERING */}
                    {volunteering.length > 0 && (
                      <NestedAccordionSection
                        title="Volunteering Details"
                        items={volunteering.map((v) => ({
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

                    {/* ACHIEVEMENTS */}
                    {category === "education" && achievements.length > 0 && (
                      <NestedAccordionSection
                        title="Academic & Competition Achievements"
                        items={achievements.map((a: AchievementItem) => ({
                          id: a.id,
                          title: a.title,
                          subtitle: `${a.category} • ${a.date}`,
                          description: a.description,
                          details: a.details,
                          tags: a.tags,
                        }))}
                        variant="achievements"
                      />
                    )}

                  </div>

                  {/* Right Column - Secondary information & attachments */}
                  <div className="lg:col-span-5 space-y-8">

                    {/* Supporting Documents */}
                    {supportingDocuments.length > 0 && (
                      <div className="space-y-3">
                        <h4 className="text-xs font-bold uppercase tracking-widest text-primary">
                          Supporting Attachments
                        </h4>
                        <SupportingDocuments documents={supportingDocuments} />
                      </div>
                    )}

                    {/* Skills & Domain tags */}
                    <div className="space-y-4">
                      {tags.length > 0 && (
                        <div className="space-y-3">
                          <h4 className="text-xs font-bold uppercase tracking-widest text-primary">
                            Domain Skills
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {tags.map((tag) => (
                              <span
                                key={tag}
                                className="px-3 py-1 rounded-xl bg-primary/10 border border-primary/20 text-primary text-xs font-semibold"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {skills.length > 0 && (
                        <SkillsSection
                          skills={skills}
                          certificationTitle={title}
                        />
                      )}
                    </div>

                    {/* Dedicated Detail Link */}
                    {(detailLink || (category && id)) && (
                      <div className="flex justify-end pt-6 border-t border-border/40">
                        <a
                          href={detailLink || `/${category}/${id}`}
                          target={
                            detailLink?.startsWith("http")
                              ? "_blank"
                              : "_self"
                          }
                          className="inline-flex items-center justify-center gap-2 w-full rounded-xl bg-primary/10 hover:bg-primary hover:text-primary-foreground border border-primary/20 hover:border-primary text-primary px-5 py-3 text-sm font-semibold transition-all group/btn"
                        >
                          <span>Open Dedicated Page</span>
                          <ArrowRight size={16} className="transition-transform duration-300 group-hover/btn:translate-x-1" />
                        </a>
                      </div>
                    )}

                  </div>

                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* FULLSCREEN VIEWER */}
      {viewerOpen && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center"
          onClick={() => setViewerOpen(false)}
        >

          <Image
            src={images[imageIndex]}
            alt="preview"
            width={1600}
            height={1000}
            className="object-contain max-h-[90vh]"
          />

          {/* NEW: FULLSCREEN CAPTION */}
          {imageTitles?.[imageIndex] && (
            <div className="absolute bottom-10 left-10 bg-black/60 backdrop-blur p-4 rounded-lg text-white max-w-md">
              <p className="font-semibold text-lg">
                {imageTitles[imageIndex]}
              </p>
              {subtitle && (
                <p className="text-sm opacity-80">
                  {subtitle}
                </p>
              )}
            </div>
          )}

          <button
            className="absolute top-6 right-6
            bg-black/40 border border-white/20
            backdrop-blur p-2 rounded-full"
            onClick={() => setViewerOpen(false)}
          >
            <X size={24} color="white" />
          </button>

          {images.length > 1 && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  prevImage();
                }}
                className="absolute left-6
                bg-black/40 border border-white/20
                backdrop-blur p-3 rounded-full"
              >
                <ChevronLeft size={28} color="white" />
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  nextImage();
                }}
                className="absolute right-6
                bg-black/40 border border-white/20
                backdrop-blur p-3 rounded-full"
              >
                <ChevronRight size={28} color="white" />
              </button>
            </>
          )}

        </div>
      )}
    </>
  );
}