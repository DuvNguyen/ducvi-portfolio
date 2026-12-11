import type { Locale } from '@/i18n/routing'
import { vietnameseProfile } from './vietnamese-content'
import { hasVietnameseProjectCopy, localizeProjectDetails, localizeProjectSummary } from './vietnamese-projects'
import { client, sanityFetch, isSanityConfigured } from './sanity.client'
import {
  projectsQuery,
  projectBySlugQuery,
  profileQuery,
  postsQuery,
  postBySlugQuery,
} from './sanity.queries'
import {
  defaultProjects,
  defaultProfile,
  defaultPosts,
  type ProjectItem,
  type ProfileData,
  type SkillItem,
  type PostItem,
  type CapabilityItem,
} from './defaultData'
import { urlForImage } from './sanity.image'

const repoReplacements = new Map([
  ['https://github.com/duvnguyen/slack-clone-microservices', 'https://github.com/DuvNguyen/slack-backend'],
  ['https://github.com/duvnguyen/vietsneaker_backend', 'https://github.com/DuvNguyen/VietSneaker'],
])

function resolveProjectRepo(url: string | undefined, fallback: string | undefined) {
  if (!url) return fallback
  const key = url.toLowerCase().replace(/\/$/, '')
  if (key === 'https://github.com/duvnguyen/vietsneaker_frontend') return fallback
  return repoReplacements.get(key) ?? url
}

const EXCLUDED_CAPABILITY_TITLES = new Set<string>([
  'security & integrations',
])

function normalizeCapabilities(rawCapabilities: any[] | undefined): CapabilityItem[] {
  const defaultCaps = (defaultProfile.capabilities || []).filter(
    (c) => !EXCLUDED_CAPABILITY_TITLES.has(c.title.toLowerCase().trim())
  )
  if (!rawCapabilities || !Array.isArray(rawCapabilities) || rawCapabilities.length === 0) {
    return defaultCaps
  }

  const existingTitles = new Set<string>()
  const result: CapabilityItem[] = []

  // 1. Keep items saved in Sanity (except explicitly removed ones)
  for (const item of rawCapabilities) {
    if (!item) continue
    const title = (item.title || '').trim()
    const description = (item.description || '').trim()
    if (!title) continue
    if (EXCLUDED_CAPABILITY_TITLES.has(title.toLowerCase())) continue
    existingTitles.add(title.toLowerCase())
    result.push({ title, description })
  }

  // 2. Append any default capability not yet saved in Sanity so new capabilities always appear
  for (const def of defaultCaps) {
    if (!existingTitles.has(def.title.toLowerCase().trim())) {
      result.push(def)
      existingTitles.add(def.title.toLowerCase().trim())
    }
  }

  return result
}

function normalizeSkills(rawSkills: any[] | undefined): SkillItem[] {
  if (!rawSkills || !Array.isArray(rawSkills) || rawSkills.length === 0) {
    return defaultProfile.skills
  }

  const defaultMap = new Map<string, SkillItem>()
  for (const s of defaultProfile.skills) {
    defaultMap.set(s.name.toLowerCase().trim(), s)
  }

  const skills = rawSkills
    .map((item): SkillItem | null => {
      if (!item) return null

      if (typeof item === 'string') {
        const trimmed = item.trim()
        if (!trimmed) return null
        const fallback = defaultMap.get(trimmed.toLowerCase())
        return {
          name: trimmed,
          experience:
            fallback?.experience ||
            `Applied ${trimmed} in engineering projects, focusing on scalable architecture, clean code principles, and reliable delivery.`,
          yearsOrLevel: fallback?.yearsOrLevel || 'Competency',
          highlights: fallback?.highlights,
        }
      }

      if (typeof item === 'object') {
        const name = (item.name || item.title || '').trim()
        if (!name) return null
        const fallback = defaultMap.get(name.toLowerCase())
        return {
          name,
          experience:
            item.experience?.trim() ||
            fallback?.experience ||
            `Applied ${name} in engineering projects, focusing on scalable architecture, clean code principles, and reliable delivery.`,
          yearsOrLevel: item.yearsOrLevel?.trim() || fallback?.yearsOrLevel || 'Competency',
          highlights:
            Array.isArray(item.highlights) && item.highlights.length > 0
              ? item.highlights.filter(Boolean)
              : fallback?.highlights,
        }
      }

      return null
    })
    .filter((s): s is SkillItem => s !== null)

  const existingSkillNames = new Set(skills.map((s) => s.name.toLowerCase().trim()))
  for (const defSkill of defaultProfile.skills) {
    if (!existingSkillNames.has(defSkill.name.toLowerCase().trim())) {
      skills.push(defSkill)
      existingSkillNames.add(defSkill.name.toLowerCase().trim())
    }
  }

  return skills
}

