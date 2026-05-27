'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Collection } from '@/lib/shopify/types'
import NewsletterModal from '@/components/newsletter/NewsletterModal'

const LEFT_LINKS = [
  { label: 'ABOUT',     href: '/about'     },
  { label: 'INSTAGRAM', href: 'https://instagram.com' },
  { label: 'TRACKING',  href: '/tracking'  },
]

const RIGHT_LINKS = [
  { label: 'CUSTOMER RELATIONS', href: '/contact' },
  { label: 'LEGAL',              href: '/terms'   },
]

interface FooterProps {
  collections: Collection[]
}

export default function Footer({ collections: _collections }: FooterProps) {
  const [newsletterOpen, setNewsletterOpen] = useState(false)

  return (
    <>
      <footer className="bg-black text-white">

        {/* ── Main link row ────────────────────────────────────────── */}
        <div className="max-w-screen-2xl mx-auto px-6 md:px-10 h-11 flex items-center justify-between">

          <nav className="flex items-center gap-8">
            {LEFT_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-serif text-[10px] tracking-[0.18em] uppercase text-white/80 hover:text-white transition-colors duration-200"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <nav className="flex items-center gap-8">
            {/* Newsletter — opens modal instead of navigating */}
            <button
              onClick={() => setNewsletterOpen(true)}
              className="font-serif text-[10px] tracking-[0.18em] uppercase text-white/80 hover:text-white transition-colors duration-200"
            >
              NEWSLETTER
            </button>

            {RIGHT_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-serif text-[10px] tracking-[0.18em] uppercase text-white/80 hover:text-white transition-colors duration-200"
              >
                {link.label}
              </Link>
            ))}
          </nav>

        </div>

        {/* ── Bottom attribution row ───────────────────────────────── */}
        <div className="border-t border-white/10 max-w-screen-2xl mx-auto px-6 md:px-10 h-9 flex items-center justify-between">
          <p className="font-serif text-[9px] tracking-[0.16em] uppercase text-white/40">
            © MILIOS STUDIOS LTD.
          </p>
          <p className="font-serif text-[9px] tracking-[0.16em] uppercase text-white/40">
            SITE /MKGT
          </p>
        </div>

      </footer>

      <NewsletterModal
        open={newsletterOpen}
        onClose={() => setNewsletterOpen(false)}
      />
    </>
  )
}
