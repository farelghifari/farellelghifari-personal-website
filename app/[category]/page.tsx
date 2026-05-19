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

      <section className="px-4 py-32 md:px-6">
        <div className="mx-auto max-w-4xl">

          <div className="mb-8 space-y-4 animate-fade-in-up">

            <div className="flex items-center gap-3">
              <h1 className="text-5xl md:text-6xl font-black text-foreground text-balance tracking-tight">
                {title}
              </h1>

              {isPlaceholder && (
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary">
                  Skeleton Draft
                </span>
              )}
            </div>

            <p className="max-w-2xl text-lg text-foreground/75 md:text-xl leading-relaxed">
              {description}
            </p>

            <p className="text-xs text-foreground/50 font-bold uppercase tracking-wider">
              {searchQuery ? `${totalFilteredCount} matching` : `${items.length} total`} item{items.length !== 1 ? 's' : ''}
            </p>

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
                className="w-full pl-11 pr-10 py-3.5 rounded-2xl border border-border/60 bg-card/30 backdrop-blur-xl text-foreground placeholder:text-foreground/45 text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/25 shadow-sm transition-all"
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
                        "w-full text-left transition-all duration-300 rounded-2xl p-5 border shadow-sm",
                        (searchQuery || expandedCategories[groupName])
                          ? "bg-primary/5 border-primary/25 shadow-md shadow-primary/3"
                          : "bg-card/40 hover:bg-card/60 backdrop-blur-xl border-border/80 hover:border-primary/30 hover:shadow-md hover:shadow-primary/5"
                      )}
                    >

                      <div className="flex flex-col gap-2">

                        <div className="flex items-center justify-between">

                          <h2 className="text-xl sm:text-2xl font-black text-foreground tracking-tight">
                            {groupName}
                          </h2>

                          {!searchQuery && (
                            <div className={cn(
                              "flex items-center justify-center w-8 h-8 rounded-full border border-border/60 bg-background/50 text-foreground/50 shadow-sm transition-all duration-300",
                              expandedCategories[groupName] && "bg-primary text-primary-foreground border-primary rotate-180"
                            )}>
                              <svg width="16" height="16" viewBox="0 0 24 24"
                                fill="none" stroke="currentColor" strokeWidth="2.5"
                                className="transition-transform duration-300">
                                <polyline points="6 9 12 15 18 9"></polyline>
                              </svg>
                            </div>
                          )}

                        </div>

                        <div className="flex flex-col gap-1.5">

                          <span className="text-xs sm:text-sm font-semibold text-primary/90 italic">
                            {groupDescriptions[groupName] || "Professional credentials in this field."}
                          </span>

                          <span className="text-xs text-foreground/50 font-bold uppercase tracking-wider">
                            {groupItems?.length || 0} credential{groupItems?.length !== 1 ? 's' : ''}
                          </span>

                        </div>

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
                <div className="text-center py-16 border border-dashed border-border/80 rounded-2xl bg-card/20 backdrop-blur-xl animate-fade-in-up">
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
                <div className="text-center py-16 border border-dashed border-border/80 rounded-2xl bg-card/20 backdrop-blur-xl animate-fade-in-up">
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