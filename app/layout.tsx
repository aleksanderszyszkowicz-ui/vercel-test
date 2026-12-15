import type { Metadata, Viewport } from 'next'
import { Inter, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'

const _inter = Inter({ subsets: ["latin", "latin-ext"], variable: "--font-inter" });
const _geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

export const metadata: Metadata = {
  title: 'M-Rail Infrastructure',
  description: 'M-Rail Infrastructure - profesjonalne uslugi budowlane i infrastrukturalne.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#000000',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pl">
      <body className={`${_inter.variable} ${_geistMono.variable} font-sans antialiased bg-background`}>
        <Navigation />
        <div className="relative flex min-h-screen">
          {/* Red left stripe - matches logo visual width */}
          <div className="w-20 shrink-0 bg-primary sm:w-32 md:w-40 lg:w-44" />
          {/* Main content */}
          <main className="flex-1 min-w-0 carbon-bg">
            {children}
          </main>
          {/* Red right stripe - matches logo visual width */}
          <div className="w-20 shrink-0 bg-primary sm:w-32 md:w-40 lg:w-44" />
        </div>
        <Footer />
        <Analytics />
      </body>
    </html>
  )
}
