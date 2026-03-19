import type { Metadata, Viewport } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter'
})

const spaceGrotesk = Space_Grotesk({ 
  subsets: ['latin'],
  variable: '--font-space-grotesk'
})

export const metadata: Metadata = {
  title: 'Stdili – AI Powered Smart Learning Platform | stdli.com',
  description: 'Learn smarter, connect better, grow faster with Stdili. AI Tutor, Smart Notes, Practice Exams, Mentor Network, and more.',
  keywords: ['education', 'AI learning', 'smart notes', 'practice exams', 'study app', 'stdili'],
  authors: [{ name: 'Stdili Team' }],
  openGraph: {
    title: 'Stdili – AI Powered Smart Learning Platform',
    description: 'Learn smarter, connect better, grow faster with Stdili.',
    url: 'https://stdli.com',
    siteName: 'Stdili',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Stdili – AI Powered Smart Learning Platform',
    description: 'Learn smarter, connect better, grow faster with Stdili.',
  },
}

export const viewport: Viewport = {
  themeColor: '#1a1625',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${spaceGrotesk.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
