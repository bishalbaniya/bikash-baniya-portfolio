import type { Metadata } from 'next'
import { Cormorant_Garamond, Manrope, Noto_Serif_Devanagari } from 'next/font/google'
import './globals.css'

const display = Cormorant_Garamond({
  variable: '--font-cormorant-garamond',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
  fallback: ['Georgia', 'Cambria', 'Times New Roman', 'serif'],
})

const body = Manrope({
  variable: '--font-manrope',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  display: 'swap',
  fallback: ['system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
})

const devanagari = Noto_Serif_Devanagari({
  variable: '--font-noto-serif-devanagari',
  subsets: ['devanagari'],
  weight: ['200', '300', '400', '500', '600', '700'],
  display: 'swap',
  fallback: ['Georgia', 'serif'],
})

import { getSiteSettings } from '@/lib/queries/settings'

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings()
  const iconUrl = settings?.favicon_url || '/bikash-icon.png'

  return {
    title: {
      default: 'Bikash Baniya',
      template: '%s | Bikash Baniya',
    },
    description:
      "A personal website of Bikash Baniya's memories, poems, and experiences from Manahari to South Korea.",
    icons: {
      icon: [{ url: iconUrl }],
      shortcut: [{ url: iconUrl }],
      apple: [{ url: iconUrl }],
    },
  }
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${devanagari.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">{children}</body>
    </html>
  )
}
