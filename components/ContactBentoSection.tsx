'use client'

import { useTranslations } from 'next-intl'
import React from 'react'
import Link from 'next/link'
import { Link as LocalizedLink } from '@/i18n/navigation'
import { motion } from 'framer-motion'
import { ArrowUpRight, FileText, Mail } from 'lucide-react'
import type { ProfileData } from '@/lib/defaultData'
import { pillButtonVariants } from '@/lib/motion'

const MotionLink = motion.create(LocalizedLink)

interface ContactBentoSectionProps {
  profile: ProfileData
}

export function ContactBentoSection({ profile }: ContactBentoSectionProps) {
  const t = useTranslations('Contact')

  return (
    <section id="contact" className="w-full py-8 sm:py-12 md:py-16 px-3.5 sm:px-6 md:px-8 max-w-[1200px] mx-auto">
      {/* Contact Bento Card */}
      <div className="relative bg-white rounded-[28px] sm:rounded-[36px] md:rounded-[44px] border border-black/[0.06] shadow-sm p-6 sm:p-12 md:p-16 text-center overflow-hidden">
        {/* Section Heading */}
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-zinc-950 leading-tight max-w-2xl mx-auto">
          {profile.contactHeading || "Let's discuss how I can bring value to your engineering team"}
        </h2>

        {/* Divider */}
        <div className="w-16 sm:w-28 md:w-32 h-px bg-zinc-200 mx-auto my-5 sm:my-8" />

        {/* Subtitle / Note */}
        <p className="text-sm sm:text-base md:text-lg text-zinc-600 max-w-xl mx-auto leading-relaxed font-normal">
          {profile.contactSubtitle ||
            'Open for backend engineering roles, technical discussions, and architectural collaboration.'}
        </p>

        {/* Action Buttons Row */}
        <div className="mt-7 sm:mt-10 flex flex-wrap items-center justify-center gap-3 sm:gap-4 max-w-xl mx-auto">
          {/* Contact page link */}
          <MotionLink
            variants={pillButtonVariants}
            initial="rest"
            whileHover="hover"
            whileTap="tap"
            href="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-zinc-950 px-6 py-3 sm:px-7 sm:py-3.5 text-sm sm:text-base font-semibold text-white hover:bg-zinc-800 transition-colors shadow-sm"
          >
            <Mail className="w-4 h-4 text-zinc-300" />
            {t('pageHeading')}
            <ArrowUpRight className="w-4 h-4 text-zinc-400" />
          </MotionLink>

          {/* CV Download Button */}
          <motion.a
            variants={pillButtonVariants}
            initial="rest"
            whileHover="hover"
            whileTap="tap"
            href={profile.cvUrl || '/assets/cv.pdf'}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-zinc-200 bg-white px-5 py-3 sm:px-6 sm:py-3.5 text-sm sm:text-base font-medium text-zinc-800 hover:bg-zinc-50 transition-colors shadow-2xs"
          >
            <FileText className="w-4 h-4 text-zinc-500" />
            {t('download')}
          </motion.a>

          {/* LinkedIn Action Button */}
          {profile.linkedin && (
            <motion.a
              variants={pillButtonVariants}
              initial="rest"
              whileHover="hover"
              whileTap="tap"
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-zinc-200 bg-white px-5 py-3 sm:px-6 sm:py-3.5 text-sm sm:text-base font-medium text-zinc-800 hover:bg-zinc-50 transition-colors shadow-2xs"
            >
              LinkedIn
              <ArrowUpRight className="w-4 h-4 text-zinc-400" />
            </motion.a>
          )}
        </div>
        <Link
          href="/cv-builder"
          className="mt-5 inline-flex min-h-10 items-center gap-1.5 rounded-md px-2 text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-950 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          {t('builder')}
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </section>
  )
}
