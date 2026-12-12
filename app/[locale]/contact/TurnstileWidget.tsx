'use client'

import { useEffect, useRef, useState } from 'react'
import Script from 'next/script'
import { useLocale, useTranslations } from 'next-intl'
import { turnstileAction } from './validation'

type Turnstile = {
  render: (container: HTMLElement, options: {
    sitekey: string
    action: string
    language: string
    appearance: 'interaction-only'
    size: 'flexible'
    callback: () => void
    'error-callback': () => void
  }) => string
  remove: (widgetId: string) => void
}

export function TurnstileWidget() {
  const t = useTranslations('ContactForm')
  const locale = useLocale()
  const container = useRef<HTMLDivElement>(null)
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)
  const sitekey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY

  useEffect(() => {
    const api = (window as Window & { turnstile?: Turnstile }).turnstile
    if (!ready || !api || !container.current || !sitekey) return

    const widgetId = api.render(container.current, {
      sitekey,
      action: turnstileAction,
      language: locale,
      appearance: 'interaction-only',
      size: 'flexible',
      callback: () => setFailed(false),
      'error-callback': () => setFailed(true),
    })
    return () => api.remove(widgetId)
  }, [ready, locale, sitekey])

  if (!sitekey) return null

  return (
    <>
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        onReady={() => setReady(true)}
        onError={() => setFailed(true)}
      />
      <div ref={container} />
      {failed && <p role="status" className="text-sm text-red-800">{t('verificationFailed')}</p>}
    </>
  )
}
