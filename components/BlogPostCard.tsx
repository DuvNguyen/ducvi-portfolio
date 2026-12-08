import { useLocale, useTranslations } from 'next-intl'
import { localePath } from '@/i18n/routing'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, Calendar, Clock } from 'lucide-react'
import type { PostItem } from '@/lib/defaultData'

interface BlogPostCardProps {
  post: PostItem
  imageSizes: string
  heading?: 'h2' | 'h3'
}

export function BlogPostCard({ post, imageSizes, heading: Heading = 'h2' }: BlogPostCardProps) {
  const t = useTranslations('Blog')
  const locale = useLocale()
  const postLocale = post.locale ?? 'en'
  const englishFallback = locale === 'vi' && postLocale === 'en'
  const formattedDate = post.publishedAt
    ? new Date(post.publishedAt).toLocaleDateString(locale === 'vi' ? 'vi-VN' : 'en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      })
    : t('recent')

  return (
    <article className="group flex h-full min-w-0 overflow-hidden rounded-3xl border border-zinc-200/90 bg-white shadow-2xs transition-shadow duration-200 hover:border-zinc-300 hover:shadow-md">
      <Link
        href={localePath(`/blog/${post.slug}`, postLocale)}
        hrefLang={postLocale}
        aria-label={englishFallback ? `${post.title} (${t('english')})` : post.title}
        className="flex min-w-0 flex-1 flex-col rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-zinc-950"
      >
        {post.imageUrl && (
          <div className="relative aspect-[16/9] overflow-hidden border-b border-zinc-100 bg-zinc-100">
            <Image
              src={post.imageUrl}
              alt=""
              fill
              sizes={imageSizes}
              className="object-cover transition-transform duration-300 motion-safe:group-hover:scale-[1.03]"
            />
          </div>
        )}
        <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
          <div>
            <div className="flex items-center justify-between text-xs text-zinc-500 mb-4">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <Calendar className="w-3.5 h-3.5 text-zinc-400" />
                {formattedDate}
              </span>
              <span className="inline-flex items-center gap-1 font-medium bg-zinc-100 px-2 py-0.5 rounded-full">
                <Clock className="w-3 h-3 text-zinc-400" />
                {locale === 'vi' && /^\d+ min read$/.test(post.readingTime)
                  ? t('readingTime', { minutes: parseInt(post.readingTime, 10) })
                  : post.readingTime || t('readingTime', { minutes: 5 })}
              </span>
            </div>

            {englishFallback && <p className="mb-2 text-xs font-semibold text-zinc-600">{t('english')}</p>}
            <Heading lang={postLocale} className="text-lg sm:text-xl font-bold tracking-tight text-zinc-950 group-hover:text-zinc-700 transition-colors line-clamp-2 leading-snug">
              {post.title}
            </Heading>

            <p lang={postLocale} className="mt-3 text-sm text-zinc-600 line-clamp-3 leading-relaxed font-normal">
              {post.excerpt}
            </p>
          </div>

          <div className="mt-6 pt-5 border-t border-zinc-100 flex items-center justify-between">
            <div className="flex items-center gap-1.5 flex-wrap max-w-[70%]">
              {post.tags?.slice(0, 2).map((tag, i) => (
                <span
                  key={i}
                  className="px-2 py-0.5 rounded-md bg-zinc-50 border border-zinc-200/70 text-[11px] font-medium text-zinc-600"
                >
                  {tag}
                </span>
              ))}
              {(post.tags?.length || 0) > 2 && (
                <span className="text-[11px] text-zinc-400 font-medium">
                  +{(post.tags?.length || 0) - 2}
                </span>
              )}
            </div>

            <span className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-900 transition-colors group-hover:text-zinc-600" aria-hidden="true">
              {t('read')}
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </span>
          </div>
        </div>
      </Link>
    </article>
  )
}
