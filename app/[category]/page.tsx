'use client'

import { getCategoryItems, type IPortfolioData, type ICertification } from '@/data/portfolio'
import { getSkeletonData } from '@/data/skeleton-data'
import { cn } from '@/lib/utils'
import Link from 'next/link'

import { useEffect, useState, useRef } from 'react'
import { AccordionItem } from '@/components/accordion-item'
import { scrollLockToElement } from "@/lib/scroll-lock"
import { Search, X } from 'lucide-react'

const categoryTitles: { [key: string]: string } = {
  education: 'Education',
  experience: 'Experience',
  organization: 'Organizations',
  certification: 'Certifications',
  volunteering: 'Volunteering',
  achievement: 'Achievements',
}

const categoryDescriptions: { [key: string]: string } = {
  education: 'Academic background and learning journey',
  experience: 'Professional roles and responsibilities',
  organization: 'Community involvement and leadership',
  certification: 'Certifications supporting multidisciplinary development across engineering, energy systems, operations, and technology',
  volunteering: 'Community service and mentorship',
  achievement: 'Awards and recognitions',
}

const groupDescriptions: Record<string, string> = {
  'Engineering & Energy Systems': 'Technical understanding of energy infrastructure and engineering systems.',
  'Safety, Quality & Compliance': 'Commitment to industry standards, safety protocols, and quality assurance.',
  'Project, Supply Chain & Operations': 'Strategic management of resources and operational excellence.',
  'Digital & Technical Tools': 'Proficiency in industry-leading software and digital transformation tools.',
  'Language & Communication': 'Global professional communication and linguistic capabilities.',
  'Others': 'Additional specialized certifications and professional development.'
}

const manualLogos: Record<string, { logoLembaga: string, skillsLogos: string[] }> = {
  "Basic–Intermediate Piping Stress Analysis (CAESAR II & Pipe Data Pro)": {
    logoLembaga: "/logos/goto.png",
    skillsLogos: [
      "/logos/caesar-ii-icon.png",
      "/logos/pipedata-icon.png",
      "/logos/stress-icon.png"
    ]
  }
};

