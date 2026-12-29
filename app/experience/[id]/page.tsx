import Link from 'next/link'
import { use } from 'react'
import { DetailArticle } from '@/components/detail-article'
import { portfolioData } from '@/data/portfolio'
import { buildDetailPropsForRoute } from '@/lib/detail-article-builder'
import type { Metadata } from 'next'

export async function generateStaticParams() {
  return portfolioData.experience.map((exp) => ({ id: exp.id }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>
}): Promise<Metadata> {
  const { id } = await params
  const exp = portfolioData.experience.find((e) => e.id === id)
  return {
    title: exp
      ? `${exp.position} — ${exp.company} | Farell Elghifari Putratama`
      : 'Experience | Farell Elghifari Putratama',
    description: exp?.description || 'Professional experience detail page',
  }
}

export default function ExperienceDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const props = buildDetailPropsForRoute(`/experience/${id}`)

  if (!props) {
    return (
      <div className="f-ink flex min-h-screen flex-col items-center justify-center px-5">
        <div className="w-full max-w-md rounded-[26px] bg-white dark:bg-[#18181B] p-10 text-center space-y-5 shadow-sm">
          <p className="font-[family-name:var(--font-display)] text-2xl font-semibold text-foreground">
            Experience not found
          </p>
          <Link
            href="/experience"
            className="inline-flex min-h-[44px] items-center rounded-full bg-[#0F0F10] text-[#F3F1EC] dark:bg-[#F3F1EC] dark:text-[#0F0F10] px-6 text-sm font-semibold"
          >
            Back to Experience
          </Link>
        </div>
      </div>
    )
  }

  return <DetailArticle {...props} />
}
