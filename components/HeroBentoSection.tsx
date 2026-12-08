'use client'

import { useTranslations } from 'next-intl'
import React, { useCallback, useEffect, useMemo, useState } from 'react'
import Image from 'next/image'
import { LanguageSwitcher } from './LanguageSwitcher'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import type { ProfileData } from '@/lib/defaultData'
import {
  containerVariants,
  itemVariants,
  pillButtonVariants,
} from '@/lib/motion'

interface HeroBentoSectionProps {
  profile: ProfileData
}

function TypingGreeting({ greeting, onComplete }: { greeting: string; onComplete: () => void }) {
  const [characterCount, setCharacterCount] = useState(0)
  const [isDissolving, setIsDissolving] = useState(false)
  const prefersReducedMotion = useReducedMotion()
  const characters = useMemo(() => (
    typeof Intl.Segmenter === 'function'
      ? Array.from(new Intl.Segmenter().segment(greeting), ({ segment }) => segment)
      : Array.from(greeting)
  ), [greeting])
  const isTyping = !prefersReducedMotion && characterCount < characters.length
  const visibleText = isTyping ? characters.slice(0, characterCount).join('') : greeting

  useEffect(() => {
    const timer = isTyping
      ? window.setTimeout(() => setCharacterCount(characterCount + 1), 28)
      : window.setTimeout(() => {
          if (prefersReducedMotion) onComplete()
          else setIsDissolving(true)
        }, 3000)
    return () => window.clearTimeout(timer)
  }, [characterCount, isTyping, onComplete, prefersReducedMotion])

  return (
    <>
      <span className="sr-only">{greeting}</span>
      <div
        aria-hidden="true"
        className="relative break-words text-center font-mono text-xs leading-relaxed text-zinc-800 sm:text-sm"
      >
        <span className="invisible">{greeting}</span>
        <span
          className={`absolute inset-0 whitespace-pre-wrap ${isDissolving ? 'animate-[portrait-greeting-dissolve_360ms_ease-out_forwards]' : ''}`}
          onAnimationEnd={onComplete}
        >
          {visibleText}
        </span>
      </div>
    </>
  )
}

