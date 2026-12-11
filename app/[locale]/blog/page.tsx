import type { Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import { alternates, requireLocale } from '@/i18n/metadata'
import { localePath } from '@/i18n/routing'
import { LanguageSwitcher } from '@/components/LanguageSwitcher'
import { ArrowLeft, BookOpen } from 'lucide-react'
import { getPosts, getProfile } from '@/lib/data'
import { BlogListClient } from '@/components/BlogListClient'
import { MinimalFooter } from '@/components/MinimalFooter'

export const revalidate = 60

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = requireLocale((await params).locale)
  const t = await getTranslations({ locale, namespace: 'Blog' })
  const title = t('title')
  const description = t('description')
  return {
    title: { absolute: title },
    description,
    alternates: alternates('/blog', locale, localePath('/blog', locale === 'en' ? 'vi' : 'en')),
    openGraph: { title, description, url: localePath('/blog', locale), type: 'website', locale: locale === 'vi' ? 'vi_VN' : 'en_US' },
  }
}

export default async function BlogIndexPage({ params }: Props) {
  const locale = requireLocale((await params).locale)
  setRequestLocale(locale)
  const [nav, t, posts, profile] = await Promise.all([
    getTranslations({ locale, namespace: 'Nav' }),
    getTranslations({ locale, namespace: 'Blog' }),
    getPosts(locale),
    getProfile(locale),
  ])

  return (
    <div className="flex flex-col min-h-screen bg-canvas text-zinc-950">
      <main className="flex-1 w-full max-w-[1200px] mx-auto px-4 sm:px-6 md:px-8 pt-8 sm:pt-12 pb-16">
        {/* Back Link */}
        <div className="mb-6 flex items-center justify-between sm:mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-zinc-600 hover:text-zinc-950 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            {nav('home')}
          </Link>
          <LanguageSwitcher />
        </div>

        {/* Hero Header Bento Card */}
        <section className="bg-white rounded-[28px] sm:rounded-[36px] md:rounded-[44px] border border-black/[0.06] p-6 sm:p-10 md:p-14 shadow-2xs mb-8 sm:mb-12">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full border border-zinc-200/80 bg-zinc-50 text-zinc-700 text-xs sm:text-sm font-medium mb-4">
              <BookOpen className="w-3.5 h-3.5 text-zinc-600" />
              {t('badge')}
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-zinc-950 leading-[1.15]">
              {t('heading')}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-zinc-600 leading-relaxed font-normal">
              {t('intro')}
            </p>
          </div>
        </section>

        {/* Blog Post List & Interactive Filters */}
        <section>
          <BlogListClient posts={posts} />
        </section>
      </main>

      <MinimalFooter profile={profile} locale={locale} />
    </div>
  )
}
