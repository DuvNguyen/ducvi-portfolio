import type { Metadata } from 'next'
import { hasLocale, NextIntlClientProvider } from 'next-intl'
import { getMessages, setRequestLocale } from 'next-intl/server'
import { siteUrl } from '@/i18n/metadata'
import { person, personId, personName } from '@/lib/identity'
import { routing } from '@/i18n/routing'
import { Header } from '@/components/Header'
import { PointerRipple } from '@/components/PointerRipple'
import { SmoothScrollProvider } from '@/components/SmoothScrollProvider'
import '../globals.css'
import '@/sass/main.scss'

const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Vi Nguyen (Nguyễn Đức Vĩ) | Software Engineer',
    template: '%s | Vi Nguyen (duvnguyen)',
  },
  description:
    'Personal website of Vi Nguyen (Nguyễn Đức Vĩ, also known as duvnguyen). I write about backend development, system design, and lessons from real-world and personal projects.',
  authors: [{ name: personName, url: '/about' }],
  creator: personName,
  publisher: personName,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
      { url: '/favicon-192x192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [
      { url: '/favicon-192x192.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  manifest: '/site.webmanifest',
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || 'google9c904255966af260',
  },
  openGraph: {
    type: 'profile',
    locale: 'en_US',
    url: siteUrl,
    title: 'Vi Nguyen (Nguyễn Đức Vĩ) | Software Engineer',
    description:
      'Personal website of Vi Nguyen (Nguyễn Đức Vĩ, also known as duvnguyen). I write about backend development, system design, and lessons from real-world and personal projects.',
    siteName: 'Nguyễn Đức Vĩ',
    images: [
      {
        url: '/assets/og-image.png',
        width: 1200,
        height: 630,
        type: 'image/png',
        alt: 'Vi Nguyen (duvnguyen) - Software Engineer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Vi Nguyen (Nguyễn Đức Vĩ) | Software Engineer',
    description:
      'Software Engineer specializing in backend systems, distributed architectures, microservices, and modern web applications.',
    creator: '@DuvNguyen',
    images: ['/assets/og-image.png'],
  },
}

const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: personName,
  alternateName: ['Vi Nguyen', 'duvnguyen'],
  url: new URL('/', siteUrl).href,
  author: { '@id': personId },
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const requested = (await params).locale
  const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale
  if (locale === 'en') return metadata

  const title = 'Nguyễn Đức Vĩ | Kỹ sư phần mềm'
  const description = 'Website cá nhân của Nguyễn Đức Vĩ (Vi Nguyen hay duvnguyen). Mình rất hứng thú với việc phát triển backend, thiết kế hệ thống và những bài học qua các dự án thực thế và dự án cá nhân.'
  return {
    ...metadata,
    title: { default: title, template: '%s | Nguyễn Đức Vĩ' },
    description,
    authors: [{ name: personName, url: '/vi/about' }],
    openGraph: { ...metadata.openGraph, locale: 'vi_VN', title, description, url: '/vi' },
    twitter: { ...metadata.twitter, title, description },
  }
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const requested = (await params).locale
  const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale
  setRequestLocale(locale)
  const messages = await getMessages({ locale })
  return (
    <html lang={locale} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <link rel="alternate" type="text/markdown" href="/llms.txt" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </head>
      <body suppressHydrationWarning>
        <NextIntlClientProvider locale={locale} messages={messages}>
          <SmoothScrollProvider>
            <Header />
            {children}
          </SmoothScrollProvider>
          <PointerRipple />
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
