import React from "react"
import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { StructuredData } from '@/components/structured-data'
import { BreadcrumbSchema, LocalBusinessSchema } from '@/components/seo-enhancements'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL('https://rideshield.com'),
  title: 'Premium Motorcycle Helmets | RideShield - Safety & Style',
  description: 'Discover premium motorcycle helmets with cutting-edge technology. Professional protection, superior comfort, and elegant design for demanding riders. Get your helmet today.',
  keywords: 'premium motorcycle helmets, safety helmets, ECE certified helmets, motorcycle protection, rider safety, high-quality helmets',
  referrer: 'strict-origin-when-cross-origin',
  creator: 'RideShield',
  publisher: 'RideShield',
  robots: 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1',
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
    userScalable: true,
  },
  openGraph: {
    title: 'Premium Motorcycle Helmets | RideShield',
    description: 'Premium helmets engineered for safety, comfort, and style',
    type: 'website',
    locale: 'en_US',
    siteName: 'RideShield',
    images: [
      {
        url: '/hero-helmet-horizontal.jpg',
        width: 1200,
        height: 630,
        alt: 'Premium motorcycle helmet - passion for the road',
        type: 'image/jpeg',
      },
    ],
    url: 'https://rideshield.com',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Premium Motorcycle Helmets | RideShield',
    description: 'Safety, comfort, and style for serious riders',
    images: ['/hero-helmet-horizontal.jpg'],
    creator: '@RideShield',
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
  alternates: {
    canonical: 'https://rideshield.com',
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <StructuredData />
        <BreadcrumbSchema />
        <LocalBusinessSchema />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              // Clean up browser extension attributes that cause hydration mismatches
              const cleanupExtensionAttrs = () => {
                document.querySelectorAll('[fdprocessedid]').forEach(el => {
                  el.removeAttribute('fdprocessedid')
                })
              }
              cleanupExtensionAttrs()
              const observer = new MutationObserver(cleanupExtensionAttrs)
              observer.observe(document.documentElement, { 
                attributes: true, 
                subtree: true, 
                attributeFilter: ['fdprocessedid'] 
              })
            `,
          }}
        />
      </head>
      <body className={`font-sans antialiased dark bg-background text-foreground`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
