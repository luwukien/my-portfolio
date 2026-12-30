import type { Metadata, Viewport } from 'next'
import { Literata } from 'next/font/google'

export type Lang = 'en' | 'vi'

export const literata = Literata({
  subsets: ['latin', 'latin-ext', 'vietnamese'],
  axes: ['opsz'],
  variable: '--font-serif',
})

const copy = {
  en: {
    path: '/',
    locale: 'en_US',
    title: 'Chi Kien Luu | AI Engineer',
    description:
      'Chi Kien Luu (luwukien) works on bringing AI to production at EGP Vietnam and studies Software Engineering at FPT University.',
  },
  vi: {
    path: '/vi',
    locale: 'vi_VN',
    title: 'Chi Kien Luu | AI Engineer',
    description:
      'Chi Kien Luu (luwukien) đưa AI vào thực tế tại EGP Việt Nam và là sinh viên ngành Kỹ thuật phần mềm tại Đại học FPT.',
  },
} as const

export function siteMetadata(lang: Lang): Metadata {
  const { path, locale, title, description } = copy[lang]
  return {
    metadataBase: new URL('https://www.luwukien.tech'),
    title,
    description,
    keywords: ['Chi Kien Luu', 'luwukien', 'AI Engineer', 'RAG', 'FPT University'],
    authors: [{ name: 'Chi Kien Luu' }],
    creator: 'Chi Kien Luu',
    publisher: 'Chi Kien Luu',
    alternates: {
      canonical: path,
      languages: { en: '/', vi: '/vi', 'x-default': '/' },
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
    openGraph: { type: 'website', locale, url: path, title, description, siteName: 'luwukien' },
    twitter: { card: 'summary', title, description, creator: '@luwukien' },
    category: 'technology',
  }
}

export const siteViewport: Viewport = {
  themeColor: '#ffffff',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}
