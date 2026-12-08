import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { MinimalFooter } from '@/components/MinimalFooter'
import { defaultProfile } from '@/lib/defaultData'

export default function NotFound({ locale = 'en' }: { locale?: 'en' | 'vi' } = {}) {
  return (
    <div className="flex min-h-svh flex-col bg-canvas">
      <section
        aria-labelledby="not-found-heading"
        className="mx-auto flex w-full max-w-[1200px] flex-1 items-center px-3.5 py-6 sm:px-6 sm:py-10 md:px-8"
      >
        <div className="flex w-full flex-col items-center rounded-[28px] border border-black/[0.06] bg-surface px-6 py-16 text-center shadow-sm sm:rounded-[36px] sm:px-10 sm:py-20 md:rounded-[44px] md:py-24">
          <h1
            id="not-found-heading"
            className="text-[clamp(5rem,15vw,10rem)] font-extrabold leading-none tracking-tighter text-zinc-950"
          >
            404
          </h1>
          <p className="mt-5 max-w-lg text-pretty text-base leading-relaxed text-zinc-600 sm:text-lg">
            {locale === 'vi' ? 'Không tìm thấy trang bạn đang tìm.' : 'Sorry, maybe we are not thinking of the same place!'}
          </p>
          <Link
            href={locale === 'vi' ? '/vi' : '/'}
            className="mt-8 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-zinc-950 px-6 py-3 text-sm font-semibold tracking-wide text-white transition-colors hover:bg-zinc-800 focus-visible:ring-2 focus-visible:ring-zinc-950 focus-visible:ring-offset-4 motion-reduce:transition-none"
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4 shrink-0" />
            {locale === 'vi' ? 'VỀ TRANG CHỦ' : 'GO BACK HOME'}
          </Link>
        </div>
      </section>
      <MinimalFooter profile={defaultProfile} locale={locale} />
    </div>
  )
}
