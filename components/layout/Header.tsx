'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'
import { useCart } from '@/context/CartContext'
import { useCustomer } from '@/context/CustomerContext'
import { useWishlist } from '@/context/WishlistContext'
import { Collection } from '@/lib/shopify/types'

interface HeaderProps {
  collections: Collection[]
}

function AccountIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
    </svg>
  )
}

function HeartIconOutline() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M12 21C12 21 3 14.5 3 8.5a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6-9 12.5-9 12.5z" />
    </svg>
  )
}

export default function Header({ collections }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  const { openCart, cart }   = useCart()
  const { customer }         = useCustomer()
  const { count: wishCount } = useWishlist()

  const itemCount = cart?.totalQuantity ?? 0

  const navLinks = [
    ...collections.slice(0, 4).map(c => ({ label: c.title, href: `/collections/${c.handle}` })),
    { label: 'All', href: '/collections' },
  ]

  const leftLinks  = navLinks.slice(0, 2)
  const rightLinks = navLinks.slice(2)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  return (
    <>
      <motion.header
        animate={{
          backgroundColor: scrolled ? '#F2F0EB' : 'rgba(242, 240, 235, 0)',
          borderBottomColor: scrolled ? '#E8E4DC' : 'rgba(232, 228, 220, 0)',
        }}
        transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] as const }}
        className="fixed top-0 left-0 right-0 z-50 h-(--header-height) border-b flex items-center"
      >
        <div className="w-full max-w-480 mx-auto px-6 md:px-10 lg:px-16">
          <div className="flex items-center justify-between">

            {/* LEFT: hamburger (mobile) + desktop left nav */}
            <div className="flex items-center gap-6">
              <button
                onClick={() => setMenuOpen(true)}
                aria-label="Open menu"
                className="lg:hidden flex flex-col gap-1.25 p-1"
              >
                <span className="w-5 h-px bg-black block" />
                <span className="w-5 h-px bg-black block" />
              </button>

              <nav className="hidden lg:flex items-center gap-8">
                {leftLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="font-sans text-xs tracking-widest uppercase text-stone-600 hover:text-black transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>

            {/* CENTER: Logo */}
            <Link href="/" className="absolute left-1/2 -translate-x-1/2">
              <span className="font-serif text-xl tracking-widest uppercase text-black select-none">
                MAISON
              </span>
            </Link>

            {/* RIGHT: desktop nav + icons */}
            <div className="flex items-center gap-5 md:gap-6">
              <nav className="hidden lg:flex items-center gap-8">
                {rightLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="font-sans text-xs tracking-widest uppercase text-stone-600 hover:text-black transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>

              {/* Wishlist icon */}
              <Link
                href="/wishlist"
                aria-label={`Wishlist — ${wishCount} items`}
                className="relative text-stone-600 hover:text-black transition-colors duration-300"
              >
                <HeartIconOutline />
                {wishCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 bg-black text-white rounded-full text-[8px] flex items-center justify-center font-sans leading-none">
                    {wishCount}
                  </span>
                )}
              </Link>

              {/* Account icon */}
              <Link
                href={customer ? '/account' : '/account/login'}
                aria-label={customer ? `Account — ${customer.firstName}` : 'Sign in'}
                className={cn(
                  'text-stone-600 hover:text-black transition-colors duration-300',
                  customer && 'text-black'
                )}
              >
                <AccountIcon />
              </Link>

              {/* Cart */}
              <button
                onClick={openCart}
                aria-label={`Open cart — ${itemCount} items`}
                className="font-sans text-xs tracking-widest uppercase text-stone-600 hover:text-black transition-colors duration-300 flex items-center gap-2"
              >
                Cart
                <motion.span
                  key={itemCount}
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className={cn(
                    'w-4 h-4 rounded-full text-[10px] flex items-center justify-center',
                    itemCount > 0 ? 'bg-black text-white' : 'bg-stone-200 text-stone-500'
                  )}
                >
                  {itemCount}
                </motion.span>
              </button>
            </div>

          </div>
        </div>
      </motion.header>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 bg-black/20 z-50 lg:hidden"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.4, ease: [0.19, 1, 0.22, 1] as const }}
              className="fixed top-0 left-0 bottom-0 z-50 w-70 bg-cream flex flex-col lg:hidden"
            >
              <div className="flex justify-end p-6">
                <button
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                  className="font-sans text-xs tracking-widest uppercase"
                >
                  Close
                </button>
              </div>

              <nav className="flex flex-col px-8 gap-6 flex-1">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.06, duration: 0.4 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="font-serif text-3xl tracking-tight hover:text-stone-500 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>

              {/* Mobile menu footer — account + wishlist links */}
              <div className="px-8 pb-10 pt-6 border-t border-stone-200 flex gap-6">
                <Link
                  href="/wishlist"
                  onClick={() => setMenuOpen(false)}
                  className="font-sans text-xs tracking-widest uppercase text-stone-500 hover:text-black transition-colors"
                >
                  Wishlist{wishCount > 0 && ` (${wishCount})`}
                </Link>
                <Link
                  href={customer ? '/account' : '/account/login'}
                  onClick={() => setMenuOpen(false)}
                  className="font-sans text-xs tracking-widest uppercase text-stone-500 hover:text-black transition-colors"
                >
                  {customer ? 'Account' : 'Sign In'}
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
