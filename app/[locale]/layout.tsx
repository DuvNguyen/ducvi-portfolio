import type { Metadata } from 'next'
import { hasLocale, NextIntlClientProvider } from 'next-intl'
import { getMessages, setRequestLocale } from 'next-intl/server'
import { siteUrl } from '@/i18n/metadata'
import { routing } from '@/i18n/routing'
import { Header } from '@/components/Header'
import { PointerRipple } from '@/components/PointerRipple'
import { SmoothScrollProvider } from '@/components/SmoothScrollProvider'
import '../globals.css'
import '@/sass/main.scss'

const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Vi Nguyen (duvnguyen) | Nguyễn Đức Vĩ: Software Engineer',
    template: '%s | Vi Nguyen (duvnguyen)',
  },
  description:
    'Portfolio of Vi Nguyen (duvnguyen / Nguyễn Đức Vĩ): Software Engineer specializing in backend systems, distributed architectures, microservices, and modern web applications (Java, Spring Boot, NestJS, TypeScript, PostgreSQL, RabbitMQ, Redis).',
  keywords: [
    'vi nguyen',
    'Vi Nguyen',
    'Nguyễn Đức Vĩ',
    'Nguyen Duc Vi',
    'duvnguyen',
    'DuvNguyen',
    'vi nguyen engineer',
    'vi nguyen backend',
    'duvnguyen portfolio',
    'nducvi',
    'vinguyen',
    'vinguyen portfolio',
    'vi nguyen portfolio',
    'vinguyen.id.vn',
    'https://www.vinguyen.id.vn',
    'Software Engineer',
    'Backend Engineer',
    'Full Stack Developer',
    'Java',
    'Spring Boot',
    'Microservices',
    'NestJS',
    'TypeScript',
    'PostgreSQL',
    'pgvector',
    'RabbitMQ',
    'Redis',
    'Next.js',
    'CareFlow',
    'StudyMate',
    'VietSneaker',
    'Distributed Systems',
  ],
  authors: [{ name: 'Vi Nguyen', url: siteUrl }],
  creator: 'Vi Nguyen (duvnguyen)',
  publisher: 'Vi Nguyen',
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
    title: 'Vi Nguyen (duvnguyen) | Nguyễn Đức Vĩ: Software Engineer',
    description:
      'Portfolio of Vi Nguyen (duvnguyen / Nguyễn Đức Vĩ): Software Engineer specializing in backend systems, distributed architectures, microservices, and modern web applications (Java, Spring Boot, NestJS, TypeScript, PostgreSQL, RabbitMQ, Redis).',
    siteName: 'Vi Nguyen (duvnguyen) Portfolio',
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
    title: 'Vi Nguyen (duvnguyen) | Nguyễn Đức Vĩ: Software Engineer',
    description:
      'Software Engineer specializing in backend systems, distributed architectures, microservices, and modern web applications.',
    creator: '@DuvNguyen',
    images: ['/assets/og-image.png'],
  },
}

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Vi Nguyen (Nguyễn Đức Vĩ)',
  alternateName: ['duvnguyen', 'Nguyễn Đức Vĩ', 'Nguyen Duc Vi', 'DuvNguyen', 'vi nguyen', 'nducvi', 'vinguyen'],
  jobTitle: 'Software Engineer',
  description:
    'Backend & Software Engineer specializing in distributed architectures, Spring Boot, NestJS, PostgreSQL, and responsive web systems.',
  url: siteUrl,
  image: `${siteUrl}/favicon-192x192.png`,
  email: 'nducvi.information@gmail.com',
  sameAs: [
    'https://github.com/DuvNguyen',
    'https://linkedin.com/in/nducviinformation/',
    'https://github.com/ntkhai268/careflow',
  ],
  knowsAbout: [
    'Software Engineering',
    'Backend Architecture',
    'Spring Boot',
    'Microservices',
    'NestJS',
    'TypeScript',
    'PostgreSQL',
    'pgvector',
    'Redis',
    'RabbitMQ',
    'Next.js',
    'Docker',
    'REST APIs',
  ],
}

const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Vi Nguyen (duvnguyen) Portfolio',
  alternateName: ['duvnguyen', 'Vi Nguyen', 'Nguyễn Đức Vĩ', 'Nguyen Duc Vi', 'vinguyen.id.vn'],
  url: siteUrl,
  author: {
    '@type': 'Person',
    name: 'Vi Nguyen',
    alternateName: 'duvnguyen',
  },
}

const sitelinksNavigationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  itemListElement: [
    {
      '@type': 'SiteNavigationElement',
      position: 1,
      name: 'Home',
      description: 'Vi Nguyen (duvnguyen): Software Engineer & Backend Developer Portfolio',
      url: `${siteUrl}/`,
    },
    {
      '@type': 'SiteNavigationElement',
      position: 2,
      name: 'Blog & Engineering Notes',
      description: 'Architectural deep dives, NestJS, Spring Boot, PostgreSQL, and Redis caching',
      url: `${siteUrl}/blog`,
    },
    {
      '@type': 'SiteNavigationElement',
      position: 3,
      name: 'About Vi Nguyen',
      description: 'Background, engineering journey, and technical competencies of Nguyễn Đức Vĩ',
      url: `${siteUrl}/about`,
    },
    {
      '@type': 'SiteNavigationElement',
      position: 4,
      name: 'Contact & Hire',
      description: 'Interview invitation and contact information for Vi Nguyen',
      url: `${siteUrl}/contact`,
    },
  ],
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const requested = (await params).locale
  const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale
  if (locale === 'en') return metadata

  const title = 'Nguyễn Đức Vĩ (duvnguyen) | Kỹ sư phần mềm'
  const description = 'Portfolio của Nguyễn Đức Vĩ, kỹ sư phần mềm tập trung vào backend, hệ thống phân tán và ứng dụng web.'
  return {
    ...metadata,
    title: { default: title, template: '%s | Nguyễn Đức Vĩ' },
    description,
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
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(sitelinksNavigationJsonLd) }}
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
