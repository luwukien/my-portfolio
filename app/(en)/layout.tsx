import { literata, siteMetadata, siteViewport } from '@/lib/site'

import '../globals.css'

export const metadata = siteMetadata('en')
export const viewport = siteViewport

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={literata.variable}>
      <body className="font-serif antialiased">{children}</body>
    </html>
  )
}
