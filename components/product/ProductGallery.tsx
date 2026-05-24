'use client'

import { useState, useRef } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { ShopifyImage } from '@/lib/shopify/types'
import { cn } from '@/lib/utils'

interface ProductGalleryProps {
  images: ShopifyImage[]
  title: string
}

function ChevronLeft() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M15 18l-6-6 6-6" />
    </svg>
  )
}

function ChevronRight() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M9 18l6-6-6-6" />
    </svg>
  )
}

export default function ProductGallery({ images, title }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const dragStartX = useRef<number | null>(null)

  if (!images.length) {
    return (
      <div className="aspect-product bg-stone-100 flex items-center justify-center">
        <span className="text-stone-400 text-xs tracking-widest uppercase">No Image</span>
      </div>
    )
  }

  const total       = images.length
  const activeImage = images[activeIndex]

  const prev = () => setActiveIndex((i) => (i - 1 + total) % total)
  const next = () => setActiveIndex((i) => (i + 1) % total)

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartX.current = e.clientX
  }
  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return
    const delta = e.clientX - dragStartX.current
    if (delta > 50) prev()
    else if (delta < -50) next()
    dragStartX.current = null
  }

  return (
    <div className="flex flex-col gap-3">

      {/* ── MAIN IMAGE ───────────────────────────────────────────── */}
      <div
        className="relative aspect-product overflow-hidden bg-stone-100 cursor-grab active:cursor-grabbing select-none"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeImage.url}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-0"
          >
            <Image
              src={activeImage.url}
              alt={activeImage.altText ?? title}
              fill
              sizes="(max-width: 768px) 100vw, 60vw"
              className="object-cover pointer-events-none"
              priority
            />
          </motion.div>
        </AnimatePresence>

        {/* Arrows */}
        {total > 1 && (
          <>
            <button
              onClick={prev}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/80 hover:bg-white flex items-center justify-center transition-colors duration-200 z-10"
            >
              <ChevronLeft />
            </button>
            <button
              onClick={next}
              aria-label="Next image"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/80 hover:bg-white flex items-center justify-center transition-colors duration-200 z-10"
            >
              <ChevronRight />
            </button>
          </>
        )}

        {/* Counter */}
        {total > 1 && (
          <div className="absolute bottom-3 right-3 bg-black/40 text-white font-sans text-2xs tracking-wide px-2 py-1 pointer-events-none">
            {activeIndex + 1} / {total}
          </div>
        )}
      </div>

      {/* ── THUMBNAIL STRIP ──────────────────────────────────────── */}
      {total > 1 && (
        <div className="flex gap-2 overflow-x-auto scrollbar-hide">
          {images.map((image, i) => (
            <button
              key={image.url}
              onClick={() => setActiveIndex(i)}
              aria-label={`View image ${i + 1}`}
              className={cn(
                'relative shrink-0 w-16 h-16 md:w-20 md:h-20 overflow-hidden bg-stone-100 transition-all duration-200',
                activeIndex === i
                  ? 'ring-1 ring-black ring-offset-1 opacity-100'
                  : 'opacity-50 hover:opacity-75',
              )}
            >
              <Image
                src={image.url}
                alt={image.altText ?? `${title} — ${i + 1}`}
                fill
                sizes="80px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}

    </div>
  )
}
