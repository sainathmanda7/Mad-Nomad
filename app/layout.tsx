import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Fraunces, Manrope, IBM_Plex_Mono } from 'next/font/google'
import './globals.css'
import { CustomCursor } from '@/components/ui/custom-cursor'
import { Preloader } from '@/components/mad-nomad/preloader'
import { HeritageSchema } from '@/components/mad-nomad/seo-schema'

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
})

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
})

const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-plex-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Mad & Nomad Backpackers Hostel — Coonoor',
  description:
    'A heritage bungalow in the Nilgiris with its own waterfall and no small talk. Premium rustic backpacker stays in Coonoor, Tamil Nadu.',
  generator: 'v0.app',
}

export const viewport: Viewport = {
  themeColor: '#132821',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${manrope.variable} ${plexMono.variable} bg-paper`}
    >
      <body className="font-sans antialiased">
        <HeritageSchema />
        <Preloader />
        <CustomCursor />
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
