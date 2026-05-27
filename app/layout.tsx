import type { Metadata } from 'next'
import { Space_Grotesk, Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/layout/Header'
import CartDrawer from '@/components/cart/CartDrawer'
import { CartProvider } from '@/context/CartContext'
import { CustomerProvider } from '@/context/CustomerContext'
import { WishlistProvider } from '@/context/WishlistContext'
import { SearchProvider } from '@/context/SearchContext'
import SearchOverlay from '@/components/search/SearchOverlay'
import Footer from '@/components/layout/Footer'
import PageTransition from '@/components/layout/PageTransition'
import { getCollections } from '@/lib/shopify'

const fontHeading = Space_Grotesk({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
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
    template: '%s | MILIOS',
    default: 'MILIOS — SS/2026',
  },
  description: 'Archive. Collection. Identity.',
  openGraph: {
    type: 'website',
    siteName: 'MILIOS',
    title: 'MILIOS — SS/2026',
    description: 'Archive. Collection. Identity.',
  },
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const collections = await getCollections(8)

  return (
    <html lang="en" className={`${fontHeading.variable} ${fontSans.variable}`}>
      <body className="bg-white text-black font-sans">
        <CustomerProvider>
          <WishlistProvider>
            <CartProvider>
              <SearchProvider>
                <Header collections={collections} />
                <CartDrawer />
                <SearchOverlay />
                <PageTransition>
                  {children}
                </PageTransition>
                <Footer collections={collections} />
              </SearchProvider>
            </CartProvider>
          </WishlistProvider>
        </CustomerProvider>
      </body>
    </html>
  )
}
