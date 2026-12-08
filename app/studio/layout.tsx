import '../globals.css'
import '@/sass/main.scss'

export default function ToolLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