export async function getProjects(locale: Locale = 'en'): Promise<ProjectItem[]> {
  const projects = await loadProjects()
  return projects.map((project) => {
    const available = {
      ...project,
      hasVietnameseCaseStudy: hasVietnameseProjectCopy(project.slug) || project.hasVietnameseCaseStudy,
    }
    return locale === 'vi' ? localizeProjectSummary(available) : available
  })
}

async function loadProjects(): Promise<ProjectItem[]> {
  if (!isSanityConfigured) {
    return defaultProjects
  }

  try {
    const data = await sanityFetch<any[]>({
      query: projectsQuery,
      revalidate: 60,
    })

    if (!data || data.length === 0) {
      return defaultProjects
    }

    const visibleData = data.filter(
      (item) =>
        !item.hidden &&
        item.slug !== 'metrohcmc' &&
        item._id !== 'project-metrohcmc'
    )

    const mappedSanityProjects: ProjectItem[] = visibleData.map((item) => {
      let resolvedImg: string | undefined = undefined
      if (item.mainImage) {
        if (typeof item.mainImage === 'string' && item.mainImage.trim() !== '') {
          resolvedImg = item.mainImage.trim()
        } else if (item.mainImage.asset) {
          const url = urlForImage(item.mainImage)
          if (url && url.trim() !== '') resolvedImg = url.trim()
        }
      }

      const defaultMatch = defaultProjects.find((p) => p.slug === (item.slug || item._id))
      const liveDemoClean =
        typeof item.liveDemo === 'string' && item.liveDemo.trim() !== ''
          ? item.liveDemo.trim()
          : defaultMatch?.liveDemo?.trim()

      return {
        _id: item._id,
        title: item.title || defaultMatch?.title || '',
        slug: item.slug || item._id,
        order: item.order ?? defaultMatch?.order ?? 99,
        subtitle: item.subtitle || defaultMatch?.subtitle || '',
        subtitleVi: item.subtitleVi?.trim(),
        hasVietnameseCaseStudy: item.hasVietnameseCaseStudy === true,
        statusBadge: item.statusBadge || defaultMatch?.statusBadge,
        imageUrl: resolvedImg || defaultMatch?.imageUrl,
        toolsUsed: item.toolsUsed?.length ? item.toolsUsed : (defaultMatch?.toolsUsed || []),
        liveDemo: liveDemoClean,
        hideLiveDemo: typeof item.hideLiveDemo === 'boolean' ? item.hideLiveDemo : (defaultMatch?.hideLiveDemo || false),
        hidden: typeof item.hidden === 'boolean' ? item.hidden : (defaultMatch?.hidden || false),
        githubFrontend: resolveProjectRepo(item.githubFrontend, defaultMatch?.githubFrontend),
        githubBackend: resolveProjectRepo(item.githubBackend, defaultMatch?.githubBackend),
      }
    })

    const sanitySlugs = new Set(mappedSanityProjects.map((p) => p.slug))
    const missingDefaults = defaultProjects.filter(
      (dp) => !dp.hidden && !sanitySlugs.has(dp.slug) && dp.slug !== 'metrohcmc'
    )

    const combinedProjects = [...mappedSanityProjects, ...missingDefaults]
    combinedProjects.sort((a, b) => (a.order || 99) - (b.order || 99))
    return combinedProjects
  } catch (error) {
    console.warn('Error fetching projects from Sanity, falling back to default data:', error)
    return defaultProjects
  }
}

