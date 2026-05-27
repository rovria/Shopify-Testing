'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ShopifyImage } from '@/lib/shopify/types'
import FilterPanel from './FilterPanel'

interface CollectionHeaderProps {
  title: string
  description?: string
  productCount: number
  image?: ShopifyImage | null
}

export default function CollectionHeader({
  title,
  productCount,
  image,
}: CollectionHeaderProps) {
  const [filterOpen, setFilterOpen] = useState(false)

  return (
    <div>

      {/* ── Filter bar — sticky below the fixed nav ─────────────── */}
      {/*
        top-18 = 4.5rem = 72px = var(--header-height)
        Stays visible as you scroll so users can always close the filter.
      */}
      <div className="sticky top-18 z-40 bg-black h-10 flex items-center justify-between px-6 md:px-10">

        {/* Left side — changes based on filter state */}
        <div className="flex items-center gap-6">
          {filterOpen ? (
            <>
              {/* Active filter indicator */}
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full border border-white/60" />
                <span className="font-serif text-[10px] tracking-[0.18em] uppercase text-white/60">
                  FILTER
                </span>
              </div>

              {/* Close button */}
              <button
                onClick={() => setFilterOpen(false)}
                className="font-serif text-[10px] tracking-[0.18em] uppercase text-white hover:text-white/60 transition-colors duration-200"
              >
                CLOSE ×
              </button>
            </>
          ) : (
            <button
              onClick={() => setFilterOpen(true)}
              className="font-serif text-[10px] tracking-[0.18em] uppercase text-white hover:text-white/60 transition-colors duration-200"
            >
              + FILTER
            </button>
          )}
        </div>

        {/* Right side — collection name + count */}
        <p className="font-serif text-[10px] tracking-[0.18em] uppercase text-white">
          {title.toUpperCase()} — {productCount}
        </p>

      </div>

      {/* ── Filter panel — fixed, slides in from left ─────────── */}
      <FilterPanel
        open={filterOpen}
        onClose={() => setFilterOpen(false)}
        productCount={productCount}
      />

      {/* ── Hero image ─────────────────────────────────────────── */}
      {image && (
        <div className="relative w-full h-[45vh] overflow-hidden">
          <Image
            src={image.url}
            alt={image.altText ?? title}
            fill
            sizes="100vw"
            className="object-cover"
            priority
          />
        </div>
      )}

      {/* ── Section heading ────────────────────────────────────── */}
      <div className="px-6 md:px-8 pt-8 pb-2">
        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.19, 1, 0.22, 1] as const }}
          className="font-serif text-4xl md:text-5xl font-bold uppercase tracking-tight text-black leading-none"
        >
          {title}
        </motion.h1>
      </div>

    </div>
  )
}
