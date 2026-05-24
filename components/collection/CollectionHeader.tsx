// components/collection/CollectionHeader.tsx
//
// Client component — handles the entrance animation for the collection title.
// Kept separate so the page itself stays a server component.

'use client'

import { motion } from 'framer-motion'

interface CollectionHeaderProps {
  title: string
  description?: string
  productCount: number
}

export default function CollectionHeader({
  title,
  description,
  productCount,
}: CollectionHeaderProps) {
  return (
    <div className="border-b border-stone-200">

      {/* Title block */}
      <div className="px-6 md:px-16 pt-16 pb-10 md:pt-20 md:pb-12">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="font-sans text-xs tracking-widest uppercase text-stone-400 mb-5"
        >
          Collection
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.05, ease: [0.19, 1, 0.22, 1] }}
          className="font-serif text-5xl md:text-6xl lg:text-7xl tracking-tighter"
        >
          {title}
        </motion.h1>

        {description && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-sans text-sm text-stone-500 mt-5 max-w-md leading-relaxed"
          >
            {description}
          </motion.p>
        )}
      </div>

      {/* Meta bar — product count, future: sort/filter controls go here */}
      <div className="px-6 md:px-16 py-4 flex items-center justify-between">
        <p className="font-sans text-xs tracking-widest uppercase text-stone-400">
          {productCount} {productCount === 1 ? 'Product' : 'Products'}
        </p>
      </div>

    </div>
  )
}