'use client'

import { useLocale, useTranslations } from 'next-intl'
import { useEffect, useState } from 'react'
import Image from 'next/image'
import { Link, usePathname } from '@/i18n/navigation'
import { LanguageSwitcher } from './LanguageSwitcher'

type HeaderMode = 'top' | 'top-hidden' | 'hidden' | 'floating'

const links = [
  { href: '/#projects', label: 'projects' },
  { href: '/blog', label: 'blog' },
  { href: '/about', label: 'about' },
  { href: '/contact', label: 'contact' },
] as const

export function Header() {
  const pathname = usePathname()
  return pathname === '/' ? null : <PageHeader key={pathname} pathname={pathname} />
}

export function HomeHeader({ cvUrl }: { cvUrl?: string }) {
  return <PageHeader pathname="/" cvUrl={cvUrl} />
}

function PageHeader({ pathname, cvUrl }: { pathname: string; cvUrl?: string }) {
  const t = useTranslations('Nav')
  const locale = useLocale()
  const isHome = pathname === '/'
  const [mode, setMode] = useState<HeaderMode>('top')

  useEffect(() => {
    let previousY = 0
    let upwardDistance = 0
    let downwardDistance = 0
    let floatingAfter = 0
    let revealTimer: number | undefined

    const cancelReveal = () => {
      window.clearTimeout(revealTimer)
      revealTimer = undefined
    }

    const revealFloating = () => {
      if (revealTimer !== undefined) return
      const remaining = floatingAfter - performance.now()
      if (remaining <= 0) {
        setMode('floating')
        return
      }
      revealTimer = window.setTimeout(() => {
        revealTimer = undefined
        setMode('floating')
      }, remaining)
    }

    const hide = () => {
      setMode((current) => current === 'top' ? 'top-hidden' : current === 'floating' ? 'hidden' : current)
    }

    const handleScroll = () => {
      const y = Math.max(0, window.scrollY)
      const delta = y - previousY
      const topThreshold = isHome ? 24 : 80
      if (previousY <= topThreshold && y > topThreshold) {
        // Allow the 300 ms exit animation to finish before revealing the floating header.
        floatingAfter = performance.now() + 450
      }
      previousY = y

      if (y <= topThreshold) {
        cancelReveal()
        setMode('top')
        upwardDistance = 0
        downwardDistance = 0
      } else if (y <= 80) {
        cancelReveal()
        hide()
        upwardDistance = 0
        downwardDistance = 0
      } else if (delta > 0) {
        cancelReveal()
        upwardDistance = 0
        downwardDistance += delta
        if (downwardDistance >= 15) hide()
      } else if (delta < 0) {
        downwardDistance = 0
        upwardDistance -= delta
        if (upwardDistance >= 50) revealFloating()
      }
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      cancelReveal()
      window.removeEventListener('scroll', handleScroll)
    }
  }, [isHome])

  const isTop = mode === 'top' || mode === 'top-hidden'
  const isHidden = mode === 'hidden' || mode === 'top-hidden'

  return (
    <>
      <div className="h-[100px] shrink-0 bg-canvas sm:h-16" aria-hidden="true" />
      <header
        inert={isHidden}
        data-mode={isHidden ? 'hidden' : mode}
        className={`pointer-events-none fixed inset-x-0 top-0 z-50 transition-[transform,opacity] duration-300 motion-reduce:transition-none ${
          isHidden ? '-translate-y-full opacity-0' : isTop ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-100'
        }`}
      >
        <div className={isTop ? 'border-b border-zinc-200/80 bg-canvas' : 'mx-auto max-w-[1200px] px-3.5 sm:px-6 md:px-8'}>
          <div className={`mx-auto grid max-w-[1200px] grid-cols-[1fr_auto] items-center gap-x-3 sm:flex sm:gap-x-5 ${
            isHidden ? 'pointer-events-none' : 'pointer-events-auto'
          } ${
            isTop
              ? 'px-4 py-2 sm:h-16 sm:px-6 sm:py-0 md:px-8'
              : 'rounded-3xl border border-zinc-200 bg-white/95 px-4 py-2 shadow-sm backdrop-blur-md sm:rounded-full sm:px-5'
          }`}>
            <Link href="/" className="inline-flex w-fit items-center gap-2 rounded-md text-sm font-medium text-zinc-950 hover:text-zinc-600">
              <span className="relative size-8 shrink-0 overflow-hidden rounded-full border border-zinc-200 bg-zinc-100">
                <Image src="/assets/png/avatar.png" alt="" fill sizes="32px" className="object-cover" />
              </span>
              <span>{locale === 'vi' ? 'Nguyễn Đức Vĩ' : 'Vi Nguyen'}</span>
            </Link>

            <nav aria-label={t('primary')} className="col-span-2 row-start-2 flex flex-wrap items-center gap-x-4 text-xs font-medium text-zinc-700 sm:ml-auto sm:gap-x-5 sm:text-sm">
              {links.map(({ href, label }) => {
                const active = href !== '/#projects' && (pathname === href || pathname.startsWith(`${href}/`))
                return (
                  <Link
                    key={href}
                    href={href}
                    aria-current={active ? (pathname === href ? 'page' : 'true') : undefined}
                    className={label === 'contact'
                      ? 'inline-flex min-h-9 items-center rounded-full bg-zinc-950 px-3.5 text-white hover:bg-zinc-800'
                      : `inline-flex min-h-9 items-center hover:text-zinc-950 hover:underline hover:underline-offset-4 ${active ? 'text-zinc-950 underline underline-offset-4' : ''}`}
                  >
                    {t(label)}
                  </Link>
                )
              })}
              <a href={cvUrl || '/assets/cv.pdf'} target="_blank" rel="noreferrer" className="inline-flex min-h-9 items-center hover:text-zinc-950 hover:underline hover:underline-offset-4">CV</a>
            </nav>

            {(isHome || ['/about', '/contact', '/blog'].includes(pathname)) && (
              <div className="col-start-2 row-start-1 justify-self-end sm:border-l sm:border-zinc-200 sm:pl-4">
                <LanguageSwitcher />
              </div>
            )}
          </div>
        </div>
      </header>
    </>
  )
}
