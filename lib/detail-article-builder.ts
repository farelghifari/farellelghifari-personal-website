import {
  getCategoryItems,
  getItemById,
  portfolioData,
} from '@/data/portfolio'
import { allProjects, parseProjectDescription } from '@/data/projects'
import { ODP345_INSTAGRAM_FEED } from '@/components/instagram-feed-card'
import type {
  ArticleInfoRow,
  ArticleNavItem,
  DetailArticleProps,
} from '@/components/detail-article'

const categoryTitles: Record<string, string> = {
  education: 'Education',
  experience: 'Experience',
  organization: 'Organizations',
  certification: 'Certifications',
  volunteering: 'Volunteering',
  achievement: 'Achievements',
}

function getDisplayTitle(item: any): string {
  const raw =
    item?.title ||
    item?.school ||
    item?.position ||
    item?.company ||
    item?.name ||
    item?.organization ||
    'Detail'
  return typeof raw === 'object' ? raw.name || raw.title || 'Detail' : String(raw)
}

function getEntityName(category: string, item: any): string {
  if (category === 'education') return item?.school || ''
  if (category === 'experience') return item?.company || ''
  if (category === 'organization') return item?.name || ''
  if (category === 'certification') return item?.issuer || ''
  if (category === 'volunteering') return item?.organization || ''
  return item?.title || ''
}

function getSubtitle(category: string, item: any): string | undefined {
  if (category === 'education') {
    return [item?.degree, item?.field].filter(Boolean).join(' · ') || undefined
  }
  if (category === 'experience') return String(item?.company || '').replace(/\.$/, '') || undefined
  if (category === 'organization') return item?.role
  if (category === 'certification') return item?.issuer
  if (category === 'volunteering') return item?.role
  return item?.category
}

function getDateLabel(item: any): string | undefined {
  if (item?.startDate) {
    return `${item.startDate} – ${item.endDate || 'Present'}`
  }
  if (item?.issueDate) {
    return item.expirationDate
      ? `${item.issueDate} – ${item.expirationDate}`
      : `Issued ${item.issueDate}`
  }
  if (item?.date) return String(item.date)
  return undefined
}

function stringifyPoint(point: any): string {
  if (typeof point === 'object' && point !== null) {
    return point.title || point.organization || point.description || ''
  }
  return String(point).trim()
}

/**
 * Returns chronological order (oldest -> newest) for timeline categories so:
 * Previous = older item, Next = newer item (e.g., SMAN 1 Semarang -> Diponegoro University).
 */
export function getOrderedCategoryItems(category: string): any[] {
  const raw = [...getCategoryItems(category)]
  if (
    category === 'education' ||
    category === 'experience' ||
    category === 'organization'
  ) {
    return raw.reverse()
  }
  return raw
}