export async function getProjectBySlug(slug: string, locale: Locale = 'en'): Promise<ProjectItem | null> {
  const project = await loadProjectBySlug(slug)
  if (!project) return null

  const available = {
    ...project,
    hasVietnameseCaseStudy: hasVietnameseProjectCopy(slug) || Boolean(project.caseStudyVi),
  }
  return locale === 'vi' ? localizeProjectDetails(available) : available
}

async function loadProjectBySlug(slug: string): Promise<ProjectItem | null> {
  if (slug === 'metrohcmc' || slug === 'project-metrohcmc') {
    return null
  }

  const defaultProj = defaultProjects.find((p) => p.slug === slug && !p.hidden) || null

  if (!isSanityConfigured) {
    return defaultProj
  }

  try {
    const item = await sanityFetch<any>({
      query: projectBySlugQuery,
      params: { slug },
      revalidate: 60,
    })

    if (!item || item.hidden) {
      return defaultProj
    }

    // Convert portable text blocks to string array if present
    let overview: string[] = []
    if (Array.isArray(item.overview)) {
      overview = item.overview
        .map((block: any) =>
          block.children?.map((c: any) => c.text).join('') || ''
        )
        .filter(Boolean)
    }

    // Safely extract gallery images with valid non-empty URLs
    const gallery = Array.isArray(item.gallery)
      ? item.gallery
          .map((g: any) => {
            let url = ''
            if (typeof g === 'string') {
              url = g.trim()
            } else if (g?.imageUrl && typeof g.imageUrl === 'string') {
              url = g.imageUrl.trim()
            } else if (g?.asset) {
              url = urlForImage(g)?.trim() || ''
            }
            return {
              imageUrl: url,
              caption: g?.caption || '',
              alt: g?.alt || '',
            }
          })
          .filter((g: any) => Boolean(g.imageUrl && g.imageUrl !== ''))
      : []

    let mainImgUrl: string | undefined = undefined
    if (item.mainImage) {
      if (typeof item.mainImage === 'string' && item.mainImage.trim() !== '') {
        mainImgUrl = item.mainImage.trim()
      } else if (item.mainImage.asset) {
        const url = urlForImage(item.mainImage)
        if (url && url.trim() !== '') mainImgUrl = url.trim()
      }
    }

    const liveDemoClean =
      typeof item.liveDemo === 'string' && item.liveDemo.trim() !== ''
        ? item.liveDemo.trim()
        : defaultProj?.liveDemo?.trim()

    return {
      _id: item._id,
      title: item.title,
      slug: item.slug || slug,
      order: item.order || 1,
      role: item.role || defaultProj?.role,
      subtitle: item.subtitle || defaultProj?.subtitle || '',
      subtitleVi: item.subtitleVi?.trim(),
      caseStudyVi: item.caseStudyVi?.trim(),
      statusBadge: item.statusBadge || defaultProj?.statusBadge,
      stats: item.stats?.length ? item.stats : (defaultProj?.stats || []),
      imageUrl: mainImgUrl || defaultProj?.imageUrl,
      problemStatement: item.problemStatement || defaultProj?.problemStatement,
      process: item.process || defaultProj?.process,
      challenges: item.challenges?.length ? item.challenges : (defaultProj?.challenges || []),
      results: item.results || defaultProj?.results,
      lessons: item.lessons || defaultProj?.lessons,
      overview: overview.length > 0 ? overview : (defaultProj?.overview || []),
      toolsUsed: item.toolsUsed?.length ? item.toolsUsed : (defaultProj?.toolsUsed || []),
      liveDemo: liveDemoClean,
      hideLiveDemo: typeof item.hideLiveDemo === 'boolean' ? item.hideLiveDemo : defaultProj?.hideLiveDemo || false,
      hidden: typeof item.hidden === 'boolean' ? item.hidden : defaultProj?.hidden || false,
      githubFrontend: resolveProjectRepo(item.githubFrontend, defaultProj?.githubFrontend),
      githubBackend: resolveProjectRepo(item.githubBackend, defaultProj?.githubBackend),
      gallery: gallery.length > 0 ? gallery : (defaultProj?.gallery || []),
    }
  } catch (error) {
    console.warn('Error fetching project by slug from Sanity, falling back:', error)
    return defaultProj
  }
}

