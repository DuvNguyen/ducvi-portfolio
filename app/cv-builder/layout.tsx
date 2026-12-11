import { siteUrl } from '@/i18n/metadata'
import '../globals.css'
import '@/sass/main.scss'

export const metadata = { metadataBase: new URL(siteUrl) }

export default function ToolLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
