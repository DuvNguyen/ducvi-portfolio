import Link from 'next/link'
import { getProjectWriteupSlugs } from '@/lib/project-writeups'
import { notFound, redirect } from 'next/navigation'
import { alternates, requireLocale, siteUrl } from '@/i18n/metadata'
import { localePath } from '@/i18n/routing'
import { MarkdownRenderer } from '@/components/MarkdownRenderer'
import { getArticleHeadings } from '@/lib/article-headings'
import { hasVietnameseProjectCopy } from '@/lib/vietnamese-projects'
import type { Metadata } from 'next'
import { getPosts, getProjectBySlug, getProjects, getProfile } from '@/lib/data'
import { ProjectDetailsView } from '@/components/ProjectDetailsView'
import { MinimalFooter } from '@/components/MinimalFooter'

interface PageProps {
  params: Promise<{ slug: string; locale: string }>
}

export async function generateStaticParams({ params }: { params: { locale: string } }) {
  const locale = requireLocale(params.locale)
  const projects = await getProjects()
  return projects.filter((p) => locale === 'en' || p.hasVietnameseCaseStudy).map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug, locale: requested } = await params
  const locale = requireLocale(requested)
  const project = await getProjectBySlug(slug, locale)

  if (!project) {
    return {
      title: 'Project Not Found | Vi Nguyen (duvnguyen) Portfolio',
    }
  }

  const path = `/projects/${slug}`
  const pageUrl = new URL(localePath(path, locale), siteUrl).href
  const pageTitle = locale === 'vi' ? `Phân tích dự án ${project.title}` : `${project.title}: Case Study`
  const description = project.subtitle

  return {
    title: pageTitle,
    description,
    keywords: [
      'duvnguyen',
      'vi nguyen',
      'Nguyễn Đức Vĩ',
      'Nguyen Duc Vi',
      project.title,
      `${project.title} vi nguyen`,
      `${project.title} duvnguyen`,
      ...project.toolsUsed,
      'software engineer case study',
      'backend architecture',
    ],
    alternates: alternates(path, locale, project.hasVietnameseCaseStudy ? localePath(path, locale === 'en' ? 'vi' : 'en') : undefined),
    openGraph: {
      title: `${project.title} | Vi Nguyen (duvnguyen)`,
      description,
      url: pageUrl,
      type: 'article',
      locale: locale === 'vi' ? 'vi_VN' : 'en_US',
      images: project.imageUrl
        ? [
            {
              url: project.imageUrl.startsWith('http') ? project.imageUrl : `${siteUrl}${project.imageUrl}`,
              alt: project.title,
            },
          ]
        : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${project.title} | Vi Nguyen (duvnguyen)`,
      description,
      creator: '@DuvNguyen',
      images: project.imageUrl
        ? [project.imageUrl.startsWith('http') ? project.imageUrl : `${siteUrl}${project.imageUrl}`]
        : undefined,
    },
  }
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug, locale: requested } = await params
  const locale = requireLocale(requested)
  const writeupSlugs = getProjectWriteupSlugs(slug)
  const [project, profile, allProjects, posts] = await Promise.all([
    getProjectBySlug(slug, locale),
    getProfile(locale),
    getProjects(locale),
    writeupSlugs.length ? getPosts(locale) : [],
  ])

  if (!project) {
    notFound()
  }

  if (locale === 'vi' && !project.hasVietnameseCaseStudy) redirect(`/projects/${slug}`)

  const writeups = posts.filter((post) => writeupSlugs.includes(post.slug))
  const { caseStudyVi, ...projectView } = project
  const legacyTranslation = locale === 'vi' && !hasVietnameseProjectCopy(slug) ? caseStudyVi : undefined

  // Calculate next project in order
  const currentIndex = allProjects.findIndex((p) => p.slug === slug)
  const nextProject =
    currentIndex >= 0 && currentIndex < allProjects.length - 1
      ? allProjects[currentIndex + 1]
      : allProjects[0]

  const projectJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: project.title,
    description: project.subtitle,
    url: new URL(localePath(`/projects/${slug}`, locale), siteUrl).href,
    inLanguage: locale,
    image: project.imageUrl
      ? project.imageUrl.startsWith('http')
        ? project.imageUrl
        : `${siteUrl}${project.imageUrl}`
      : undefined,
    author: {
      '@type': 'Person',
      name: 'Vi Nguyen',
      alternateName: 'vinguyen',
      url: siteUrl,
    },
    about: project.toolsUsed,
  }

  return (
    <main className="flex flex-col min-h-screen bg-canvas">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectJsonLd) }}
      />
      <ProjectDetailsView
        project={projectView}
        overviewContent={legacyTranslation && (
          <MarkdownRenderer content={legacyTranslation} headings={getArticleHeadings(legacyTranslation)} />
        )}
        nextProject={nextProject && nextProject.slug !== project.slug ? nextProject : undefined}
      />
      {writeups.length > 0 && (
        <section className="mx-auto w-full max-w-[1200px] px-4 py-10 sm:px-6 md:px-8" aria-labelledby="project-writeups">
          <h2 id="project-writeups" className="mb-4 text-xl font-semibold">
            {locale === 'vi' ? 'Bài viết về dự án' : 'Write-ups from this project'}
          </h2>
          <ul className="space-y-3">
            {writeups.map((post) => (
              <li key={post.slug}>
                <Link href={localePath(`/blog/${post.slug}`, post.locale ?? 'en')} className="underline underline-offset-4">
                  {post.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
      <MinimalFooter profile={profile} locale={locale} />
    </main>
  )
}
