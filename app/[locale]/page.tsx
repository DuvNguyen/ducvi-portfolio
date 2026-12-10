import { setRequestLocale } from 'next-intl/server'
import type { Metadata } from 'next'
import { alternates, requireLocale } from '@/i18n/metadata'
import { localePath } from '@/i18n/routing'
import { getProfile, getProjects, getPosts } from '@/lib/data'
import { HomeHeader } from '@/components/Header'
import { HeroBentoSection } from '@/components/HeroBentoSection'
import { TechMarquee } from '@/components/TechMarquee'
import { CapabilitiesSection } from '@/components/CapabilitiesSection'
import { StackingProjectsSection } from '@/components/StackingProjectsSection'
import { HomeBlogSection } from '@/components/HomeBlogSection'
import { AboutBentoSection } from '@/components/AboutBentoSection'
import { ContactBentoSection } from '@/components/ContactBentoSection'
import { MinimalFooter } from '@/components/MinimalFooter'

export const revalidate = 60

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = requireLocale((await params).locale)
  return { alternates: alternates('/', locale, localePath('/', locale === 'en' ? 'vi' : 'en')) }
}

export default async function HomePage({ params }: Props) {
  const locale = requireLocale((await params).locale)
  setRequestLocale(locale)
  const [profile, projects, posts] = await Promise.all([
    getProfile(locale),
    getProjects(locale),
    getPosts(locale),
  ])

  return (
    <main className="flex flex-col min-h-screen bg-canvas">
      <HomeHeader cvUrl={profile.cvUrl} />
      <HeroBentoSection profile={profile} />
      <HomeBlogSection posts={posts} />
      <TechMarquee skills={profile.marqueeSkills} />
      <CapabilitiesSection profile={profile} />
      <StackingProjectsSection projects={projects} />
      <div className="relative bg-canvas">
        <AboutBentoSection profile={profile} />
        <ContactBentoSection profile={profile} />
        <MinimalFooter profile={profile} locale={locale} />
      </div>
    </main>
  )
}
