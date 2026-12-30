import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Barlow, Inter } from 'next/font/google'
import './globals.css'

const barlow = Barlow({
  subsets: ['latin', 'latin-ext'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-barlow',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'SensOxy System – Légzésvédelmi és gázkészülék-technikai szakszerviz',
    template: '%s | SensOxy System',
  },
  description:
    'Hordozható gázkészülékek, légzőkészülékek, tüdőautomaták és légzésvédelmi eszközök felülvizsgálata, karbantartása és javítása. Kedvezményes árak önkéntes tűzoltó egyesületeknek.',
  generator: 'v0.app',
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#0e2b4a',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="hu"
      data-scroll-behavior="smooth"
      className={`${barlow.variable} ${inter.variable} bg-background`}
    >
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
