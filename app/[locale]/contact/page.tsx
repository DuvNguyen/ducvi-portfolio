import type { Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import { alternates, requireLocale } from '@/i18n/metadata'
import { localePath } from '@/i18n/routing'
import { LanguageSwitcher } from '@/components/LanguageSwitcher'
import { ArrowLeft, ArrowUpRight, FileText, Mail } from 'lucide-react'
import { getProfile } from '@/lib/data'
import { ProfilePortrait } from '@/components/ProfilePortrait'
import { personName } from '@/lib/identity'
import { MinimalFooter } from '@/components/MinimalFooter'
import { ContactForm } from './ContactForm'

const contactPill = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-zinc-200 bg-white px-4 text-sm font-medium text-zinc-800 transition-colors hover:bg-zinc-100'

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

        <div className="grid overflow-hidden rounded-[28px] border border-black/[0.06] bg-white shadow-2xs sm:rounded-[36px] md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:grid-rows-[auto_1fr]">
          <section aria-labelledby="contact-title" className="bg-zinc-50/80 px-6 py-8 sm:px-10 sm:py-10 md:border-r md:border-zinc-200/75 md:pb-6 lg:px-12">
            <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-5 md:flex-col md:items-start xl:flex-row xl:items-center">
              <div>
                <h1 id="contact-title" className="text-4xl font-medium leading-[1.08] tracking-tight sm:text-5xl">{t('pageHeading')}</h1>
                <p className="mt-2 text-base text-zinc-600">{locale === 'vi' ? personName : 'Vi Nguyen'}</p>
              </div>
              <ProfilePortrait name={personName} compact />
            </div>
            <p className="mt-6 max-w-sm text-base leading-relaxed text-zinc-600">{profile.contactSubtitle}</p>
          </section>
          <ContactForm />
          <div className="min-w-0 border-t border-zinc-200/75 bg-zinc-50/80 px-6 py-6 sm:px-10 md:col-start-1 md:row-start-2 md:border-r md:border-t-0 lg:px-12">
            <ul className="flex flex-wrap justify-center gap-2 md:justify-start">
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-zinc-950 px-4 text-sm font-semibold text-white transition-colors hover:bg-zinc-800"
                >
                  <Mail className="size-4 text-zinc-300" aria-hidden="true" />
                  {t('send')}
                  <ArrowUpRight className="size-4 text-zinc-400" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href={profile.cvUrl || '/assets/cv.pdf'} target="_blank" rel="noreferrer" className={contactPill}>
                  <FileText className="size-4 text-zinc-500" aria-hidden="true" />
                  {t('download')}
                </a>
              </li>
              {profile.linkedin && (
                <li>
                  <a href={profile.linkedin} target="_blank" rel="noreferrer" className={contactPill}>
                    LinkedIn <ArrowUpRight className="size-4 text-zinc-400" aria-hidden="true" />
                  </a>
                </li>
              )}
              <li>
                <Link href="/cv-builder" className={contactPill}>
                  {t('builder')} <ArrowUpRight className="size-4 text-zinc-400" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </main>

      <MinimalFooter profile={profile} locale={locale} />
    </div>
  )
}
