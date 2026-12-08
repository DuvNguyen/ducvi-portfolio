import type { Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import { alternates, requireLocale } from '@/i18n/metadata'
import { localePath } from '@/i18n/routing'
import { LanguageSwitcher } from '@/components/LanguageSwitcher'
import { ArrowLeft } from 'lucide-react'
import { getProfile } from '@/lib/data'
import { ContactBentoSection } from '@/components/ContactBentoSection'
import { MinimalFooter } from '@/components/MinimalFooter'

export const revalidate = 60

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = requireLocale((await params).locale)
  const t = await getTranslations({ locale, namespace: 'Contact' })
  const title = t('title')
  const description = t('description')
  return {
    title,
    description,
    alternates: alternates('/contact', locale, localePath('/contact', locale === 'en' ? 'vi' : 'en')),
    openGraph: { title, description, url: localePath('/contact', locale), type: 'website', locale: locale === 'vi' ? 'vi_VN' : 'en_US' },
  }
}

export default async function ContactPage({ params }: Props) {
  const locale = requireLocale((await params).locale)
  setRequestLocale(locale)
  const [nav, profile] = await Promise.all([
    getTranslations({ locale, namespace: 'Nav' }),
    getProfile(locale),
  ])

  return (
    <div className="flex flex-col min-h-screen bg-canvas text-zinc-950">
      <main className="flex-1 w-full max-w-[1200px] mx-auto px-4 sm:px-6 md:px-8 pt-8 sm:pt-12 pb-16">
        {/* Navigation Breadcrumb */}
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

        {/* Contact Bento Section */}
        <div className="-mx-3.5 sm:-mx-6 md:-mx-8">
          <ContactBentoSection profile={profile} />
        </div>
      </main>

      <MinimalFooter profile={profile} locale={locale} />
    </div>
  )
}
