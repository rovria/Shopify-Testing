'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ShopifyImage } from '@/lib/shopify/types'

interface HeroProps {
  image?: ShopifyImage | null
  title?: string
}

export default function Hero({ image, title }: HeroProps) {
  return (
    <section className="relative h-screen -mt-18 overflow-hidden bg-stone-900">

      {/* ── Background image (Shopify-managed) ─────────────────────── */}
      {image ? (
        <Image
          src={image.url}
          alt={image.altText ?? title ?? 'MILIOS collection'}
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />
      ) : (
        <div className="absolute inset-0 bg-stone-900" />
      )}

      {/* Subtle dark overlay for legibility */}
      <div className="absolute inset-0 bg-black/30" />

      {/* ── Bottom content ─────────────────────────────────────────── */}
      <div className="absolute bottom-0 left-0 right-0 px-6 md:px-10 pb-10 md:pb-14 flex flex-col gap-6">

        {/* Label */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.19, 1, 0.22, 1] as const }}
          className="font-serif text-[10px] tracking-[0.22em] uppercase text-white/70"
        >
          EXPERIENCE THE NEW 2026 COLLECTION
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.38, ease: [0.19, 1, 0.22, 1] as const }}
          className="flex items-center gap-3"
        >
          <Link
            href="/collections/ss-2026"
            className="font-serif text-[10px] tracking-[0.18em] uppercase text-white border border-white/70 px-7 py-3 hover:bg-white hover:text-black transition-colors duration-300"
          >
            DISCOVER NOW
          </Link>
          <Link
            href="/collections"
            className="font-serif text-[10px] tracking-[0.18em] uppercase text-white border border-white/70 px-7 py-3 hover:bg-white hover:text-black transition-colors duration-300"
          >
            LATEST COLLECTION
          </Link>
        </motion.div>

      </div>

    </section>
  )
}
