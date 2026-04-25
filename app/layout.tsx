import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: 'PrepEdge — AI Interview Prep for Senior Professionals',
  description:
    'AI-powered mock interviews and expert coaching for AVP, VP, and Director-level professionals in finance, banking, and consulting.',
  keywords: ['interview prep', 'AI interview', 'executive coaching', 'finance interviews', 'banking'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  )
}
