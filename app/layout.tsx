import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.pausetv.app'),
  title: 'Pause TeeVee | A media player, beautifully made',
  description: 'A media player for the M3U playlist or Xtream Codes source you already use. Program guide, multi-view, offline downloads and cloud sync on iPhone, Apple TV and Fire TV.',
  manifest: '/site.webmanifest',
  icons: {
    icon: [
      { url: '/favicon.ico', type: 'image/x-icon', sizes: 'any' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/icon.png', type: 'image/png', sizes: '1024x1024' },
    ],
    apple: [{ url: '/apple-touch-icon.png', type: 'image/png', sizes: '1024x1024' }],
  },
  appleWebApp: {
    capable: true,
    title: 'Pause TeeVee',
    statusBarStyle: 'black-translucent',
  },
  openGraph: {
    type: 'website',
    url: '/',
    title: 'Pause TeeVee | A media player, beautifully made',
    description: 'A media player for the M3U playlist or Xtream Codes source you already use. Program guide, multi-view, offline downloads and cloud sync on iPhone, Apple TV and Fire TV.',
    siteName: 'Pause TeeVee',
    images: [{ url: '/og-image.png', width: 1731, height: 909, alt: 'Pause TeeVee cinematic television experience' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pause TeeVee | A media player, beautifully made',
    description: 'A media player for the M3U playlist or Xtream Codes source you already use. Program guide, multi-view, offline downloads and cloud sync on iPhone, Apple TV and Fire TV.',
    images: ['/og-image.png'],
  },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>
}
