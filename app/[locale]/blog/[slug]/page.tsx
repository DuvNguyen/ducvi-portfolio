import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { notFound, redirect } from 'next/navigation'
import { getTranslations } from 'next-intl/server'
import { alternates, requireLocale, siteUrl } from '@/i18n/metadata'
import { personId, personName } from '@/lib/identity'
import { localePath } from '@/i18n/routing'
import {
  ArrowLeft,
  Calendar,
  Clock,
  ArrowUpRight,
  FileText,
} from 'lucide-react'
import { getWriteupProjectSlug } from '@/lib/project-writeups'
import { getPosts, getPostBySlug, getProfile } from '@/lib/data'
import { getArticleHeadings } from '@/lib/article-headings'
import { ArticleTableOfContents } from '@/components/ArticleTableOfContents'
import { LanguageSwitcher } from '@/components/LanguageSwitcher'
import { MarkdownRenderer } from '@/components/MarkdownRenderer'
import { MinimalFooter } from '@/components/MinimalFooter'

export const revalidate = 60

interface BlogPostPageProps {
  params: Promise<{ slug: string; locale: string }>
}

export async function generateStaticParams({ params }: { params: { locale: string } }) {
  const locale = requireLocale(params.locale)
  const posts = await getPosts(locale)
  return posts.filter((post) => (post.locale ?? 'en') === locale).map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug, locale: requested } = await params
  const locale = requireLocale(requested)
  const post = await getPostBySlug(slug, locale)

  if (!post) {
    return {
      title: 'Post Not Found | Vi Nguyen',
    }
  }

  const path = `/blog/${slug}`
  const translation = post.translationSlug
    ? localePath(`/blog/${post.translationSlug}`, locale === 'en' ? 'vi' : 'en')
    : undefined
  return {
    title: post.title,
    alternates: alternates(path, locale, translation),
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      url: localePath(path, locale),
      locale: locale === 'vi' ? 'vi_VN' : 'en_US',
      publishedTime: post.publishedAt,
      authors: [new URL(localePath('/about', locale), siteUrl).href],
      tags: post.tags,
      images: post.imageUrl ? [{ url: post.imageUrl, alt: post.imageAlt ?? post.title }] : undefined,
    },
  }
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug, locale: requested } = await params
  const locale = requireLocale(requested)
  const [post, allPosts, profile, t] = await Promise.all([
    getPostBySlug(slug, locale),
    getPosts(locale),
    getProfile(locale),
    getTranslations({ locale, namespace: 'Blog' }),
  ])

  if (!post) {
    if (locale === 'vi') {
      const english = await getPostBySlug(slug)
      if (english) redirect(english.translationSlug ? `/vi/blog/${english.translationSlug}` : `/blog/${slug}`)
    }
    notFound()
  }

  const projectSlug = getWriteupProjectSlug(post.slug)
  const currentTags = new Set(post.tags.map((tag) => tag.toLowerCase()))
  const relatedPosts = allPosts.filter((item) => item._id !== post._id)
    .map((item) => ({ item, sharedTags: item.tags.filter((tag) => currentTags.has(tag.toLowerCase())).length }))
    .sort((first, second) => second.sharedTags - first.sharedTags)
    .slice(0, 3)
    .map(({ item }) => item)
  const headings = getArticleHeadings(post.content)
  const hasContents = headings.length > 0
  const hasRelatedPosts = relatedPosts.length > 0
  const articleColumns = hasContents
    ? `xl:grid-cols-[224px_minmax(0,1fr)] ${hasRelatedPosts ? '2xl:grid-cols-[224px_minmax(0,1fr)_256px]' : ''}`
    : hasRelatedPosts ? 'xl:grid-cols-[minmax(0,1fr)_256px]' : ''
  const coverSizes = hasContents
    ? '(min-width: 1568px) 1504px, (min-width: 1536px) calc(100vw - 64px), (min-width: 1320px) 1256px, (min-width: 768px) calc(100vw - 64px), calc(100vw - 32px)'
    : '(min-width: 1320px) 1256px, (min-width: 768px) calc(100vw - 64px), calc(100vw - 32px)'

  const authorPath = localePath('/about', locale)
  const article = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    url: new URL(localePath(`/blog/${post.slug}`, locale), siteUrl).href,
    headline: post.title,
    description: post.excerpt,
    inLanguage: locale,
    datePublished: post.publishedAt || undefined,
    image: post.imageUrl ? new URL(post.imageUrl, siteUrl).href : undefined,
    author: {
      '@type': 'Person',
      '@id': personId,
      name: personName,
      url: new URL(authorPath, siteUrl).href,
    },
  }

  const formattedDate = post.publishedAt
    ? new Date(post.publishedAt).toLocaleDateString(locale === 'vi' ? 'vi-VN' : 'en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      })
    : t('recent')

  return (
    <div className="flex flex-col min-h-screen bg-canvas text-zinc-950">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(article).replace(/</g, '\\u003c') }}
      />
      <main className={`mx-auto w-full max-w-[1320px] flex-1 px-4 pb-20 pt-8 sm:px-6 sm:pt-12 md:px-8 ${hasContents ? '2xl:max-w-[1568px]' : ''}`}>
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between gap-4 mb-8">
          <Link
            href={localePath('/blog', locale)}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-zinc-600 hover:text-zinc-950 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            {t('allArticles')}
          </Link>

          <Link
            href={localePath('/', locale)}
            className="text-xs sm:text-sm font-medium text-zinc-500 hover:text-zinc-950 transition-colors"
          >
            {t('home')}
          </Link>
          {post.translationSlug && <LanguageSwitcher translatedPath={`/blog/${post.translationSlug}`} />}
        </div>

        {post.imageUrl && (
          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-zinc-200 sm:aspect-[3/1]">
            <Image
              src={post.imageUrl}
              alt={post.imageAlt ?? ''}
              fill
              preload
              sizes={coverSizes}
              className="object-cover"
            />
          </div>
        )}

        <header className={`relative mb-6 rounded-2xl border border-zinc-200/80 bg-white p-6 shadow-2xs sm:p-9 ${
          post.imageUrl ? 'mt-3 sm:-mt-12 sm:mr-16' : ''
        } ${hasContents ? 'xl:ml-[248px] xl:mr-0' : ''} ${
          hasRelatedPosts ? (hasContents ? '2xl:mr-[280px]' : post.imageUrl ? 'xl:mr-[280px]' : '') : ''
        }`}>
          {/* Tags */}
          <div className="flex items-center gap-2 flex-wrap mb-4">
            {post.tags?.map((tag, i) => (
              <span
                key={i}
                className="px-2.5 py-1 rounded-full bg-zinc-100 text-zinc-700 text-xs font-semibold"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Title */}
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[40px] font-extrabold tracking-tight text-zinc-950 leading-[1.2]">
            {post.title}
          </h1>

          {/* Excerpt */}
          <p className="mt-4 max-w-4xl text-base sm:text-lg text-zinc-600 leading-relaxed font-normal">
            {post.excerpt}
          </p>

          {/* Meta Bar */}
          <div className="mt-6 pt-6 border-t border-zinc-100 flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm text-zinc-500">
            {/* Author */}
            <div className="flex items-center gap-3">
              <div className="relative w-9 h-9 rounded-full overflow-hidden border border-zinc-200 bg-zinc-100">
                <Image
                  src="/assets/png/avatar.png"
                  alt={personName}
                  fill
                  sizes="36px"
                  className="object-cover"
                />
              </div>
              <div>
                <Link href={authorPath} rel="author" className="font-semibold text-zinc-900 hover:underline">{personName}</Link>
                <div className="text-xs text-zinc-500">{profile.roleTitle || 'Backend & Software Engineer'}</div>
              </div>
            </div>

            {/* Date & Read time */}
            <div className="flex items-center gap-4 text-xs sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-zinc-400" />
                {formattedDate}
              </span>
              <span className="text-zinc-300">•</span>
              <span className="inline-flex items-center gap-1.5 font-medium bg-zinc-100 px-2.5 py-1 rounded-full text-zinc-700">
                <Clock className="w-3.5 h-3.5 text-zinc-500" />
                {locale === 'vi' && /^\d+ min read$/.test(post.readingTime)
                  ? t('readingTime', { minutes: parseInt(post.readingTime, 10) })
                  : post.readingTime || t('readingTime', { minutes: 5 })}
              </span>
            </div>
          </div>
        </header>

        <div className={`grid items-start gap-6 ${articleColumns}`}>
          {hasContents && <ArticleTableOfContents sections={headings.map(({ id, title }) => ({ id, title }))} />}
          <div className="min-w-0">
            {/* Article Body */}
            <article className="mb-6 min-w-0 rounded-2xl border border-zinc-200/80 bg-white p-6 shadow-2xs sm:p-9">
              <MarkdownRenderer content={post.content} headings={headings} />
              {projectSlug && (
                <Link href={localePath(`/projects/${projectSlug}`, locale)} className="mt-6 inline-flex items-center gap-1.5 font-medium underline underline-offset-4">
                  {locale === 'vi' ? 'Xem dự án liên quan' : 'Read the project case study'}
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </Link>
              )}
            </article>

            {/* Author Bio */}
            <section className="bg-gradient-to-br from-white to-zinc-50 rounded-[28px] sm:rounded-[32px] border border-zinc-200/80 p-6 sm:p-8 md:p-10 shadow-2xs mb-12">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
                <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden border-2 border-zinc-200 shadow-sm shrink-0">
                  <Image
                    src="/assets/png/avatar.png"
                    alt={personName}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </div>

                <div className="flex-1 space-y-1.5">
                  <h3 className="text-lg font-bold text-zinc-950"><Link href={authorPath} rel="author" className="hover:underline">{personName}</Link></h3>
                  <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-normal">
                    {profile.heroBio}
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-zinc-200/80 flex items-center justify-end gap-2.5 flex-wrap">
                <a
                  href={profile.cvUrl || '/assets/cv.pdf'}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-zinc-900 text-white text-xs font-medium hover:bg-zinc-800 transition-colors shadow-2xs"
                >
                  <FileText className="w-3.5 h-3.5" />
                  CV
                </a>
                <a
                  href={`mailto:${profile.email}?subject=Regarding%20Article:%20${encodeURIComponent(post.title)}`}
                  className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full border border-zinc-300 bg-white text-zinc-800 text-xs font-medium hover:bg-zinc-50 transition-colors shadow-2xs"
                >
                  {locale === 'vi' ? 'Liên hệ' : 'Contact'}
                  <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400" />
                </a>
              </div>
            </section>
          </div>

          {hasRelatedPosts && (
            <aside aria-labelledby="related-posts" className={`min-w-0 border-t border-zinc-300/70 pt-6 ${hasContents
              ? 'xl:col-start-2 2xl:col-start-3 2xl:row-start-1 2xl:border-l 2xl:border-t-0 2xl:pl-6 2xl:pt-2'
              : 'xl:border-l xl:border-t-0 xl:pl-6 xl:pt-2'}`}>
              <h2 id="related-posts" className="mb-5 text-sm font-semibold text-zinc-950">
                {t('related')}
              </h2>
              <ul className={`grid gap-5 sm:grid-cols-2 ${hasContents ? '2xl:grid-cols-1' : 'xl:grid-cols-1'}`}>
                {relatedPosts.map((related) => (
                  <li key={related.slug} className="min-w-0 border-b border-zinc-300/70 pb-5 last:border-b-0">
                    <Link href={localePath(`/blog/${related.slug}`, related.locale ?? 'en')} className="group block rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
                      {related.imageUrl && (
                        <div className="relative mb-3 aspect-[16/10] overflow-hidden rounded-lg bg-zinc-200">
                          <Image
                            src={related.imageUrl}
                            alt=""
                            fill
                            sizes={`(min-width: ${hasContents ? 1536 : 1280}px) 232px, (min-width: 640px) 50vw, calc(100vw - 32px)`}
                            className="object-cover transition-transform duration-300 motion-safe:group-hover:scale-105"
                          />
                        </div>
                      )}
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="font-semibold leading-snug text-zinc-950 group-hover:underline group-hover:underline-offset-4">
                          {related.title}
                        </h3>
                        <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-zinc-500" aria-hidden="true" />
                      </div>
                      <p className="mt-1.5 text-xs text-zinc-600">{related.readingTime}</p>
                    </Link>
                  </li>
                ))}
              </ul>
            </aside>
          )}
        </div>
      </main>

      <MinimalFooter profile={profile} locale={locale} />
    </div>
  )
}
