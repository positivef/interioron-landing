import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Analytics } from '@vercel/analytics/react'
import './globals.css'

export const metadata: Metadata = {
  title: 'InteriorON - 우리 아파트에 어울리는 인테리어, 딱 찾아드립니다',
  description: '내 집 구조에 딱 맞는 시공 사례, 시공자의 철학까지 담긴 공간을 만나보세요. 잠실엘스, 반포자이 등 실제 아파트별 시공 사례와 맞춤형 스타일 추천을 제공합니다.',
  keywords: '인테리어, 아파트 인테리어, 시공 사례, 포트폴리오, 맞춤형 인테리어, 잠실엘스, 반포자이, 인테리어 추천',
  authors: [{ name: 'InteriorON' }],
  creator: 'InteriorON',
  publisher: 'InteriorON',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://interioron.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'InteriorON - 우리 아파트에 어울리는 인테리어, 딱 찾아드립니다',
    description: '내 집 구조에 딱 맞는 시공 사례, 시공자의 철학까지 담긴 공간을 만나보세요. 잠실엘스, 반포자이 등 실제 아파트별 시공 사례와 맞춤형 스타일 추천을 제공합니다.',
    url: 'https://interioron.com',
    siteName: 'InteriorON',
    locale: 'ko_KR',
    type: 'website',
    images: [
      {
        url: '/interior-bg.jpg',
        width: 1200,
        height: 630,
        alt: 'InteriorON - 아파트 인테리어 매칭 서비스',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'InteriorON - 우리 아파트에 어울리는 인테리어, 딱 찾아드립니다',
    description: '내 집 구조에 딱 맞는 시공 사례, 시공자의 철학까지 담긴 공간을 만나보세요.',
    images: ['/interior-bg.jpg'],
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
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ko">
      <head>
        <style>{`
html {
  font-family: ${GeistSans.style.fontFamily};
  --font-sans: ${GeistSans.variable};
  --font-mono: ${GeistMono.variable};
}
        `}</style>
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
