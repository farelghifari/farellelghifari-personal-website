import Link from 'next/link'
import { use } from 'react'
import { DetailArticle } from '@/components/detail-article'
import { getCategoryItems, getItemById, type IPortfolioData } from '@/data/portfolio'
import { buildDetailPropsForRoute } from '@/lib/detail-article-builder'
import type { Metadata } from 'next'

const categoryTitles: Record<string, string> = {
  education: 'Education',
  experience: 'Experience',
  organization: 'Organizations',
  certification: 'Certifications',
  volunteering: 'Volunteering',
  achievement: 'Achievements',
}

export async function generateStaticParams() {
  const categories = [
    'education',
    'experience',
    'organization',
    'certification',
    'volunteering',
    'achievement',
  ]
  const params = []

  for (const category of categories) {
    const categoryKey = category as keyof Omit<IPortfolioData, 'profile'>
    const items = getCategoryItems(categoryKey)
    for (const item of items) {
      params.push({ category, id: item.id })
    }
  }

  return params
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; id: string }>
}): Promise<Metadata> {
  const resolved = await params
  const item = getItemById(resolved.category, resolved.id) as any
  const title =
    item?.title || item?.school || item?.position || item?.company || item?.name || 'Item'
  return {
    title: `${String(title)} | Farell Elghifari Putratama`,
    description: item?.description || 'Portfolio detail page',
  }
}

export default function DetailPage({
  params,
}: {
  params: Promise<{ category: string; id: string }>
}) {
  const { category, id } = use(params)
  const props = buildDetailPropsForRoute(`/${category}/${id}`)
  const categoryTitle = categoryTitles[category] || category

  if (!props) {
    return (
      <div className="f-ink flex min-h-screen flex-col items-center justify-center px-5">
        <div className="w-full max-w-md rounded-[26px] bg-white dark:bg-[#18181B] p-10 text-center space-y-5 shadow-sm">
          <h1 className="font-[family-name:var(--font-display)] text-3xl font-semibold text-foreground">
            Item not found
          </h1>
          <Link
            href={`/${category}`}
            className="inline-flex min-h-[44px] items-center rounded-full bg-[#0F0F10] text-[#F3F1EC] dark:bg-[#F3F1EC] dark:text-[#0F0F10] px-6 text-sm font-semibold"
          >
            Back to {categoryTitle}
          </Link>
        </div>
      </div>
    )
  }

  return <DetailArticle {...props} />
}
