'use client'

import { useState, useEffect, useCallback } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'
import { ShopifyImage } from '@/lib/shopify/types'

interface ProductGalleryProps {
  images: ShopifyImage[]
  title: string
}

// ── Lightbox ──────────────────────────────────────────────────────────

interface LightboxProps {
  images: ShopifyImage[]
  title: string
  initialIndex: number
  onClose: () => void
}

function Lightbox({ images, title, initialIndex, onClose }: LightboxProps) {
  const [index, setIndex] = useState(initialIndex)
  const [zoomed, setZoomed] = useState(false)

  const prev = useCallback(() => {
    setIndex(i => Math.max(0, i - 1))
  }, [])

  const next = useCallback(() => {
    setIndex(i => Math.min(images.length - 1, i + 1))
  }, [images.length])

  // Lock body scroll while lightbox is open
  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = prev }
  }, [])

  // Keyboard navigation
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onClose, prev, next])

  // Reset zoom on image change
  useEffect(() => setZoomed(false), [index])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="fixed inset-0 z-200 bg-black/95 flex items-center justify-center"
      onClick={onClose}
    >
      {/* Image */}
      <motion.div
        initial={{ scale: 0.96, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.96, opacity: 0 }}
        transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
        className="relative flex items-center justify-center w-full h-full"
        onClick={e => e.stopPropagation()}
      >
        <div
          className={cn(
            'relative transition-transform duration-500 ease-out select-none',
            zoomed ? 'cursor-zoom-out scale-[1.8]' : 'cursor-zoom-in'
          )}
          style={{ width: '75vmin', height: '82vh' }}
          onClick={() => setZoomed(z => !z)}
        >
          <Image
            src={images[index].url}
            alt={images[index].altText ?? `${title} — view ${index + 1}`}
            fill
            sizes="80vw"
            className="object-contain"
            priority
            draggable={false}
          />
        </div>
      </motion.div>

      {/* Close */}
      <button
        className="absolute top-5 right-5 text-white/60 hover:text-white transition-colors duration-200 z-10 p-2"
        onClick={onClose}
        aria-label="Close"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M18 6 6 18M6 6l12 12" />
        </svg>
      </button>

      {/* Prev / Next */}
      {images.length > 1 && (
        <>
          <button
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors duration-200 z-10 p-3 disabled:opacity-20 disabled:pointer-events-none"
            onClick={e => { e.stopPropagation(); prev() }}
            disabled={index === 0}
            aria-label="Previous image"
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M15 18 9 12l6-6" />
            </svg>
          </button>
          <button
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors duration-200 z-10 p-3 disabled:opacity-20 disabled:pointer-events-none"
            onClick={e => { e.stopPropagation(); next() }}
            disabled={index === images.length - 1}
            aria-label="Next image"
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </>
      )}

      {/* Counter + zoom hint */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        {images.length > 1 && (
          <p className="text-white/40 font-sans text-[11px] tracking-[0.2em] uppercase">
            {index + 1} / {images.length}
          </p>
        )}
        <p className="text-white/25 font-sans text-[10px] tracking-[0.18em] uppercase">
          {zoomed ? 'Click to zoom out' : 'Click to zoom'}
        </p>
      </div>
    </motion.div>
  )
}

// ── Gallery ───────────────────────────────────────────────────────────

export default function ProductGallery({ images, title }: ProductGalleryProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  if (!images.length) {
    return (
      <div
        className="relative flex items-center justify-center"
        style={{ height: 'calc(100vh - var(--header-height))' }}
      >
        <span className="font-sans text-xs tracking-[0.2em] uppercase text-[#737373]">No Image</span>
      </div>
    )
  }

  return (
    <>
      <div>
        {images.map((image, i) => (
          <div
            key={image.url}
            className="relative w-full group cursor-zoom-in overflow-hidden"
            style={{ height: 'calc(100vh - var(--header-height))' }}
            onClick={() => setLightboxIndex(i)}
          >
            <Image
              src={image.url}
              alt={image.altText ?? `${title} — view ${i + 1}`}
              fill
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
              priority={i === 0}
            />
            {/* Zoom hint */}
            <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
              <span className="bg-black/40 backdrop-blur-sm text-white/80 font-sans text-[10px] tracking-[0.18em] uppercase px-2.5 py-1.5">
                Zoom
              </span>
            </div>
          </div>
        ))}
      </div>

      <AnimatePresence>
        {lightboxIndex !== null && (
          <Lightbox
            images={images}
            title={title}
            initialIndex={lightboxIndex}
            onClose={() => setLightboxIndex(null)}
          />
        )}
      </AnimatePresence>
    </>
  )
}
