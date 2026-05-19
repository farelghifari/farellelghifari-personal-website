'use client'

import React, { useState } from 'react'
import { ChevronDown, Star, Milestone } from 'lucide-react'
import { cn } from '@/lib/utils'

interface NestedItem {
  id: string
  title: string
  subtitle?: string
  description: string
  details?: string[]
  tags?: string[]
}

interface NestedAccordionSectionProps {
  title: string
  items: NestedItem[]
  variant?: 'volunteering' | 'achievements'
}

export function NestedAccordionSection({
  title,
  items,
  variant = 'volunteering',
}: NestedAccordionSectionProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null)

  if (items.length === 0) return null

  const bgColor =
    variant === 'volunteering'
      ? 'bg-accent/5 border-accent/20 dark:border-accent/10 hover:border-accent/30'
      : 'bg-primary/5 border-primary/20 dark:border-primary/10 hover:border-primary/30'
  const titleColor = variant === 'volunteering' ? 'text-accent' : 'text-primary'
  const iconColor = variant === 'volunteering' ? 'text-accent' : 'text-primary'
  const ringColor = variant === 'volunteering' ? 'ring-accent/30 border-accent/40' : 'ring-primary/30 border-primary/40'

  return (
    <div className="border-t border-border/40 pt-6 mt-6">
      <h4 className="text-xs font-bold uppercase tracking-widest text-primary mb-4">{title}</h4>
      <div className="space-y-3">
        {items.map((item, index) => {
          const isExpanded = expandedId === item.id;
          return (
            <div
              key={`${item.id ?? item.title}-${index}`}
              onClick={() => setExpandedId(isExpanded ? null : item.id)}
              className={cn(
                'rounded-2xl border p-4 transition-all duration-300 cursor-pointer shadow-sm select-none',
                bgColor,
                isExpanded 
                  ? cn('ring-2 ring-offset-0 bg-background/50 dark:bg-card/25 shadow-md', ringColor)
                  : 'bg-background/20 dark:bg-card/5 hover:scale-[1.015] hover:-translate-y-0.5 hover:shadow-md hover:border-primary/30 dark:hover:border-primary/20 active:scale-[0.995]'
              )}
            >
              <button
                type="button"
                className="w-full text-left focus:outline-none"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      {variant === 'volunteering' ? (
                        <Milestone size={16} className={cn("flex-shrink-0", iconColor)} />
                      ) : (
                        <Star size={16} className={cn("flex-shrink-0", iconColor)} />
                      )}
                      <p className={cn('font-bold text-sm sm:text-base tracking-tight', titleColor)}>
                        {item.title}
                      </p>
                    </div>
                    {item.subtitle && (
                      <p className="text-xs text-foreground/70 mt-1 font-medium pl-6">
                        {item.subtitle}
                      </p>
                    )}
                  </div>
                  <ChevronDown
                    size={16}
                    className={cn(
                      'text-foreground/50 flex-shrink-0 transition-transform duration-300 mt-1',
                      isExpanded && 'rotate-180 text-primary'
                    )}
                  />
                </div>
              </button>

              {isExpanded && (
                <div className="mt-4 pt-4 border-t border-border/40 space-y-3 pl-6 animate-fade-in">
                  {item.description && (
                    <p className="text-sm text-foreground/80 leading-relaxed">
                      {item.description}
                    </p>
                  )}

                  {item.details && item.details.length > 0 && (
                    <ul className="space-y-2 pt-1">
                      {item.details.map((detail, idx) => (
                        <li
                          key={`${item.id}-detail-${idx}`}
                          className="text-sm text-foreground/75 flex gap-2"
                        >
                          <span className={cn('flex-shrink-0 mt-1 font-bold', iconColor)}>
                            {variant === 'volunteering' ? '•' : '★'}
                          </span>
                          <span className="leading-relaxed">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {item.tags && item.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className={cn(
                            'px-2.5 py-0.5 rounded-lg text-xs font-semibold',
                            variant === 'volunteering'
                              ? 'bg-accent/15 text-accent'
                              : 'bg-primary/15 text-primary'
                          )}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  )
}