export async function getProfile(locale: Locale = 'en'): Promise<ProfileData> {
  const { profile, vietnamese } = await loadProfile()
  return locale === 'vi' ? vietnameseProfile(profile, vietnamese) : profile
}

async function loadProfile() {
  if (!isSanityConfigured) {
    return { profile: defaultProfile }
  }

  try {
    const data = await sanityFetch<any>({
      query: profileQuery,
      revalidate: 60,
    })

    if (!data) {
      return { profile: defaultProfile }
    }

    const profile: ProfileData = {
      name: data.name || defaultProfile.name,
      headline: data.headline || defaultProfile.headline,
      statusText: data.statusText || defaultProfile.statusText,
      roleTitle: data.roleTitle || defaultProfile.roleTitle,
      location: data.location || defaultProfile.location,
      availability: data.availability || defaultProfile.availability,
      heroHeadline: data.heroHeadline || defaultProfile.heroHeadline,
      heroBio: data.heroBio || defaultProfile.heroBio,
      portraitGreeting:
        (typeof data.portraitGreeting === 'string' && data.portraitGreeting.trim()) ||
        defaultProfile.portraitGreeting,
      capabilitiesHeading: data.capabilitiesHeading || defaultProfile.capabilitiesHeading,
      capabilities: normalizeCapabilities(data.capabilities),
      aboutSubtitle: data.aboutSubtitle || defaultProfile.aboutSubtitle,
      aboutParagraphs: data.aboutParagraphs?.length
        ? data.aboutParagraphs
        : defaultProfile.aboutParagraphs,
      skills: normalizeSkills(data.skills),
      marqueeSkills: data.marqueeSkills?.length ? data.marqueeSkills : defaultProfile.marqueeSkills,
      contactHeading: data.contactHeading || defaultProfile.contactHeading,
      contactSubtitle: data.contactSubtitle || defaultProfile.contactSubtitle,
      email: data.email || defaultProfile.email,
      socialLinks: data.socialLinks?.length
        ? data.socialLinks
        : data.linkedin || data.github
          ? [
              ...(data.linkedin ? [{ name: 'LinkedIn', url: data.linkedin }] : []),
              ...(data.github ? [{ name: 'GitHub', url: data.github }] : []),
            ]
          : defaultProfile.socialLinks,
      linkedin:
        data.socialLinks?.find((s: any) => s.name?.toLowerCase().includes('linkedin'))?.url ||
        data.linkedin ||
        defaultProfile.linkedin,
      github:
        data.socialLinks?.find((s: any) => s.name?.toLowerCase().includes('github'))?.url ||
        data.github ||
        defaultProfile.github,
      cvUrl: data.cvUrl || defaultProfile.cvUrl,
    }
    return { profile, vietnamese: { ...data.vietnamese, heroBio: data.heroBioVi } }
  } catch (error) {
    console.warn('Error fetching profile from Sanity, falling back:', error)
    return { profile: defaultProfile }
  }
}

export async function getPosts(locale: Locale = 'en'): Promise<PostItem[]> {
  const posts = await loadPosts(locale === 'vi')
  const published = new Set(posts.map((post) => `${post.locale ?? 'en'}:${post.slug}`))
  const localPosts = defaultPosts.filter((post) => {
    const postLocale = post.locale ?? 'en'
    const includeLocalPost = postLocale === 'vi'
      ? locale === 'vi'
      : post.slug === 'event-driven-microservices-kafka-docker'

    return includeLocalPost && !published.has(`${postLocale}:${post.slug}`)
  })
  const feed = [...posts, ...localPosts].sort((first, second) => second.publishedAt.localeCompare(first.publishedAt))
  if (locale === 'en') return feed
  const translated = new Set(feed.filter((post) => post.locale === 'vi').map((post) => post.translationSlug))
  return feed.filter((post) => post.locale === 'vi' || !translated.has(post.slug))
}

