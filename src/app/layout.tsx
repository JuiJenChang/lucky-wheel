import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '每日幸運轉盤',
  description: '每天轉動一次，看看今天的幸運獎項！',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="zh-TW">
      <body className="min-h-screen bg-gradient-to-b from-purple-50 to-pink-50">
        {children}
      </body>
    </html>
  )
}
