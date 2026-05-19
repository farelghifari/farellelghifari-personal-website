import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { Navbar } from '@/components/navbar'
import { DesktopPageNav } from '@/components/desktop-page-nav'
import { Footer } from '@/components/footer'
import { CursorGlow } from '@/components/cursor-glow'
import { ScrollProgressAndTop } from '@/components/scroll-progress-and-top'

import { ThemeProvider } from '@/components/theme-provider'
import { SystemThemeSync } from '@/components/system-theme-sync'

import { Toaster } from 'sonner'
import './globals.css'

const _geistSans = Geist({ subsets: ['latin'], display: 'swap', })
const _geistMono = Geist_Mono({ subsets: ['latin'], display: 'swap', })

export const metadata: Metadata = {
  title: 'Farell Elghifari Putratama - Professional Portfolio',
  description:
    'Professional portfolio showcasing multidisciplinary engineering expertise, business leadership, and research contributions',
  icons: {
    icon: [
      {
        url: '/images/logo-light.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/images/logo-dark.png',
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased w-full overflow-x-hidden">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
        >
          {}
          <SystemThemeSync />
          <CursorGlow />
          <ScrollProgressAndTop />

          <Navbar />
          <DesktopPageNav />

          <main className="w-full h-full top-0 bg-transparent relative z-10">
            {children}
          </main>

          {/* Dynamic Premium Glassmorphic Mesh Background */}
          <div className="fixed inset-0 -z-20 overflow-hidden pointer-events-none bg-background transition-colors duration-500">
            {/* Ambient Base Glows */}
            <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] rounded-full bg-primary/20 blur-[130px] dark:bg-primary/25 animate-float-slow" />
            <div className="absolute top-[25%] right-[-10%] w-[70%] h-[70%] rounded-full bg-accent/20 blur-[140px] dark:bg-accent/20 animate-float-medium" />
            <div className="absolute bottom-[-10%] left-[10%] w-[65%] h-[65%] rounded-full bg-primary/15 blur-[150px] dark:bg-primary/20 animate-float-reverse" />
            <div className="absolute top-[55%] left-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-500/15 blur-[120px] dark:bg-indigo-500/20 animate-float-slow" />
          </div>

          <Footer />
          <Toaster />
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  )
}