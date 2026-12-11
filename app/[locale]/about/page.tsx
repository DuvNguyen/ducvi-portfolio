import type { Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import { alternates, requireLocale, siteUrl } from '@/i18n/metadata'
import { person, personName } from '@/lib/identity'
import { localePath } from '@/i18n/routing'
import { LanguageSwitcher } from '@/components/LanguageSwitcher'
import { ArrowLeft, ArrowUpRight, Download } from 'lucide-react'
import { getProfile } from '@/lib/data'
import { AboutBentoSection } from '@/components/AboutBentoSection'
import { CapabilitiesSection } from '@/components/CapabilitiesSection'
import { MinimalFooter } from '@/components/MinimalFooter'
import { ProfilePortrait } from '@/components/ProfilePortrait'

export const revalidate = 60

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = requireLocale((await params).locale)
  const t = await getTranslations({ locale, namespace: 'About' })
  const title = t('title')
  const description = t('description')
  return {
    title: { absolute: title },
    description,
    alternates: alternates('/about', locale, localePath('/about', locale === 'en' ? 'vi' : 'en')),
    openGraph: { title, description, url: localePath('/about', locale), type: 'profile', locale: locale === 'vi' ? 'vi_VN' : 'en_US' },
  }
}

export default async function AboutPage({ params }: Props) {
  const locale = requireLocale((await params).locale)
  setRequestLocale(locale)
  const [nav, t, contact, profile] = await Promise.all([
    getTranslations({ locale, namespace: 'Nav' }),
    getTranslations({ locale, namespace: 'About' }),
    getTranslations({ locale, namespace: 'Contact' }),
    getProfile(locale),
  ])

  const profilePage = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: new URL(localePath('/about', locale), siteUrl).href,
    mainEntity: person,
  }

  return (
    <div className="flex flex-col min-h-screen bg-canvas text-zinc-950">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePage) }} />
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

        <section className="grid items-center gap-9 rounded-[28px] border border-black/[0.06] bg-white px-6 py-9 shadow-2xs sm:rounded-[36px] sm:px-10 sm:py-12 md:grid-cols-[1.1fr_1fr] md:gap-12 lg:px-16 lg:py-16">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.15em] text-zinc-600">{t('pageHeading')}</p>
            <h1 className="mt-3 text-4xl font-medium leading-[1.08] tracking-tight text-zinc-950 sm:text-5xl lg:text-6xl">
              {locale === 'vi' ? personName : 'Vi Nguyen'}
            </h1>
            <p className="mt-3 text-base font-normal text-zinc-600">
              {locale === 'vi' ? 'Vi Nguyen' : personName} / duvnguyen
            </p>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-zinc-700 sm:text-lg">{t('intro')}</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
              <a
                href={profile.cvUrl || '/assets/cv.pdf'}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-zinc-950 px-5 py-2.5 text-sm font-medium text-white hover:bg-zinc-800"
              >
                {contact('download')}
                <Download className="size-4" aria-hidden="true" />
              </a>
              <Link href="/contact" className="inline-flex items-center gap-1.5 py-2 text-sm font-medium text-zinc-700 hover:text-zinc-950 hover:underline">
                {contact('pageHeading')}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="flex justify-center md:justify-end">
            <ProfilePortrait name={personName} />
          </div>
        </section>

        <div className="-mx-3.5 sm:-mx-6 md:-mx-8">
          <AboutBentoSection profile={profile} />
          <CapabilitiesSection profile={profile} />
        </div>
      </main>

      <MinimalFooter profile={profile} locale={locale} />
    </div>
  )
}
