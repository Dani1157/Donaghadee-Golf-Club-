import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import SmoothScroll from '@/components/layout/SmoothScroll'
import FloatingButton from '@/components/layout/FloatingButton'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Donaghadee Golf Club - Championship Links Course',
  description: 'Experience one of Ireland\'s finest links courses. 18 holes, par 71, 5904 yards of championship golf on the beautiful County Down coast.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <SmoothScroll />
        {children}
        <FloatingButton />
      </body>
    </html>
  )
}
