'use client'

import { useEffect, useRef, useState, useTransition } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { useSearch } from '@/context/SearchContext'
import { searchAction } from '@/app/actions/search'
import { ProductCard } from '@/lib/shopify/types'
import { formatPrice } from '@/lib/utils'

function useDebounce<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = useState(value)
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(t)
  }, [value, delay])
  return debounced
}

export default function SearchOverlay() {
  const { isOpen, closeSearch } = useSearch()
  const [query, setQuery]       = useState('')
  const [results, setResults]   = useState<ProductCard[]>([])
  const [total, setTotal]       = useState(0)
  const [isPending, startTransition] = useTransition()
  const inputRef = useRef<HTMLInputElement>(null)
  const debouncedQuery = useDebounce(query, 320)

  /* ── Focus input when overlay opens ────────────────────────────── */
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 80)
    } else {
      setQuery('')
      setResults([])
      setTotal(0)
    }
  }, [isOpen])

  /* ── Body scroll lock ───────────────────────────────────────────── */
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  /* ── Escape key ─────────────────────────────────────────────────── */
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') closeSearch()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [closeSearch])

  /* ── Search on debounced query change ───────────────────────────── */
  useEffect(() => {
    if (!debouncedQuery.trim()) {
      setResults([])
      setTotal(0)
      return
    }
    startTransition(async () => {
      const { results, totalCount } = await searchAction(debouncedQuery)
      setResults(results)
      setTotal(totalCount)
    })
  }, [debouncedQuery])

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* ── Backdrop ────────────────────────────────────────────── */}
          <motion.div
            key="search-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] bg-black/20"
            onClick={closeSearch}
          />

          {/* ── Panel — slides down from top ────────────────────────── */}
          <motion.div
            key="search-panel"
            initial={{ y: '-100%' }}
            animate={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.45, ease: [0.19, 1, 0.22, 1] as const }}
            className="fixed inset-x-0 top-0 z-[70] bg-white flex flex-col"
            style={{ maxHeight: '92vh' }}
          >

            {/* ── Top bar ─────────────────────────────────────────────── */}
            <div className="flex items-center justify-between px-6 md:px-10 h-18 border-b border-[#E5E5E5] shrink-0">
              <span className="font-serif text-[10px] tracking-[0.22em] uppercase text-stone-400">
                SEARCH
              </span>
              <button
                onClick={closeSearch}
                aria-label="Close search"
                className="font-serif text-[10px] tracking-[0.18em] uppercase text-black hover:text-stone-400 transition-colors duration-200"
              >
                CLOSE ×
              </button>
            </div>

            {/* ── Search input ─────────────────────────────────────────── */}
            <div className="px-6 md:px-10 py-8 md:py-10 shrink-0 border-b border-[#E5E5E5]">
              <div className="relative flex items-center gap-4 max-w-3xl">
                {/* Magnifier icon */}
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-stone-400 shrink-0"
                  aria-hidden
                >
                  <circle cx="11" cy="11" r="7.5" />
                  <path d="M21 21l-4-4" />
                </svg>

                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="SEARCH..."
                  className="
                    flex-1 bg-transparent outline-none
                    font-serif text-2xl md:text-4xl tracking-tight text-black
                    placeholder:text-stone-300
                    border-b border-transparent focus:border-black
                    pb-1 transition-colors duration-200
                  "
                  aria-label="Search products"
                />

                {/* Clear */}
                {query && (
                  <button
                    onClick={() => setQuery('')}
                    className="font-serif text-[10px] tracking-[0.18em] uppercase text-stone-400 hover:text-black transition-colors duration-200 shrink-0"
                  >
                    CLEAR
                  </button>
                )}
              </div>
            </div>

            {/* ── Results ─────────────────────────────────────────────── */}
            <div className="flex-1 overflow-y-auto">

              {/* Loading dots */}
              {isPending && (
                <div className="flex items-center gap-1.5 px-6 md:px-10 py-6">
                  {[0, 1, 2].map((i) => (
                    <motion.span
                      key={i}
                      className="w-1 h-1 rounded-full bg-stone-400"
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 0.9, delay: i * 0.2, repeat: Infinity }}
                    />
                  ))}
                </div>
              )}

              {/* No results */}
              {!isPending && query && results.length === 0 && (
                <div className="px-6 md:px-10 py-10">
                  <p className="font-serif text-[10px] tracking-[0.18em] uppercase text-stone-400">
                    NO RESULTS FOR &quot;{query.toUpperCase()}&quot;
                  </p>
                </div>
              )}

              {/* Results count + grid */}
              {!isPending && results.length > 0 && (
                <>
                  <div className="px-6 md:px-10 py-4 border-b border-[#E5E5E5]">
                    <p className="font-serif text-[9px] tracking-[0.22em] uppercase text-stone-400">
                      {total} RESULT{total !== 1 ? 'S' : ''} FOR &quot;{query.toUpperCase()}&quot;
                    </p>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-1">
                    {results.map((product) => (
                      <SearchResultCard
                        key={product.id}
                        product={product}
                        onSelect={closeSearch}
                      />
                    ))}
                  </div>
                </>
              )}

              {/* Empty state — no query typed */}
              {!query && (
                <div className="px-6 md:px-10 py-10 flex flex-col gap-2">
                  <p className="font-serif text-[9px] tracking-[0.22em] uppercase text-stone-400 mb-2">
                    POPULAR SEARCHES
                  </p>
                  {['Archive Hoodie', 'Cargo Pants', 'SS/2026', 'Accessories'].map((term) => (
                    <button
                      key={term}
                      onClick={() => setQuery(term)}
                      className="font-serif text-[11px] tracking-[0.14em] uppercase text-black hover:text-stone-400 transition-colors duration-200 text-left w-fit"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              )}

            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

function SearchResultCard({
  product,
  onSelect,
}: {
  product: ProductCard
  onSelect: () => void
}) {
  const price = product.priceRange.minVariantPrice

  return (
    <Link
      href={`/products/${product.handle}`}
      onClick={onSelect}
      className="group block bg-white"
    >
      {/* Image */}
      <div className="relative aspect-square bg-[#C0C0C0] overflow-hidden">
        {product.featuredImage ? (
          <Image
            src={product.featuredImage.url}
            alt={product.featuredImage.altText ?? product.title}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : null}
      </div>

      {/* Info */}
      <div className="flex items-center justify-between px-3 py-2.5 gap-2">
        <p className="font-serif text-[10px] tracking-[0.1em] uppercase text-black truncate">
          {product.title}
        </p>
        <p className="font-serif text-[10px] tracking-[0.08em] uppercase text-black shrink-0">
          {formatPrice(price)}
        </p>
      </div>
    </Link>
  )
}
