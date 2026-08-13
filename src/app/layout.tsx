import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-playfair',
})

export const metadata: Metadata = {
  title: 'StyleCut Salon | Premium Hair & Beard Services',
  description: 'Professional haircuts, beard trims, hair styling, and grooming services. Book your appointment today.',
  keywords: ['salon', 'haircut', 'beard trim', 'hair styling', 'grooming', 'barbershop'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} antialiased`}>
      <body className="min-h-screen bg-cream-50 text-warm-900">
        {children}
      </body>
    </html>
  )
}