export default function CategoryPage({ params }: { params: Promise<{ category: string }> }) {

  const [category, setCategory] = useState<string>('')
  const [items, setItems] = useState<any[]>([])
  const [title, setTitle] = useState<string>('')
  const [description, setDescription] = useState<string>('')
  const [isPlaceholder, setIsPlaceholder] = useState<boolean>(false)
  const [searchQuery, setSearchQuery] = useState<string>('')

  const [groupedItems, setGroupedItems] = useState<Record<string, any[]>>({})
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({})
  const [openId, setOpenId] = useState<string | null>(null)

  const groupRefs = useRef<Record<string, HTMLDivElement | null>>({})

  useEffect(() => {
    params.then(({ category }) => {
      if (category === 'links' || category === 'contact' || category === 'projects') {
        window.location.href = `/${category}`
        return
      }

      setCategory(category)

      const categoryKey = category as keyof Omit<IPortfolioData, 'profile'>
      let categoryItems = getCategoryItems(categoryKey)

      const categoryTitle = categoryTitles[categoryKey] || categoryKey
      const categoryDescription = categoryDescriptions[categoryKey] || ''

      const isEmpty = categoryItems.length === 0
      if (isEmpty) {
        categoryItems = getSkeletonData(categoryKey) as any
      }

      setTitle(categoryTitle)
      setDescription(categoryDescription)
      setItems(categoryItems)
      setIsPlaceholder(isEmpty)

      if (category === 'certification' && !isEmpty) {

        const groups: Record<string, any[]> = {}

        const groupOrder = [
          'Engineering & Energy Systems',
          'Safety, Quality & Compliance',
          'Project, Supply Chain & Operations',
          'Digital & Technical Tools',
          'Language & Communication',
          'Others'
        ]

        categoryItems.forEach((item: any) => {
          const groupName = (item as ICertification).group || 'Others'
          if (!groups[groupName]) groups[groupName] = []
          groups[groupName].push(item)
        })

        const sorted: Record<string, any[]> = {}

        groupOrder.forEach((g) => {
          if (groups[g]) sorted[g] = groups[g]
        })

        Object.keys(groups).forEach((g) => {
          if (!sorted[g]) sorted[g] = groups[g]
        })

        setGroupedItems(sorted)

        const initialExpanded: Record<string, boolean> = {}
        Object.keys(sorted).forEach((group) => {
          initialExpanded[group] = false
        })

        setExpandedCategories(initialExpanded)
      }
    })
  }, [params])

  const handleCategoryToggle = (groupName: string) => {
    const willOpen = !expandedCategories[groupName]
    const newState: Record<string, boolean> = {}

    Object.keys(groupedItems).forEach(group => {
      newState[group] = group === groupName && willOpen
    })

    setExpandedCategories(newState)
    setOpenId(null)

    if (willOpen) {
      setTimeout(() => {
        const el = groupRefs.current[groupName]
        if (el) scrollLockToElement(el)
      }, 120)
    }
  }

  // Filter logic
  const getFilteredItems = (allItems: any[]) => {
    if (!searchQuery) return allItems
    const query = searchQuery.toLowerCase().trim()
    return allItems.filter(item => {
      const matchTitle = (item.title || item.school || item.company || item.organization || item.name || '').toLowerCase().includes(query)
      const matchSubtitle = (item.subtitle || item.degree || item.field || item.issuer || item.position || item.role || '').toLowerCase().includes(query)
      const matchSummary = (item.description || item.summary || '').toLowerCase().includes(query)
      const matchTags = (item.tags || []).some((tag: string) => tag.toLowerCase().includes(query))
      const matchKeyPoints = [
        ...(item.details || []),
        ...(item.responsibilities || []),
        ...(item.achievements || [])
      ].some(p => {
        const text = typeof p === 'string' ? p : (p.title || '')
        return text.toLowerCase().includes(query)
      })

      return matchTitle || matchSubtitle || matchSummary || matchTags || matchKeyPoints
    })
  }

  const getFilteredGroupedItems = () => {
    if (!searchQuery) return groupedItems
    const filtered: Record<string, any[]> = {}
    Object.entries(groupedItems).forEach(([groupName, groupItems]) => {
      const matched = getFilteredItems(groupItems)
      if (matched.length > 0) {
        filtered[groupName] = matched
      }
    })
    return filtered
  }

  const filteredGrouped = getFilteredGroupedItems()
  const filteredSingleItems = getFilteredItems(items)

  const totalFilteredCount = category === 'certification'
    ? Object.values(filteredGrouped).reduce((acc, curr) => acc + curr.length, 0)
    : filteredSingleItems.length

  return (
    <div className="relative overflow-hidden min-h-[calc(100vh-80px)]">

      <section className="px-4 pt-22 pb-16 sm:py-32 md:px-6">
        <div className="mx-auto max-w-4xl">

          <div className="mb-6 sm:mb-8 space-y-3.5 sm:space-y-5 animate-fade-in-up">

            <div className="flex flex-nowrap sm:flex-wrap items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar pb-0.5">
              {[
                { key: 'education', label: 'Education' },
                { key: 'experience', label: 'Experience' },
                { key: 'organization', label: 'Organizations' },
                { key: 'certification', label: 'Certifications' },
                { key: 'achievement', label: 'Achievements' },
                { key: 'volunteering', label: 'Volunteering' },
              ].map((tab) => {
                const active = category === tab.key
                return (
                  <Link
                    key={tab.key}
                    href={`/${tab.key}`}
                    className={cn(
                      'shrink-0 rounded-full px-3 sm:px-3.5 py-1.5 font-mono text-[10.5px] sm:text-[11.5px] transition-colors',
                      active
                        ? 'bg-[#2236F0] text-[#F3F1EC] dark:bg-[#C9CEFF] dark:text-[#0F0F10]'
                        : 'bg-white text-[#5E5B55] hover:text-[#0F0F10] dark:bg-[#18181B] dark:text-[#A9A7A1] dark:hover:text-[#F3F1EC]'
                    )}
                  >
                    {tab.label}
                  </Link>
                )
              })}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <h1 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl md:text-6xl font-semibold text-foreground text-balance tracking-[-0.03em]">
                {title}
              </h1>

              {isPlaceholder && (
                <span className="font-mono text-[11px] px-3 py-1 rounded-full bg-[#2236F0]/10 text-[#2236F0] dark:bg-[#C9CEFF]/15 dark:text-[#C9CEFF]">
                  Draft
                </span>
              )}
            </div>

            <p className="max-w-2xl text-lg text-[#5E5B55] dark:text-[#A9A7A1] md:text-xl leading-relaxed">
              {description}
            </p>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="font-mono text-[11.5px] text-[#5E5B55] dark:text-[#A9A7A1] uppercase tracking-[0.04em]">
                {searchQuery ? `${totalFilteredCount} matching` : `${items.length} total`} item{items.length !== 1 ? 's' : ''}
              </p>
              {category === 'certification' && Object.keys(filteredGrouped).length > 0 && !searchQuery && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const next: Record<string, boolean> = {}
                      Object.keys(groupedItems).forEach((k) => { next[k] = true })
                      setExpandedCategories(next)
                    }}
                    className="rounded-full bg-white dark:bg-[#18181B] px-3 py-1 font-mono text-[11px] hover:bg-[#E7E3DA] dark:hover:bg-[#1E1E22] transition-colors cursor-pointer"
                  >
                    Expand all
                  </button>
                  <button
                    type="button"
                    onClick={() => setExpandedCategories({})}
                    className="rounded-full bg-white dark:bg-[#18181B] px-3 py-1 font-mono text-[11px] hover:bg-[#E7E3DA] dark:hover:bg-[#1E1E22] transition-colors cursor-pointer"
                  >
                    Collapse all
                  </button>
                </div>
              )}
            </div>

          </div>

          {/* SEARCH & FILTER BAR */}
          <div className="mb-10 space-y-4 animate-fade-in-up" style={{ animationDelay: '100ms' }}>
            <div className="relative flex items-center">
              <span className="absolute left-4 text-foreground/40">
                <Search size={18} />
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={`Search ${title.toLowerCase()} by skill, company, title, or keyword...`}
                className="w-full pl-11 pr-10 py-3.5 rounded-full bg-white dark:bg-[#18181B] text-foreground placeholder:text-[#5E5B55]/70 dark:placeholder:text-[#A9A7A1]/60 text-sm focus:outline-none focus:ring-2 focus:ring-[#2236F0] dark:focus:ring-[#C9CEFF] transition-shadow"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 text-foreground/45 hover:text-foreground transition-colors"
                >
                  <X size={16} />
                </button>
              )}
            </div>
            {searchQuery && (
              <div className="flex items-center justify-between text-xs text-foreground/50 px-1 animate-fade-in-up">
                <span>
                  Found {totalFilteredCount} matching item(s) for &ldquo;{searchQuery}&rdquo;
                </span>
                <button
                  onClick={() => setSearchQuery('')}
                  className="font-bold text-primary hover:underline transition-all"
                >
                  Reset Filter
                </button>
              </div>
            )}
          </div>

          <div className="space-y-6">

            {category === 'certification' ? (
              Object.keys(filteredGrouped).length > 0 ? (
                Object.entries(filteredGrouped).map(([groupName, groupItems], index) => (

                  <div
                    key={groupName}
                    ref={(el) => { groupRefs.current[groupName] = el }}
                    className="space-y-4 first:pt-0 animate-fade-in-up"
                    style={{ animationDelay: `${(index + 1) * 80}ms` }}
                  >

                    <button
                      onClick={() => handleCategoryToggle(groupName)}
                      className={cn(
                        "w-full text-left transition-colors duration-200 rounded-[20px] sm:rounded-[24px] p-4 sm:p-6 cursor-pointer",
                        (searchQuery || expandedCategories[groupName])
                          ? "bg-[#E8EBFF] dark:bg-[#1E1E22] ring-1 ring-[#2236F0]/30 dark:ring-[#C9CEFF]/25"
                          : "bg-white hover:bg-[#FAF9F6] dark:bg-[#18181B] dark:hover:bg-[#1E1E22]"
                      )}
                    >

                      <div className="flex items-center justify-between gap-3">
                        <div className="space-y-1 min-w-0">
                          <h2 className="font-[family-name:var(--font-display)] text-[17px] sm:text-2xl font-semibold text-foreground tracking-[-0.02em] leading-snug">
                            {groupName}
                          </h2>
                          <p className="text-[12px] sm:text-sm text-[#5E5B55] dark:text-[#A9A7A1] line-clamp-2 sm:line-clamp-none">
                            {groupDescriptions[groupName] || "Professional credentials in this field."}
                          </p>
                          <span className="inline-block font-mono text-[10px] sm:text-[11px] text-[#2236F0] dark:text-[#C9CEFF] uppercase tracking-[0.04em] pt-0.5">
                            {groupItems?.length || 0} credential{groupItems?.length !== 1 ? 's' : ''}
                          </span>
                        </div>

                        {!searchQuery && (
                          <div className={cn(
                            "flex shrink-0 items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#F3F1EC] dark:bg-[#0F0F10] text-[#5E5B55] dark:text-[#A9A7A1] transition-all duration-200",
                            expandedCategories[groupName] && "bg-[#2236F0] text-white dark:bg-[#C9CEFF] dark:text-[#0F0F10] rotate-180"
                          )}>
                            <svg width="15" height="15" viewBox="0 0 24 24"
                              fill="none" stroke="currentColor" strokeWidth="2.5">
                              <polyline points="6 9 12 15 18 9"></polyline>
                            </svg>
                          </div>
                        )}
                      </div>

                    </button>

                    {(searchQuery || expandedCategories[groupName]) && (

                      <div className="space-y-4 pt-1">

                        {groupItems.map((item: any, itemIdx: number) => {

                          const itemId = item.id ?? `cert-${itemIdx}`
                          const manualData = manualLogos[item.title]

                          return (

                            <div
                              key={itemId}
                              className="animate-fade-in-up"
                              style={{ animationDelay: `${itemIdx * 50}ms` }}
                            >

                              <AccordionItem
                                {...item}
                                id={itemId}
                                title={item.title || item.name}
                                subtitle={item.issuer}
                                summary={item.description || item.summary}
                                startDate={item.issueDate}
                                endDate={item.expirationDate}
                                logo={manualData?.logoLembaga || item.logo || item.image || item.issuerLogo}
                                skills={manualData?.skillsLogos || item.skills}
                                isOpen={openId === itemId}
                                onToggle={() =>
                                  setOpenId(openId === itemId ? null : itemId)
                                }
                                category={category}
                              />

                            </div>
                          )
                        })}

                      </div>

                    )}

                  </div>

                ))
              ) : (
                <div className="text-center py-16 rounded-[24px] bg-white dark:bg-[#18181B] animate-fade-in">
                  <p className="text-foreground/50 text-sm font-medium">No certifications match &ldquo;{searchQuery}&rdquo;</p>
                  <p className="text-foreground/40 text-xs mt-1">Try searching for other words like &ldquo;Safety&rdquo;, &ldquo;Piping&rdquo;, or &ldquo;ISO&rdquo;.</p>
                  <button
                    onClick={() => setSearchQuery('')}
                    className="mt-4 px-4 py-2 text-xs font-semibold rounded-xl bg-primary/10 border border-primary/20 text-primary hover:bg-primary/20 transition-all"
                  >
                    Clear Search Filter
                  </button>
                </div>
              )

            ) : (
              filteredSingleItems.length > 0 ? (
                filteredSingleItems.map((item: any, index: number) => {

                  const itemId = item.id ?? `${category}-${index}`

                  return (

                    <div
                      key={itemId}
                      className="animate-fade-in-up"
                      style={{ animationDelay: `${(index + 1) * 80}ms` }}
                    >

                      <AccordionItem
                        {...item}
                        id={itemId}
                        title={item.title || item.school || item.company || item.organization || item.name}
                        subtitle={item.subtitle || item.degree || item.field || item.issuer || item.position || item.role}
                        summary={item.description || item.summary}
                        startDate={item.startDate || item.issueDate}
                        endDate={item.endDate || item.expirationDate}
                        isOpen={openId === itemId}
                        onToggle={() =>
                          setOpenId(openId === itemId ? null : itemId)
                        }
                        category={category}
                      />

                    </div>

                  )
                })
              ) : (
                <div className="text-center py-16 rounded-[24px] bg-white dark:bg-[#18181B] animate-fade-in">
                  <p className="text-foreground/50 text-sm font-medium">No items match &ldquo;{searchQuery}&rdquo;</p>
                  <p className="text-foreground/40 text-xs mt-1">Try searching for other keywords like skills, companies, or roles.</p>
                  <button
                    onClick={() => setSearchQuery('')}
                    className="mt-4 px-4 py-2 text-xs font-semibold rounded-xl bg-primary/10 border border-primary/20 text-primary hover:bg-primary/20 transition-all"
                  >
                    Clear Search Filter
                  </button>
                </div>
              )
            )}

          </div>
        </div>
      </section>
    </div>
  )
}