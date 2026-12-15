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

export const metadata: Metadata = {
  title: {
    default: 'M-Rail Infrastructure — budowa infrastruktury kolejowej',
    template: '%s | M-Rail Infrastructure',
  },
  description:
    'M-Rail Infrastructure — kompleksowe wykonawstwo infrastruktury kolejowej i obiektów inżynierii lądowej. Budowa i renowacja linii kolejowych, wynajem sprzętu, projektowanie.',
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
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
        <Navigation />
        <main className="min-h-[60vh]">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  )
}
