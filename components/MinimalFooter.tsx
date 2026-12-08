import React from 'react'
import type { Locale } from '@/i18n/routing'
import type { ProfileData } from '@/lib/defaultData'

interface MinimalFooterProps {
  profile: ProfileData
  locale?: Locale
}

export function MinimalFooter({ profile, locale = 'en' }: MinimalFooterProps) {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="w-full max-w-[1200px] mx-auto px-3.5 sm:px-6 md:px-8 py-6 sm:py-10">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-zinc-500 font-medium border-t border-black/[0.05] pt-6 sm:pt-8 text-center sm:text-left">
        {/* Left: Clean Copyright */}
        <p className="tracking-tight text-zinc-500">
          &copy; {currentYear} {profile.name || 'Vi Nguyen'}. {locale === 'vi' ? 'Bảo lưu mọi quyền.' : 'All rights reserved.'}
        </p>

        {/* Right: Minimal Social Navigation */}
        <div className="flex items-center flex-wrap justify-center sm:justify-end gap-3 sm:gap-6">
          {(profile.socialLinks && profile.socialLinks.length > 0
            ? profile.socialLinks
            : [
                { name: 'LinkedIn', url: profile.linkedin },
                { name: 'GitHub', url: profile.github },
              ]
          ).map((social, idx) => (
            <React.Fragment key={social.name || idx}>
              {idx > 0 && <span className="text-zinc-300">/</span>}
              <a
                href={social.url}
                target="_blank"
                rel="noreferrer"
                className="hover:text-zinc-950 transition-colors"
              >
                {social.name}
              </a>
            </React.Fragment>
          ))}
          <span className="text-zinc-300">/</span>
          <a
            href={`mailto:${profile.email}`}
            className="hover:text-zinc-950 transition-colors"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  )
}
