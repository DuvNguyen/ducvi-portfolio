import type { Metadata } from 'next'
import { hasLocale } from 'next-intl'
import { notFound } from 'next/navigation'
import { localePath, routing, type Locale } from './routing'

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.vinguyen.id.vn'

export function requireLocale(locale: string): Locale {
  if (!hasLocale(routing.locales, locale)) notFound()
  return locale
}

export function alternates(path: string, locale: Locale, translationPath?: string): Metadata['alternates'] {
  const canonical = localePath(path, locale)
  if (!translationPath) return { canonical }
  const en = locale === 'en' ? canonical : translationPath
  const vi = locale === 'vi' ? canonical : translationPath
  return { canonical, languages: { en, vi, 'x-default': en } }
}
