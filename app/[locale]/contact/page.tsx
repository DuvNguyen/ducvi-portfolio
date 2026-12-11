import type { Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import { alternates, requireLocale } from '@/i18n/metadata'
import { localePath } from '@/i18n/routing'
import { LanguageSwitcher } from '@/components/LanguageSwitcher'
import { ArrowLeft, ArrowUpRight, Download, Mail } from 'lucide-react'
import { getProfile } from '@/lib/data'
import { ProfilePortrait } from '@/components/ProfilePortrait'
import { personName } from '@/lib/identity'
import { MinimalFooter } from '@/components/MinimalFooter'
import { ContactForm } from './ContactForm'

export const revalidate = 60

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = requireLocale((await params).locale)
  const t = await getTranslations({ locale, namespace: 'Contact' })
  const title = t('title')
  const description = t('description')
  return {
    title: { absolute: title },
    description,
    alternates: alternates('/contact', locale, localePath('/contact', locale === 'en' ? 'vi' : 'en')),
    openGraph: { title, description, url: localePath('/contact', locale), type: 'website', locale: locale === 'vi' ? 'vi_VN' : 'en_US' },
  }
}

export default async function ContactPage({ params }: Props) {
  const locale = requireLocale((await params).locale)
  setRequestLocale(locale)
  const [nav, t, profile] = await Promise.all([
    getTranslations({ locale, namespace: 'Nav' }),
    getTranslations({ locale, namespace: 'Contact' }),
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

        <div className="grid overflow-hidden rounded-[28px] border border-black/[0.06] bg-white shadow-2xs sm:rounded-[36px] md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <section aria-labelledby="contact-title" className="bg-zinc-50/80 px-6 py-8 sm:px-10 sm:py-10 md:border-r md:border-zinc-200/75 lg:px-12">
            <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-5 md:flex-col md:items-start xl:flex-row xl:items-center">
              <div>
                <h1 id="contact-title" className="text-4xl font-medium leading-[1.08] tracking-tight sm:text-5xl">{t('pageHeading')}</h1>
                <p className="mt-2 text-base text-zinc-600">{locale === 'vi' ? personName : 'Vi Nguyen'}</p>
              </div>
              <ProfilePortrait name={personName} compact />
            </div>
            <p className="mt-6 max-w-sm text-base leading-relaxed text-zinc-600">{profile.contactSubtitle}</p>
            <div className="mt-7 border-t border-zinc-200 pt-6">
              <p className="text-xs font-medium uppercase tracking-[0.13em] text-zinc-600">Email</p>
              <a href={`mailto:${profile.email}`} className="mt-2 inline-flex max-w-full items-center gap-2 text-sm text-zinc-900 underline decoration-zinc-300 underline-offset-4 hover:decoration-zinc-900">
                <Mail className="size-4 shrink-0" aria-hidden="true" />
                <span className="min-w-0 break-all">{profile.email}</span>
              </a>
              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-zinc-700">
                {profile.linkedin && (
                  <a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 py-2 hover:underline">
                    LinkedIn <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                )}
                <a href={profile.cvUrl || '/assets/cv.pdf'} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 py-2 hover:underline">
                  {t('download')} <Download className="size-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </section>
          <ContactForm />
        </div>
      </main>

      <MinimalFooter profile={profile} locale={locale} />
    </div>
  )
}
