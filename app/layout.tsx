import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { LanguageProvider } from '@/lib/language-context'
import { AIAssistant } from '@/components/ai-assistant'
import { StructuredData } from '@/components/structured-data'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL('https://www.estebanmontesinos.org'),
  title: {
    default: 'Esteban Montesinos | AI Automation Consultant & Software Engineer',
    template: '%s | Esteban Montesinos',
  },
  description: 'AI automation consultant helping companies save $100K+ through intelligent workflow automation, LLM integration, and custom software development. 6+ years of experience in full-stack development and system architecture.',
  keywords: [
    'AI automation consultant',
    'LLM integration developer',
    'workflow automation specialist',
    'RPA consultant',
    'full-stack developer',
    'Python developer',
    'TypeScript developer',
    'React developer',
    'Next.js developer',
    'AI consultant freelance',
    'automation engineer',
    'software consultant',
  ],
  authors: [{ name: 'Esteban Montesinos', url: 'https://www.estebanmontesinos.org' }],
  creator: 'Esteban Montesinos',
  publisher: 'Esteban Montesinos',
  generator: 'v0.app',
  alternates: {
    canonical: 'https://www.estebanmontesinos.org',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    alternateLocale: 'es_ES',
    url: 'https://www.estebanmontesinos.org',
    siteName: 'Esteban Montesinos',
    title: 'Esteban Montesinos | AI Automation Consultant & Software Engineer',
    description: 'AI automation consultant helping companies save $100K+ through intelligent workflow automation, LLM integration, and custom software development.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Esteban Montesinos - AI Automation Consultant',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Esteban Montesinos | AI Automation Consultant',
    description: 'AI automation consultant helping companies save $100K+ through intelligent workflow automation and LLM integration.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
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
  verification: {
    // Replace with the real verification string from
    // https://search.google.com/search-console -> Settings -> Ownership verification -> HTML tag
    google: 'REPLACE_WITH_REAL_GOOGLE_SEARCH_CONSOLE_CODE',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <head>
        <StructuredData />
      </head>
      <body className="font-sans antialiased">
        <LanguageProvider>
          {children}
          <AIAssistant />
        </LanguageProvider>
        <Analytics />
      </body>
    </html>
  )
}