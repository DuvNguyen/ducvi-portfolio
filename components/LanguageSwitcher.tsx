'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useLocale } from 'next-intl'
import { Globe } from 'lucide-react'
import { usePathname } from '@/i18n/navigation'
import { localePath } from '@/i18n/routing'

export function LanguageSwitcher({ translatedPath }: { translatedPath?: string }) {
  const locale = useLocale()
  const pathname = usePathname()
  const router = useRouter()
  const otherLocale = locale === 'en' ? 'vi' : 'en'
  const href = localePath(translatedPath ?? pathname, otherLocale)

  return (
    <Link
      href={href}
      hrefLang={otherLocale}
      lang="vi"
      aria-label={otherLocale === 'vi' ? 'Tiếng Việt' : 'Tiếng Anh'}
      onNavigate={(event) => {
        const { search } = window.location
        const hash = translatedPath ? '' : window.location.hash
        if (search || hash) {
          event.preventDefault()
          router.push(href + search + hash)
        }
      }}
      className="inline-flex min-h-7 shrink-0 items-center gap-1.5 rounded-sm text-xs font-semibold text-zinc-500 transition-colors hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2"
    >
      <Globe className="size-3.5" aria-hidden="true" />
      <span>{otherLocale === 'vi' ? 'Vi' : 'Tiếng Anh'}</span>
    </Link>
  )
}
