'use client'

import { useEffect, useState, type CSSProperties } from 'react'
import { useTranslations } from 'next-intl'
import { ClipboardCheck, Database, FileText, Monitor, Pause, Play, RotateCcw, Route } from 'lucide-react'

const stepIcons = [Monitor, Route, Database, FileText, ClipboardCheck]
const lastStep = stepIcons.length - 1

export function CareFlowRequestWalkthrough() {
  const t = useTranslations('CareFlowWalkthrough')
  const [activeStep, setActiveStep] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const isLastStep = activeStep === lastStep
  const progress = `${(activeStep / lastStep) * 100}%`
  const PlaybackIcon = isPlaying ? Pause : isLastStep ? RotateCcw : Play

  useEffect(() => {
    if (!isPlaying) return

    const timer = window.setTimeout(() => {
      const nextStep = activeStep + 1
      setActiveStep(nextStep)
      if (nextStep === lastStep) setIsPlaying(false)
    }, 2200)

    return () => window.clearTimeout(timer)
  }, [activeStep, isPlaying])

  function togglePlayback() {
    if (isLastStep) setActiveStep(0)
    setIsPlaying(!isPlaying)
  }

  return (
    <section
      id="follow-the-request"
      aria-labelledby="follow-the-request-heading"
      className="scroll-mt-28 rounded-[28px] border border-black/[0.06] bg-white p-6 shadow-2xs sm:rounded-[40px] sm:p-10 md:p-12"
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h3 id="follow-the-request-heading" className="text-2xl font-extrabold tracking-tight text-zinc-950 sm:text-3xl">
            {t('title')}
          </h3>
          <p className="mt-2 max-w-lg text-sm leading-relaxed text-zinc-600 sm:text-base">
            {t('intro')}
          </p>
        </div>

        <button
          type="button"
          onClick={togglePlayback}
          className="inline-flex min-h-11 min-w-[6.5rem] items-center justify-center gap-2 rounded-full bg-zinc-950 px-4 text-sm font-semibold text-white transition-colors hover:bg-zinc-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-900"
        >
          <PlaybackIcon className="size-4" aria-hidden="true" />
          {t(isPlaying ? 'pause' : isLastStep ? 'replay' : activeStep === 0 ? 'play' : 'resume')}
        </button>
      </div>

      <div className="relative mt-6 md:mt-8">
        <div className="absolute bottom-7 left-[21px] top-7 w-0.5 rounded-full bg-zinc-200 md:inset-x-[10%] md:bottom-auto md:top-[21px] md:h-0.5 md:w-auto" aria-hidden="true">
          <div
            className="absolute left-1/2 top-[var(--progress)] size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#4d577c] motion-safe:transition-[left,top] motion-safe:duration-500 motion-safe:ease-out md:left-[var(--progress)] md:top-1/2"
            style={{ '--progress': progress } as CSSProperties}
          />
        </div>

        <ol className="relative md:grid md:grid-cols-5">
          {stepIcons.map((Icon, index) => {
            const isActive = index === activeStep
            return (
              <li key={index}>
                <button
                  type="button"
                  aria-current={isActive ? 'step' : undefined}
                  onClick={() => {
                    setActiveStep(index)
                    setIsPlaying(false)
                  }}
                  className="group flex h-14 w-full items-center gap-3 rounded-xl text-left text-sm font-semibold text-zinc-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 md:h-auto md:flex-col md:gap-2.5 md:text-center"
                >
                  <span className={`relative z-10 grid size-11 shrink-0 place-items-center rounded-full border motion-safe:transition-colors motion-safe:duration-500 ${isActive ? 'border-[#4d577c] bg-[#eff1f8] text-[#394266]' : 'border-zinc-200 bg-white text-zinc-500 group-hover:border-zinc-500 group-hover:text-zinc-900'}`}>
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  {t(`steps.${index}.title`)}
                </button>
              </li>
            )
          })}
        </ol>
      </div>

      <div aria-live="polite" aria-atomic="true" className="mt-5 min-h-[8.5rem] rounded-2xl border border-zinc-200/80 bg-zinc-50 px-4 py-3.5 sm:min-h-24 sm:px-5">
        <p className="font-mono text-xs font-semibold text-[#394266]">{t('progress', { step: activeStep + 1, total: stepIcons.length })} · {t(`steps.${activeStep}.title`)}</p>
        <p className="mt-1.5 text-sm leading-relaxed text-zinc-700">{t(`steps.${activeStep}.detail`)}</p>
      </div>
    </section>
  )
}
