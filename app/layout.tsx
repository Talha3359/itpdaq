import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { ThemeProvider } from '@/components/ThemeProvider'
import I18nProvider from '@/components/I18nProvider'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'ITPDAQ - Investment and Trading Platform',
  description: 'Modern fintech platform for stock trading, market analysis, and investment education. Professional trading platform with real-time market data visualization.',
  keywords: ['trading', 'stocks', 'investment', 'fintech', 'market data', 'portfolio'],
  authors: [{ name: 'ITPDAQ' }],
  openGraph: {
    title: 'ITPDAQ - Investment and Trading Platform',
    description: 'Modern fintech platform for trading and investment education',
    type: 'website',
    url: 'https://itpdaq.com',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <I18nProvider>
          <ThemeProvider>
            <div className="flex flex-col min-h-screen">
              <Navbar />
              <main className="flex-1">
                {children}
              </main>
              <Footer />
            </div>
          </ThemeProvider>
        </I18nProvider>
      </body>
    </html>
  )
}
