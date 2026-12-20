import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter_Tight, JetBrains_Mono } from 'next/font/google'
import { Toaster } from '@/components/ui/sonner'
import './globals.css'

const interTight = Inter_Tight({ subsets: ['latin'], variable: '--font-inter-tight' })
const jetbrains = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains' })

export const metadata: Metadata = {
  title: {
    default: 'Shubham Gupta — Senior Software Engineer',
    template: '%s — Shubham Gupta',
  },
  description:
    'Shubham Gupta is a Senior Software Engineer and Full Stack Developer with ~7 years building scalable web and mobile applications with React, Next.js, Node.js, GraphQL and AWS.',
  keywords: [
    'Shubham Gupta',
    'Senior Software Engineer',
    'Full Stack Developer',
    'React',
    'Next.js',
    'Node.js',
    'TypeScript',
    'GraphQL',
  ],
  authors: [{ name: 'Shubham Gupta' }],
  generator: 'v0.app',
  openGraph: {
    title: 'Shubham Gupta — Senior Software Engineer',
    description: 'Building scalable digital experiences across web and mobile.',
    type: 'profile',
  },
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
  colorScheme: 'dark',
  themeColor: '#0a0f1c',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${interTight.variable} ${jetbrains.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        <Toaster theme="dark" position="bottom-right" />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