export function HeroBentoSection({ profile }: HeroBentoSectionProps) {
  const t = useTranslations('Hero')
  const [copied, setCopied] = useState(false)
  const [greetingRun, setGreetingRun] = useState<number | null>(null)
  const hideGreeting = useCallback(() => setGreetingRun(null), [])
  const displayEmail = profile.email || 'contact@vinguyen.id.vn'

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(displayEmail)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section className="w-full pt-3.5 sm:pt-6 md:pt-8 pb-4 sm:pb-6 px-3.5 sm:px-6 md:px-8 max-w-[1200px] mx-auto">
      {/* Main Soft Bento Card */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative bg-white rounded-[28px] sm:rounded-[36px] md:rounded-[44px] border border-black/[0.06] shadow-sm p-6 sm:p-10 md:p-14 overflow-hidden"
      >
        {/* Top Navigation Row */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 pb-6 sm:pb-12 text-xs sm:text-sm"
        >
          {/* Left: Email, Copy, and CV Action Buttons */}
          <div className="flex items-center flex-wrap gap-2 sm:gap-2.5 justify-center sm:justify-start max-w-full">
            <span className="text-zinc-600 font-medium text-xs sm:text-sm select-all max-w-[210px] sm:max-w-none truncate">
              {displayEmail}
            </span>

            {/* Copy Button */}
            <motion.button
              variants={pillButtonVariants}
              initial="rest"
              whileHover="hover"
              whileTap="tap"
              onClick={handleCopyEmail}
              className="inline-flex items-center justify-center min-h-[32px] px-3.5 py-1 rounded-full border border-zinc-200 bg-white text-zinc-700 text-xs sm:text-sm font-medium hover:bg-zinc-50 transition-colors cursor-pointer shadow-2xs"
              aria-label={t('copyEmail')}
            >
              <AnimatePresence mode="wait" initial={false}>
                {copied ? (
                  <motion.span
                    key="copied"
                    initial={{ opacity: 0, y: -2 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 2 }}
                    className="text-zinc-950 font-medium"
                  >
                    {t('copied')}
                  </motion.span>
                ) : (
                  <motion.span
                    key="copy"
                    initial={{ opacity: 0, y: -2 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 2 }}
                  >
                    {t('copy')}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

            {/* CV Download / View Button */}
            <motion.a
              variants={pillButtonVariants}
              initial="rest"
              whileHover="hover"
              whileTap="tap"
              href={profile.cvUrl || '/assets/cv.pdf'}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center min-h-[32px] px-3.5 py-1 rounded-full border border-zinc-200 bg-white text-zinc-700 text-xs sm:text-sm font-medium hover:bg-zinc-50 transition-colors shadow-2xs"
            >
              CV
            </motion.a>
          </div>

          {/* Right: Clean Navigation & Links */}
          <div className="flex items-center flex-wrap justify-center sm:justify-end gap-x-3 gap-y-1 sm:gap-x-5 text-zinc-500 font-medium text-xs sm:text-sm">
            <a
              href="#projects"
              className="hover:text-zinc-950 transition-colors py-1"
            >
              {t('projects')}
            </a>
            <span className="text-zinc-300 font-light">/</span>
            {(profile.socialLinks && profile.socialLinks.length > 0
              ? profile.socialLinks
              : [
                  { name: 'LinkedIn', url: profile.linkedin },
                  { name: 'GitHub', url: profile.github },
                ]
            ).map((social, idx) => (
              <React.Fragment key={social.name || idx}>
                {idx > 0 && <span className="text-zinc-300 font-light">/</span>}
                <a
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-zinc-950 transition-colors py-1"
                >
                  {social.name}
                </a>
              </React.Fragment>
            ))}
            <span className="text-zinc-300 font-light">/</span>
            <a
              href={`mailto:${displayEmail}`}
              className="hover:text-zinc-950 transition-colors py-1"
            >
              Email
            </a>
            <div className="flex shrink-0 items-center gap-3 sm:gap-5">
              <span className="h-3 w-px bg-zinc-200" aria-hidden="true" />
              <LanguageSwitcher />
            </div>
          </div>
        </motion.div>

        {/* Center Hero Content */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto py-2 sm:py-4">
          <motion.div variants={itemVariants} className="relative mb-5 sm:mb-7">
            <div
              id="portrait-greeting"
              aria-live="polite"
              className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-3 w-56 -translate-x-1/2 sm:w-72"
            >
              {greetingRun !== null && (
                <TypingGreeting key={greetingRun} greeting={profile.portraitGreeting} onComplete={hideGreeting} />
              )}
            </div>
            <button
              type="button"
              aria-label={t('greeting', { name: profile.name || 'Vi Nguyen' })}
              aria-expanded={greetingRun !== null}
              aria-controls="portrait-greeting"
              onClick={() => setGreetingRun((run) => (run ?? 0) + 1)}
              className="relative block size-24 cursor-pointer overflow-hidden rounded-full border-2 border-zinc-200/90 bg-zinc-100 shadow-md ring-4 ring-black/[0.02] transition-colors hover:border-zinc-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-900 sm:size-28"
            >
              <Image
                src="/assets/png/avatar.png"
                alt=""
                fill
                sizes="(min-width: 640px) 112px, 96px"
                className="object-cover"
                priority
              />
            </button>
          </motion.div>

          {/* Clean, Bold Hero Heading */}
          <motion.h1
            variants={itemVariants}
            className="text-[28px] sm:text-4xl md:text-5xl lg:text-[52px] font-bold tracking-tight text-zinc-950 leading-[1.2] sm:leading-[1.16] max-w-2xl sm:max-w-3xl"
          >
            {profile.heroHeadline || 'Building RESTful APIs, maintainable backends, and distributed systems.'}
          </motion.h1>

          {/* Subtitle / Bio */}
          <motion.p
            variants={itemVariants}
            className="mt-4 sm:mt-5 text-base sm:text-lg text-zinc-600 max-w-2xl leading-relaxed font-normal"
          >
            {profile.heroBio}
          </motion.p>

          {/* Primary CTA Button */}
          <motion.div variants={itemVariants} className="mt-7 sm:mt-10">
            <motion.a
              variants={pillButtonVariants}
              initial="rest"
              whileHover="hover"
              whileTap="tap"
              href="#projects"
              className="inline-flex items-center gap-2.5 rounded-full bg-zinc-950 px-8 py-3.5 sm:px-10 sm:py-4.5 text-base sm:text-lg font-semibold text-white hover:bg-zinc-800 transition-all shadow-md hover:shadow-lg cursor-pointer group"
            >
              {t('explore')}
              <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 text-zinc-400 group-hover:text-white transition-colors" />
            </motion.a>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
