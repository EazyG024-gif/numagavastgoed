import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
  style: ['normal', 'italic'],
})

export const metadata: Metadata = {
  metadataBase: new URL('https://numagavastgoed.nl'),
  title: {
    default: 'Numaga Vastgoed | Verhuur, Aanhuur & Vastgoedbeheer in Nijmegen',
    template: '%s | Numaga Vastgoed',
  },
  description:
    'Numaga Vastgoed is uw full-service vastgoedpartner in Nijmegen. Specialisten in verhuur, aanhuur en professioneel vastgoedbeheer. Jarenlange ervaring, persoonlijk contact.',
  keywords: [
    'vastgoed Nijmegen',
    'woning verhuren Nijmegen',
    'appartement huren Nijmegen',
    'vastgoedbeheer Nijmegen',
    'Numaga Vastgoed',
    'kamer huren Nijmegen',
    'studio huren Nijmegen',
  ],
  openGraph: {
    type: 'website',
    locale: 'nl_NL',
    url: 'https://numagavastgoed.nl',
    siteName: 'Numaga Vastgoed',
    title: 'Numaga Vastgoed | Verhuur, Aanhuur & Vastgoedbeheer in Nijmegen',
    description:
      'Uw full-service vastgoedpartner in Nijmegen. Specialisten in verhuur, aanhuur en professioneel vastgoedbeheer.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Numaga Vastgoed | Nijmegen',
    description: 'Full-service vastgoedpartner in Nijmegen.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="nl" className={`${inter.variable} ${playfair.variable}`}>
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