export function buildDetailPropsForRoute(href: string): DetailArticleProps | null {
  const clean = href.split('?')[0].split('#')[0]
  const parts = clean.split('/').filter(Boolean)
  if (parts.length !== 2) return null

  const [category, id] = parts

  // Projects route
  if (category === 'projects') {
    const idx = allProjects.findIndex((p) => p.id === id)
    if (idx < 0) return null
    const project = allProjects[idx]
    const { highlights, extraParagraphs } = parseProjectDescription(
      project.description
    )
    const prev = idx > 0 ? allProjects[idx - 1] : null
    const next = idx < allProjects.length - 1 ? allProjects[idx + 1] : null

    const infoRows: ArticleInfoRow[] = [
      { label: 'Role / Position', value: project.role },
      { label: 'Type', value: project.groupLabel },
      { label: 'Status', value: project.status },
      {
        label: 'Project Index',
        value: `${String(idx + 1).padStart(2, '0')} / ${String(allProjects.length).padStart(2, '0')}`,
      },
    ]

    return {
      backHref: '/projects',
      backLabel: 'Back to Projects',
      categoryEyebrow: `Project · ${String(idx + 1).padStart(2, '0')}`,
      groupLabel: project.groupLabel,
      statusBadge: project.status,
      title: project.title,
      subtitle: project.role,
      entityName: project.entityName,
      logo: project.logo,
      tags: project.tags,
      overview: project.summary,
      overviewLabel: 'Project Overview',
      secondaryParagraphs: extraParagraphs,
      highlightSectionTitle: 'Key Areas & Responsibilities',
      highlights,
      infoRows,
      images: project.images || [],
      imageTitles: project.imageTitles || [],
      mockup:
        project.mockupVariant && project.mockupUrl
          ? {
              variant: project.mockupVariant,
              urlLabel: project.mockupUrl,
              previewImage: project.previewImage,
              title: project.title,
            }
          : undefined,
      instagramFeed:
        project.id === 'web-odp345' ? ODP345_INSTAGRAM_FEED : undefined,
      supportingDocuments: project.supportingDocuments || [],
      supportingDocumentsTitle: 'Supporting Evidence',
      externalUrl: project.externalUrl,
      externalUrlLabel: project.externalUrlLabel || 'Open External Link',
      prevItem: prev
        ? {
            href: `/projects/${prev.id}`,
            title: prev.title,
            subtitle: prev.role,
            logo: prev.logo,
          }
        : null,
      nextItem: next
        ? {
            href: `/projects/${next.id}`,
            title: next.title,
            subtitle: next.role,
            logo: next.logo,
          }
        : null,
    }
  }

  // Experience route (chronological oldest -> newest)
  if (category === 'experience') {
    const ordered = [...portfolioData.experience].reverse()
    const idx = ordered.findIndex((exp) => exp.id === id)
    if (idx < 0) return null
    const exp = ordered[idx]
    const prev = idx > 0 ? ordered[idx - 1] : null
    const next = idx < ordered.length - 1 ? ordered[idx + 1] : null
    const cleanCompany = exp.company.replace(/\.$/, '')
    const dateLabel = `${exp.startDate} – ${exp.endDate || 'Present'}`

    return {
      backHref: '/experience',
      backLabel: 'Back to Experience',
      categoryEyebrow: `Experience · ${String(idx + 1).padStart(2, '0')}`,
      groupLabel: 'Professional Role',
      dateLabel,
      title: exp.position,
      subtitle: cleanCompany,
      entityName: cleanCompany,
      logo: exp.logo,
      secondaryLogo: exp.secondaryLogo,
      tags: exp.tags || [],
      overview: exp.description,
      overviewLabel: 'Role Summary',
      careerProgression: exp.careerProgression || [],
      relatedWebProducts:
        exp.id === 'exp-mandiri'
          ? allProjects
              .filter((p) => p.category === 'digital' && p.mockupVariant && p.mockupUrl)
              .map((p) => ({
                id: p.id,
                title: p.title,
                subtitle: p.summary,
                role: p.role,
                status: p.status,
                variant: p.mockupVariant!,
                urlLabel: p.mockupUrl!,
                previewImage: p.previewImage,
                href: `/projects/${p.id}`,
              }))
          : [],
      instagramFeed:
        exp.id === 'exp-mandiri' ? ODP345_INSTAGRAM_FEED : undefined,
      highlightSectionTitle: 'Key Contributions & Achievements',
      highlights: (exp.achievements || []).map((a) => a.trim()),
      infoRows: [
        { label: 'Company', value: cleanCompany },
        { label: 'Position', value: exp.position },
        { label: 'Timeline', value: dateLabel },
        {
          label: 'Timeline Order',
          value: `${String(idx + 1).padStart(2, '0')} / ${String(ordered.length).padStart(2, '0')}`,
        },
      ],
      images: exp.images || [],
      supportingDocuments: exp.supportingDocuments || [],
      supportingDocumentsTitle: 'Role Documents',
      prevItem: prev
        ? {
            href: `/experience/${prev.id}`,
            title: prev.position,
            subtitle: prev.company.replace(/\.$/, ''),
            logo: prev.logo,
          }
        : null,
      nextItem: next
        ? {
            href: `/experience/${next.id}`,
            title: next.position,
            subtitle: next.company.replace(/\.$/, ''),
            logo: next.logo,
          }
        : null,
    }
  }

  // Generic category route
  const item = getItemById(category, id) as any
  if (!item) return null

  const categoryTitle = categoryTitles[category] || category
  const ordered = getOrderedCategoryItems(category)
  const idx = ordered.findIndex((x) => x.id === item.id)

  const toNavItem = (entry: any | undefined): ArticleNavItem | null => {
    if (!entry) return null
    return {
      href: `/${category}/${entry.id}`,
      title: getDisplayTitle(entry),
      subtitle: getSubtitle(category, entry),
      logo: entry.logo,
    }
  }

  const itemTitle = getDisplayTitle(item)
  const entityName = getEntityName(category, item)
  const subtitle = getSubtitle(category, item)
  const dateLabel = getDateLabel(item)

  const highlights: string[] = [
    ...(Array.isArray(item.details) ? item.details.map(stringifyPoint) : []),
    ...(Array.isArray(item.responsibilities)
      ? item.responsibilities.map(stringifyPoint)
      : []),
    ...(Array.isArray(item.impact) ? item.impact.map(stringifyPoint) : []),
    ...(category !== 'education' && Array.isArray(item.achievements)
      ? item.achievements.map(stringifyPoint)
      : []),
  ].filter(Boolean)

  const highlightTitle =
    category === 'organization'
      ? 'Key Responsibilities'
      : category === 'volunteering'
        ? 'Community Impact'
        : 'Key Highlights'

  const infoRows: ArticleInfoRow[] = [
    item.degree && { label: 'Degree', value: String(item.degree) },
    item.field && { label: 'Field of Study', value: String(item.field) },
    item.name &&
      category === 'organization' && {
        label: 'Organization',
        value: String(item.name),
      },
    item.role && { label: 'Role', value: String(item.role) },
    item.issuer && { label: 'Issuer', value: String(item.issuer) },
    item.group && { label: 'Category', value: String(item.group) },
    item.credentialId && {
      label: 'Credential ID',
      value: String(item.credentialId),
    },
    item.cause && { label: 'Cause', value: String(item.cause) },
    dateLabel && {
      label: category === 'certification' ? 'Validity' : 'Timeline',
      value: dateLabel,
    },
    item.category && { label: 'Category', value: String(item.category) },
  ].filter(Boolean) as ArticleInfoRow[]

  const volunteeringItems =
    Array.isArray(item.volunteering) && item.volunteering.length > 0
      ? item.volunteering.map((v: any) => ({
          id: v.id,
          title: v.organization,
          subtitle: v.role,
          description: v.description,
          details: v.impact,
          tags: v.tags,
          photos: (Array.isArray(v.images) ? v.images : [])
            .filter(Boolean)
            .map((src: string, i: number) => ({ src, caption: v.imageTitles?.[i] })),
          links: (Array.isArray(v.supportingDocuments) ? v.supportingDocuments : [])
            .filter((d: any) => d.type === 'link' || d.type === 'external')
            .map((d: any) => ({
              id: d.id,
              title: d.title,
              url: d.url,
              source: d.source,
              excerpt: d.excerpt,
              thumbnail: d.thumbnail,
              publishedAt: d.publishedAt,
            })),
        }))
      : []

  const achievementAccordionItems =
    category === 'education' &&
    Array.isArray(item.achievements) &&
    item.achievements.length > 0
      ? item.achievements.map((a: any) => ({
          id: a.id,
          title: a.title,
          subtitle: `${a.category} • ${a.date}`,
          description: a.description,
          details: a.details,
          tags: a.tags,
          photos: (Array.isArray(a.images) ? a.images : [])
            .filter(Boolean)
            .map((src: string, i: number) => ({ src, caption: a.imageTitles?.[i] })),
          links: [
            ...(Array.isArray(a.supportingDocuments) ? a.supportingDocuments : [])
              .filter((d: any) => d.type === 'link' || d.type === 'external')
              .map((d: any) => ({
                id: d.id,
                title: d.title,
                url: d.url,
                source: d.source,
                excerpt: d.excerpt,
                thumbnail: d.thumbnail,
                publishedAt: d.publishedAt,
              })),
            ...(a.externalLink &&
            !(Array.isArray(a.supportingDocuments) ? a.supportingDocuments : []).some(
              (d: any) => d.url === a.externalLink
            )
              ? [{ title: 'Reference', url: a.externalLink }]
              : []),
          ],
        }))
      : []

  return {
    backHref: `/${category}`,
    backLabel: `Back to ${categoryTitle}`,
    categoryEyebrow: categoryTitle,
    groupLabel: item.group || (category === 'certification' ? undefined : categoryTitle),
    dateLabel,
    title: itemTitle,
    subtitle,
    entityName,
    logo: item.logo,
    tags: item.tags || [],
    overview: item.description || '',
    overviewLabel:
      category === 'certification'
        ? 'Program Overview'
        : category === 'education'
          ? 'Academic Overview'
          : 'Overview',
    highlightSectionTitle: highlightTitle,
    highlights,
    skills: item.skills || [],
    infoRows,
    images: item.images || [],
    imageTitles: item.imageTitles || [],
    supportingDocuments: item.supportingDocuments || [],
    externalUrl: item.credentialUrl || item.externalLink,
    externalUrlLabel: item.credentialUrl ? 'Verify Credential' : 'Learn More',
    volunteeringItems,
    achievementAccordionItems,
    defaultExpandedVolunteeringIds: volunteeringItems
      .filter((v: any) => (v.links && v.links.length > 0) || (v.photos && v.photos.length > 0))
      .map((v: any) => v.id),
    defaultExpandedAchievementIds: achievementAccordionItems
      .filter((a: any) => (a.links && a.links.length > 0) || (a.photos && a.photos.length > 0))
      .slice(0, 1)
      .map((a: any) => a.id),
    prevItem: idx > 0 ? toNavItem(ordered[idx - 1]) : null,
    nextItem: idx >= 0 && idx < ordered.length - 1 ? toNavItem(ordered[idx + 1]) : null,
  }
}
