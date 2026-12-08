import { defineRouting } from 'next-intl/routing'

export const routing = defineRouting({
  locales: ['en', 'vi'],
  defaultLocale: 'en',
  localePrefix: 'as-needed',
})

export type Locale = (typeof routing.locales)[number]

export function localePath(path: string, locale: Locale) {
  return locale === 'en' ? path : `/vi${path === '/' ? '' : path}`
}
