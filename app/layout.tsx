import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Power Solution - Digital Transformation Architect',
  description: 'Solution Architect & Full-Stack Developer specializing in Power Platform, AI, and Cloud Innovation',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white`}>
        {children}
      </body>
    </html>
  )
}
