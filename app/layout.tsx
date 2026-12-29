import type { Metadata } from 'next'
import { Inter, Inter_Tight, IBM_Plex_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { ScrollProgressAndTop } from '@/components/scroll-progress-and-top'
import { AmbientScrollBackdrop } from '@/components/ambient-scroll-backdrop'
import { ContactProvider } from '@/components/contact-modal'
import { DetailPopupProvider } from '@/components/detail-popup-modal'
import { ThemeProvider } from '@/components/theme-provider'
import { Toaster } from 'sonner'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
})

const interTight = Inter_Tight({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-inter-tight',
  display: 'swap',
})

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-ibm-plex-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Farell Elghifari Putratama — Portfolio',
  description:
    'Multidisciplinary engineer bridging naval architecture, energy systems, operations, technology, and business.',
  icons: {
    icon: [
      {
        url: '/images/favicon-light.png',
        media: '(prefers-color-scheme: light)',
        type: 'image/png',
      },
      {
        url: '/images/favicon-dark.png',
        media: '(prefers-color-scheme: dark)',
        type: 'image/png',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    shortcut: '/images/favicon-dark.png',
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${interTight.variable} ${ibmPlexMono.variable}`}
    >
      <body className="font-sans antialiased w-full overflow-x-hidden bg-background text-foreground">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          storageKey="fep-theme"
        >
          <ContactProvider>
            <DetailPopupProvider>
              <AmbientScrollBackdrop />
              <Navbar />

              <main className="relative z-10 w-full min-h-screen">
                {children}
              </main>

              <Footer />
              <ScrollProgressAndTop />
              <Toaster />
            </DetailPopupProvider>
          </ContactProvider>
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  )
}
