import Link from 'next/link'
import { use } from 'react'
import { DetailArticle } from '@/components/detail-article'
import { allProjects } from '@/data/projects'
import { buildDetailPropsForRoute } from '@/lib/detail-article-builder'
import type { Metadata } from 'next'

export async function generateStaticParams() {
  return allProjects.map((p) => ({ id: p.id }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>
}): Promise<Metadata> {
  const { id } = await params
  const project = allProjects.find((p) => p.id === id)
  return {
    title: project
      ? `${project.title} | Farell Elghifari Putratama`
      : 'Project | Farell Elghifari Putratama',
    description: project?.summary || 'Project case study detail page',
  }
}

export default function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const props = buildDetailPropsForRoute(`/projects/${id}`)

  if (!props) {
    return (
      <div className="f-ink flex min-h-screen flex-col items-center justify-center px-5">
        <div className="w-full max-w-md rounded-[26px] bg-white dark:bg-[#18181B] p-10 text-center space-y-5 shadow-sm">
          <h1 className="font-[family-name:var(--font-display)] text-2xl font-semibold text-foreground">
            Project not found
          </h1>
          <Link
            href="/projects"
            className="inline-flex min-h-[44px] items-center rounded-full bg-[#0F0F10] text-[#F3F1EC] dark:bg-[#F3F1EC] dark:text-[#0F0F10] px-6 text-sm font-semibold"
          >
            Back to Projects
          </Link>
        </div>
      </div>
    )
  }

  return <DetailArticle {...props} />
}
