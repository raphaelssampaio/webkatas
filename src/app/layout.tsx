import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">🌐</text></svg>`

export const metadata: Metadata = {
  title: 'WebKatas',
  description: 'Learn HTML, CSS and JavaScript by doing',
  icons: {
    icon: `data:image/svg+xml,${encodeURIComponent(faviconSvg)}`
  }
}

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-background`}>{children}</body>
    </html>
  )
}
