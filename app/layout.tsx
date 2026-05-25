import type { Metadata } from 'next'
import { Cormorant_Garamond, Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/layout/Header'
import CartDrawer from '@/components/cart/CartDrawer'
import { CartProvider } from '@/context/CartContext'
import { CustomerProvider } from '@/context/CustomerContext'
import { WishlistProvider } from '@/context/WishlistContext'
import Footer from '@/components/layout/Footer'
import PageTransition from '@/components/layout/PageTransition'
import { getCollections } from '@/lib/shopify'

const fontSerif = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-serif-var',
  display: 'swap',
})

const fontSans = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-sans-var',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    template: '%s | MAISON',
    default:  'MAISON — Luxury Ready-to-Wear',
  },
  description: 'Considered design. Enduring quality.',
  openGraph: {
    type:        'website',
    siteName:    'MAISON',
    title:       'MAISON — Luxury Ready-to-Wear',
    description: 'Considered design. Enduring quality.',
  },
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const collections = await getCollections(8)

  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${fontSerif.variable} ${fontSans.variable}`}>
      <body className="bg-cream text-black font-sans">
        <CustomerProvider>
          <WishlistProvider>
            <CartProvider>
              <Header collections={collections} />
              <CartDrawer />
              <PageTransition>
                {children}
              </PageTransition>
              <Footer collections={collections} />
            </CartProvider>
          </WishlistProvider>
        </CustomerProvider>
      </body>
    </html>
  )
}
