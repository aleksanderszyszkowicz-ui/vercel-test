import type { Metadata, Viewport } from 'next'
import { Inter, Archivo, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'

const inter = Inter({ subsets: ['latin', 'latin-ext'], variable: '--font-inter' })
const archivo = Archivo({
  subsets: ['latin', 'latin-ext'],
  weight: ['600', '700', '800'],
  variable: '--font-archivo',
})
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })

const SITE_URL = 'https://m-rail.pl'
const SITE_DESCRIPTION =
  'Wynajem sprzętu kolejowego — naprężacze szyn GEISMAR TH70, wózki kolejowe — oraz wykonawstwo robót torowych i peronowych. M-Rail Infrastructure, Wrocław.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'M-Rail Infrastructure — wynajem sprzętu kolejowego i wykonawstwo',
    template: '%s | M-Rail Infrastructure',
  },
  description: SITE_DESCRIPTION,
  applicationName: 'M-Rail Infrastructure',
  openGraph: {
    type: 'website',
    locale: 'pl_PL',
    url: SITE_URL,
    siteName: 'M-Rail Infrastructure',
    title: 'M-Rail Infrastructure — wynajem sprzętu kolejowego i wykonawstwo',
    description: SITE_DESCRIPTION,
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'M-Rail Infrastructure' }],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon-48.png', type: 'image/png', sizes: '48x48' },
      { url: '/icon-96.png', type: 'image/png', sizes: '96x96' },
      { url: '/icon-192.png', type: 'image/png', sizes: '192x192' },
      { url: '/icon-512.png', type: 'image/png', sizes: '512x512' },
    ],
    apple: '/apple-icon.png',
  },
}

/** Dane strukturalne dla Google: nazwa strony, firma, logo, adres, telefony. */
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: 'M-Rail Infrastructure',
      alternateName: ['M-Rail', 'M Rail Infrastructure'],
      inLanguage: 'pl-PL',
    },
    {
      '@type': 'LocalBusiness',
      '@id': `${SITE_URL}/#firma`,
      name: 'M-RAIL INFRASTRUCTURE Sp. z o.o.',
      alternateName: 'M-Rail Infrastructure',
      url: SITE_URL,
      logo: `${SITE_URL}/icon-512.png`,
      image: `${SITE_URL}/og-image.png`,
      description: SITE_DESCRIPTION,
      email: 'biuro@m-rail.pl',
      telephone: ['+48792031180', '+48530565817'],
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'ul. Zakładowa 11M/2U',
        postalCode: '50-231',
        addressLocality: 'Wrocław',
        addressCountry: 'PL',
      },
      taxID: '8952269400',
      areaServed: 'PL',
      knowsAbout: [
        'wynajem naprężaczy szyn',
        'naprężacze kolejowe GEISMAR TH70',
        'wynajem wózków kolejowych',
        'roboty torowe',
        'montaż peronów',
        'regulacja naprężeń w torze bezstykowym',
      ],
    },
  ],
}

export const viewport: Viewport = {
  themeColor: '#ffffff',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pl">
      <body
        className={`${inter.variable} ${archivo.variable} ${geistMono.variable} bg-background font-sans antialiased`}
      >
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Navigation />
        <main className="min-h-[60vh]">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  )
}
