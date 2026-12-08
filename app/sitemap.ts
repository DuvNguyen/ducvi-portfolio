import type { MetadataRoute } from 'next'
import { getProjects, getPosts } from '@/lib/data'
import { siteUrl } from '@/i18n/metadata'
import { localePath, type Locale } from '@/i18n/routing'

function absolute(path: string) {
  return new URL(path, siteUrl).href
}

function languages(en: string, vi: string) {
  return { languages: { en: absolute(en), vi: absolute(vi), 'x-default': absolute(en) } }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projects, englishPosts, vietnameseFeed] = await Promise.all([getProjects(), getPosts(), getPosts('vi')])
  const vietnamesePosts = vietnameseFeed.filter((post) => post.locale === 'vi')
  const now = new Date()

  const corePages = [
    { path: '/', changeFrequency: 'daily', priority: 1 },
    { path: '/blog', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/about', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/contact', changeFrequency: 'monthly', priority: 0.8 },
  ] as const

  const coreEntries: MetadataRoute.Sitemap = corePages.flatMap(({ path, changeFrequency, priority }) =>
    (['en', 'vi'] as const).map((locale) => ({
      url: absolute(localePath(path, locale)),
      lastModified: now,
      changeFrequency,
      priority,
      alternates: languages(path, localePath(path, 'vi')),
    }))
  )

  const projectEntries: MetadataRoute.Sitemap = projects
    .filter((project) => !project.hidden && project.slug !== 'metrohcmc')
    .flatMap((project) => {
      const en = `/projects/${project.slug}`
      const vi = localePath(en, 'vi')
      const entry = { lastModified: now, changeFrequency: 'weekly' as const, priority: 0.8 }
      if (!project.hasVietnameseCaseStudy) return [{ ...entry, url: absolute(en) }]
      const alternates = languages(en, vi)
      return [en, vi].map((path) => ({ ...entry, url: absolute(path), alternates }))
    })

  const blogEntries: MetadataRoute.Sitemap = [...englishPosts, ...vietnamesePosts].map((post) => {
    const locale: Locale = post.locale ?? 'en'
    const path = localePath(`/blog/${post.slug}`, locale)
    const translation = post.translationSlug
      ? localePath(`/blog/${post.translationSlug}`, locale === 'en' ? 'vi' : 'en')
      : undefined
    return {
      url: absolute(path),
      lastModified: post.publishedAt ? new Date(post.publishedAt) : now,
      changeFrequency: 'monthly',
      priority: 0.7,
      alternates: translation ? (locale === 'en' ? languages(path, translation) : languages(translation, path)) : undefined,
    }
  })

  return [...coreEntries, ...projectEntries, ...blogEntries]
}
