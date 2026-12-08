'use client'

import { ArrowLeft, ChevronDown } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import { useTranslations } from 'next-intl'
import { useEffect, useRef, useState, type MouseEvent } from 'react'
import type { ArticleHeading } from '@/lib/article-headings'

type SectionLink = Pick<ArticleHeading, 'id' | 'title'>

export function ArticleTableOfContents({ sections }: { sections: SectionLink[] }) {
  const t = useTranslations('Blog')
  const [activeId, setActiveId] = useState<string>()
  const desktopList = useRef<HTMLDivElement>(null)
  const mobileDetails = useRef<HTMLDetailsElement>(null)

  useEffect(() => {
    const headings = sections.flatMap(({ id }) => {
      const element = document.getElementById(id)
      return element ? [{ id, element }] : []
    })
    if (!headings.length) return

    let frame = 0
    function scheduleUpdate() {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        const offset = parseFloat(getComputedStyle(headings[0].element).scrollMarginTop) + 12
        const current = headings.findLast(({ element }) => element.getBoundingClientRect().top <= offset)
        setActiveId(current?.id)
      })
    }

    scheduleUpdate()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    window.addEventListener('hashchange', scheduleUpdate)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      window.removeEventListener('hashchange', scheduleUpdate)
    }
  }, [sections])

  useEffect(() => {
    const list = desktopList.current
    const active = list?.querySelector('[aria-current="location"]')
    if (!list || !active || !list.clientHeight) return
    const entry = active.getBoundingClientRect()
    const panel = list.getBoundingClientRect()
    if (entry.top < panel.top) list.scrollTop += entry.top - panel.top
    if (entry.bottom > panel.bottom) list.scrollTop += entry.bottom - panel.bottom
  }, [activeId])

  function selectSection(event: MouseEvent<HTMLAnchorElement>, id: string) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
    if (mobileDetails.current?.open) mobileDetails.current.open = false
    setActiveId(id)
  }

  const links = (
    <ol className="ml-px border-l border-zinc-300">
      {sections.map(({ id, title }) => (
        <li key={id}>
          <a
            href={`#${encodeURIComponent(id)}`}
            aria-current={id === activeId ? 'location' : undefined}
            onClick={(event) => selectSection(event, id)}
            className="relative -ml-px block border-l-2 border-transparent py-2.5 pl-4 pr-3 text-[15px] leading-[1.45] text-zinc-600 transition-colors [overflow-wrap:anywhere] hover:text-zinc-950 aria-[current=location]:border-teal-700 aria-[current=location]:font-semibold aria-[current=location]:text-zinc-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px]"
          >
            {title}
          </a>
        </li>
      ))}
    </ol>
  )

  return (
    <div data-article-contents className="min-w-0 self-start xl:sticky xl:top-24">
      <details ref={mobileDetails} className="group rounded-2xl border border-zinc-200/80 bg-white xl:hidden">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-2xl px-4 py-3 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 [&::-webkit-details-marker]:hidden">
          {t('contents')}
          <ChevronDown size={16} aria-hidden="true" className="text-zinc-500 group-open:rotate-180" />
        </summary>
        <nav aria-label={t('contents')} className="border-t border-zinc-200/80 p-2.5">
          {links}
        </nav>
      </details>

      <nav aria-label={t('contents')} className="hidden py-2 xl:block">
        <p className="mb-4 text-lg font-semibold leading-tight tracking-tight text-zinc-950">{t('contents')}</p>
        <div
          ref={desktopList}
          data-lenis-prevent
          className="max-h-[calc(100dvh-14rem)] overflow-y-auto overscroll-contain [scrollbar-width:thin]"
        >
          {links}
        </div>
        <Link
          href="/blog"
          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-zinc-600 hover:text-zinc-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          <ArrowLeft size={14} aria-hidden="true" />
          {t('allArticles')}
        </Link>
      </nav>
    </div>
  )
}
