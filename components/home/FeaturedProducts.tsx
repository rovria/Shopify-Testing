// components/home/FeaturedProducts.tsx
//
// Receives products from the server (passed down from page.tsx).
// Client component — handles the scroll-triggered entrance animation.
//
// Data flow:
//   page.tsx (server) → fetches products from Shopify
//       ↓ passes as props
//   FeaturedProducts (client) → renders with animation

'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ProductCard as ProductCardType } from '@/lib/shopify/types'
import ProductCard from '@/components/product/ProductCard'
import Link from 'next/link'

interface FeaturedProductsProps {
  products: ProductCardType[]
}

export default function FeaturedProducts({ products }: FeaturedProductsProps) {
  // useInView triggers animation when the section scrolls into view.
  // once: true means it only triggers once — it won't re-animate on scroll back up.
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-10% 0px' })

  if (!products.length) return null

  return (
    <section ref={ref} className="px-6 md:px-10 lg:px-16 py-22 md:py-30">

      {/* ── SECTION HEADER ─────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
        className="flex items-end justify-between mb-12"
      >
        <div>
          <p className="font-sans text-xs tracking-widest uppercase text-stone-400 mb-3">
            Just Arrived
          </p>
          <h2 className="font-serif text-4xl md:text-5xl tracking-tighter">
            New Arrivals
          </h2>
        </div>

        <Link
          href="/collections/new-arrivals"
          className="hidden md:block font-sans text-xs tracking-widest uppercase text-stone-500 hover:text-black transition-colors duration-300 mb-2"
        >
          View All →
        </Link>
      </motion.div>

      {/* ── PRODUCT GRID ───────────────────────────────────────── */}
      {/*
        * Grid breakdown:
        *   mobile:  2 columns (standard for fashion mobile)
        *   tablet:  3 columns
        *   desktop: 4 columns
        *
        * gap-x and gap-y are intentionally different:
        *   horizontal gap is tight (columns feel connected)
        *   vertical gap is generous (breathing room between rows)
      */}
      <div className={[
        'grid',
        'grid-cols-2 md:grid-cols-3 lg:grid-cols-4',
        'gap-x-4 md:gap-x-6',
        'gap-y-12 md:gap-y-16',
      ].join(' ')}>
        {products.map((product, i) => (
          <ProductCard
            key={product.id}
            product={product}
            index={i}
            // First 4 images are above the fold — prioritize for LCP
            priority={i < 4}
          />
        ))}
      </div>

      {/* Mobile "View All" — shown below grid on small screens */}
      <div className="mt-12 text-center md:hidden">
        <Link
          href="/collections/new-arrivals"
          className="font-sans text-xs tracking-widest uppercase border-b border-black pb-0.5"
        >
          View All
        </Link>
      </div>

    </section>
  )
}