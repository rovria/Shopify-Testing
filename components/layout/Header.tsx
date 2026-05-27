'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import { Collection } from '@/lib/shopify/types'
import { useCart } from '@/context/CartContext'
import { useCustomer } from '@/context/CustomerContext'
import { useSearch } from '@/context/SearchContext'

interface HeaderProps {
  collections: Collection[]
}

const TICKER_TEXT =
  '• FREE SHIPPING NATIONWIDE TODAY  •  WORLDWIDE EXCLUSIVE SALES TODAY  '

const MEGA_LINKS = [
  { label: 'MENS',        href: '/collections/mens'        },
  { label: 'WOMENS',      href: '/collections/womens'      },
  { label: 'ACCESSORIES', href: '/collections/accessories' },
  { label: 'SS/2026',     href: '/collections/ss-2026'     },
]

function SearchIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="11" cy="11" r="7.5" />
      <path d="M21 21l-4-4" />
    </svg>
  )
}

function AccountIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
    </svg>
  )
}

function BagIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 01-8 0" />
    </svg>
  )
}

function AnnouncementTicker() {
  const doubled = TICKER_TEXT + TICKER_TEXT
  return (
    <div className="bg-black overflow-hidden py-1.75">
      <div className="flex w-max animate-marquee">
        <span className="shrink-0 font-serif text-[10px] tracking-[0.18em] uppercase text-white whitespace-nowrap">
          {doubled}
        </span>
        <span className="shrink-0 font-serif text-[10px] tracking-[0.18em] uppercase text-white whitespace-nowrap" aria-hidden>
          {doubled}
        </span>
      </div>
    </div>
  )
}

export default function Header({ collections: _collections }: HeaderProps) {
  const [megaOpen, setMegaOpen]   = useState(false)
  const [hidden,   setHidden]     = useState(false)
  const prevScrollY               = useRef(0)
  const closeTimer                = useRef<ReturnType<typeof setTimeout> | null>(null)
  const { openCart, cart }        = useCart()
  const { customer }              = useCustomer()
  const { openSearch }            = useSearch()
  const itemCount                 = cart?.totalQuantity ?? 0

  /* ── Hide-on-scroll ─────────────────────────────────────────── */
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      if (y > prevScrollY.current && y > 80) {
        setHidden(true)
      } else if (y < prevScrollY.current) {
        setHidden(false)
      }
      prevScrollY.current = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* ── Mega menu ──────────────────────────────────────────────── */
  function openMega() {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    setMegaOpen(true)
  }
  function scheduleMegaClose() {
    closeTimer.current = setTimeout(() => setMegaOpen(false), 120)
  }
  useEffect(() => () => { if (closeTimer.current) clearTimeout(closeTimer.current) }, [])
  useEffect(() => {
    if (!megaOpen) return
    function onKey(e: KeyboardEvent) { if (e.key === 'Escape') setMegaOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [megaOpen])

  return (
    <>
      {/* ── Fixed header wrapper with hide-on-scroll ─────────── */}
      <motion.div
        animate={{ y: hidden ? '-100%' : 0 }}
        transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] as const }}
        className="fixed top-0 left-0 right-0 z-50"
      >
        {/* Announcement ticker */}
        <AnnouncementTicker />

        {/* Main nav bar */}
        <header className="bg-white border-b border-[#E5E5E5] h-11">
          <div className="max-w-screen-2xl mx-auto px-6 md:px-10 h-full flex items-center justify-between relative">

            {/* LEFT — nav links */}
            <nav className="flex items-center gap-7">
              <Link
                href="/collections"
                className="font-serif text-[10px] tracking-[0.18em] uppercase text-black hover:text-stone-400 transition-colors duration-200"
              >
                ALL
              </Link>

              <div
                onMouseEnter={openMega}
                onMouseLeave={scheduleMegaClose}
              >
                <button
                  onClick={() => setMegaOpen((o) => !o)}
                  className="font-serif text-[10px] tracking-[0.18em] uppercase text-black hover:text-stone-400 transition-colors duration-200"
                >
                  EXPLORE
                </button>
              </div>

              <Link
                href="/collections/ss-2026"
                className="font-serif text-[10px] tracking-[0.18em] uppercase text-black hover:text-stone-400 transition-colors duration-200"
              >
                SS/2026
              </Link>
            </nav>

            {/* CENTER — wordmark */}
            <Link
              href="/"
              className="absolute left-1/2 -translate-x-1/2 font-serif text-[15px] font-semibold tracking-[0.22em] uppercase text-black select-none"
            >
              MILIOS
            </Link>

            {/* RIGHT — icon actions */}
            <div className="flex items-center gap-5">
              <button
                onClick={openSearch}
                aria-label="Search"
                className="text-black hover:text-stone-400 transition-colors duration-200"
              >
                <SearchIcon />
              </button>

              <Link
                href={customer ? '/account' : '/account/login'}
                aria-label={customer ? 'My account' : 'Sign in'}
                className="text-black hover:text-stone-400 transition-colors duration-200"
              >
                <AccountIcon />
              </Link>

              <button
                onClick={openCart}
                aria-label={`Open bag — ${itemCount} item${itemCount === 1 ? '' : 's'}`}
                className="relative text-black hover:text-stone-400 transition-colors duration-200"
              >
                <BagIcon />
                {itemCount > 0 && (
                  <span className="absolute -top-1 -right-1.5 min-w-3.5 h-3.5 bg-black text-white rounded-full text-[8px] flex items-center justify-center font-serif leading-none px-0.5">
                    {itemCount}
                  </span>
                )}
              </button>
            </div>

          </div>
        </header>

        {/* Mega menu — inside the animated wrapper so it hides with the nav */}
        <AnimatePresence>
          {megaOpen && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.25, 0.1, 0.25, 1] as const }}
              onMouseEnter={openMega}
              onMouseLeave={scheduleMegaClose}
              className="bg-white border-b border-[#E5E5E5] px-6 md:px-10 py-8"
            >
              <nav className="max-w-screen-2xl mx-auto flex flex-col gap-3">
                {MEGA_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMegaOpen(false)}
                    className="font-serif text-[28px] md:text-[34px] tracking-[0.06em] uppercase text-black hover:text-stone-400 transition-colors duration-200 w-fit leading-tight"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>

      </motion.div>

      {/* Spacer — ticker (~28px) + nav (44px) = 72px */}
      <div className="h-18" aria-hidden />
    </>
  )
}