async function loadPosts(includeVietnamese: boolean): Promise<PostItem[]> {
  const fallbackPosts = includeVietnamese ? defaultPosts : defaultPosts.filter((post) => post.locale !== 'vi')
  if (!isSanityConfigured) {
    return fallbackPosts
  }

  try {
    const data = await sanityFetch<any[]>({
      query: postsQuery,
      params: { includeVietnamese },
      revalidate: 60,
    })

    if (!data || data.length === 0) {
      return fallbackPosts
    }

    return data.map((item) => {
      let resolvedImg: string | undefined = undefined
      if (item.mainImage) {
        if (typeof item.mainImage === 'string' && item.mainImage.trim() !== '') {
          resolvedImg = item.mainImage.trim()
        } else if (item.mainImage.asset) {
          const url = urlForImage(item.mainImage)
          if (url && url.trim() !== '') resolvedImg = url.trim()
        }
      }

      const defaultMatch = defaultPosts.find((post) => (post.locale ?? 'en') === (item.locale ?? 'en') && post.slug === item.slug)

      return {
        _id: item._id,
        title: item.title || defaultMatch?.title || 'Untitled Post',
        slug: item.slug || defaultMatch?.slug || '',
        publishedAt: item.publishedAt || defaultMatch?.publishedAt || new Date().toISOString(),
        excerpt: item.excerpt || defaultMatch?.excerpt || '',
        readingTime: item.readingTime || defaultMatch?.readingTime || '5 min read',
        tags: Array.isArray(item.tags) ? item.tags : defaultMatch?.tags || [],
        featured: typeof item.featured === 'boolean' ? item.featured : defaultMatch?.featured || false,
        imageUrl: resolvedImg || defaultMatch?.imageUrl,
        content: item.content || defaultMatch?.content || '',
        locale: item.locale,
        translationSlug: item.translationSlug,
      }
    })
  } catch (error) {
    console.warn('Error fetching posts from Sanity, falling back:', error)
    return fallbackPosts
  }
}

export async function getPostBySlug(slug: string, locale: Locale = 'en'): Promise<PostItem | undefined> {
  const fallbackPost = defaultPosts.find((post) => (post.locale ?? 'en') === locale && post.slug === slug)

  if (!isSanityConfigured) {
    return fallbackPost
  }

  try {
    const item = await sanityFetch<any>({
      query: postBySlugQuery,
      params: { slug, locale },
      revalidate: 60,
    })

    if (!item) {
      return fallbackPost
    }

    let resolvedImg: string | undefined = undefined
    if (item.mainImage) {
      if (typeof item.mainImage === 'string' && item.mainImage.trim() !== '') {
        resolvedImg = item.mainImage.trim()
      } else if (item.mainImage.asset) {
        const url = urlForImage(item.mainImage)
        if (url && url.trim() !== '') resolvedImg = url.trim()
      }
    }

    return {
      _id: item._id,
      title: item.title || fallbackPost?.title || 'Untitled Post',
      slug: item.slug || slug,
      publishedAt: item.publishedAt || fallbackPost?.publishedAt || new Date().toISOString(),
      excerpt: item.excerpt || fallbackPost?.excerpt || '',
      readingTime: item.readingTime || fallbackPost?.readingTime || '5 min read',
      tags: Array.isArray(item.tags) ? item.tags : fallbackPost?.tags || [],
      featured: typeof item.featured === 'boolean' ? item.featured : fallbackPost?.featured || false,
      imageUrl: resolvedImg || fallbackPost?.imageUrl,
      imageAlt: typeof item.mainImage?.alt === 'string' ? item.mainImage.alt : fallbackPost?.imageAlt,
      content: item.content || fallbackPost?.content || '',
      locale: item.locale,
      translationSlug: item.translationSlug,
    }
  } catch (error) {
    console.warn('Error fetching post by slug from Sanity, falling back:', error)
    return fallbackPost
  }
}
