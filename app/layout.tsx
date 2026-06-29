import type { Metadata } from 'next'
import './globals.css'
import '../styles/animations.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: {
    default: 'Nexus Studio — Digital Design & Development',
    template: '%s | Nexus Studio',
  },
  description:
    'Nexus Studio is a premium digital design and development studio crafting exceptional web experiences, brands, and products.',
  keywords: [
    'digital studio',
    'web design',
    'development',
    'branding',
    'UI UX',
    'creative agency',
  ],
  authors: [{ name: 'Nexus Studio' }],
  openGraph: {
    title: 'Nexus Studio — Digital Design & Development',
    description:
      'Crafting premium digital experiences for forward-thinking brands.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nexus Studio — Digital Design & Development',
    description:
      'Crafting premium digital experiences for forward-thinking brands.',
  },
  icons: {
    icon: '/favicon.svg',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background text-primary antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
