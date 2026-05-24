'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.3,
    },
  },
}

const itemVariants = {
  hidden:  { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1,
      ease: [0.19, 1, 0.22, 1] as const,
    },
  },
}

export default function Hero() {
  return (
    <section className="relative min-h-[100svh] flex flex-col items-center justify-center px-6 md:px-16 pt-[var(--header-height)] overflow-hidden bg-cream">

      {/* Headline */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="text-center max-w-6xl"
      >
        <motion.p
          variants={itemVariants}
          className="font-sans text-xs tracking-widest uppercase text-stone-400 mb-8"
        >
          New Collection — 2026
        </motion.p>

        <motion.h1
          variants={itemVariants}
          className="font-serif text-6xl sm:text-7xl md:text-8xl tracking-tightest text-black text-balance leading-none"
        >
          Wear What
          <br />
          <em className="italic text-stone-400">Endures</em>
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="font-sans text-sm md:text-base text-stone-500 mt-8 max-w-sm mx-auto leading-relaxed"
        >
          Timeless ready-to-wear for those who value craft over trend.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="mt-12 flex items-center justify-center gap-6"
        >
          {/* Both buttons point to /collections — the page that now exists */}
          <Link
            href="/collections"
            className="font-sans text-xs tracking-widest uppercase border border-black text-black px-8 py-4 hover:bg-black hover:text-cream transition-colors duration-500"
          >
            Shop Now
          </Link>
          <Link
            href="/collections"
            className="font-sans text-xs tracking-widest uppercase text-stone-500 hover:text-black transition-colors duration-300"
          >
            All Collections →
          </Link>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
      >
        <span className="font-sans text-2xs tracking-widest uppercase text-stone-400">
          Scroll
        </span>
        <motion.div
          animate={{ scaleY: [1, 1.4, 1], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-8 bg-stone-400 origin-top"
        />
      </motion.div>

    </section>
  )
}
