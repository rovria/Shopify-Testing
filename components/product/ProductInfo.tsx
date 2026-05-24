'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Product, ProductVariant } from '@/lib/shopify/types'
import { formatPrice } from '@/lib/utils'
import { cn } from '@/lib/utils'
import VariantSelector from './VariantSelector'
import { useCart } from '@/context/CartContext'
import { useWishlist, WishlistItem } from '@/context/WishlistContext'

interface ProductInfoProps {
  product: Product
}

// ── Accordion ─────────────────────────────────────────────────────

function Accordion({
  title,
  children,
  defaultOpen = false,
}: {
  title: string
  children: React.ReactNode
  defaultOpen?: boolean
}) {
  const [open, setOpen] = useState(defaultOpen)

  return (
    <div className="border-t border-stone-200">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between py-4 font-sans text-xs tracking-widest uppercase text-stone-600 hover:text-black transition-colors duration-200"
      >
        {title}
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.2 }}
          className="text-base leading-none"
          aria-hidden
        >
          +
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.19, 1, 0.22, 1] as const }}
            className="overflow-hidden"
          >
            <div className="pb-6 font-sans text-sm text-stone-600 leading-relaxed">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

// ── Heart icon ────────────────────────────────────────────────────

function HeartIcon({ filled }: { filled: boolean }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M12 21C12 21 3 14.5 3 8.5a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6-9 12.5-9 12.5z" />
    </svg>
  )
}

// ── Main component ────────────────────────────────────────────────

export default function ProductInfo({ product }: ProductInfoProps) {
  const variants = product.variants.nodes

  const { addToCart, isPending } = useCart()
  const { toggle, isWishlisted } = useWishlist()

  const initialOptions = useMemo(() => {
    const firstAvailable = variants.find((v) => v.availableForSale) ?? variants[0]
    return Object.fromEntries(
      firstAvailable?.selectedOptions.map((o) => [o.name, o.value]) ?? []
    )
  }, [variants])

  const [selectedOptions, setSelectedOptions] =
    useState<Record<string, string>>(initialOptions)

  const selectedVariant = useMemo((): ProductVariant | undefined => {
    return variants.find((variant) =>
      variant.selectedOptions.every(
        (opt) => selectedOptions[opt.name] === opt.value
      )
    )
  }, [variants, selectedOptions])

  const isAvailable  = selectedVariant?.availableForSale ?? false
  const price        = selectedVariant?.price ?? product.priceRange.minVariantPrice
  const comparePrice = selectedVariant?.compareAtPrice
  const isLiked      = isWishlisted(product.id)

  const wishlistItem: WishlistItem = {
    id:           product.id,
    handle:       product.handle,
    title:        product.title,
    price:        price.amount,
    currencyCode: price.currencyCode,
    image:        product.featuredImage?.url ?? null,
    imageAlt:     product.featuredImage?.altText ?? null,
  }

  function handleOptionChange(name: string, value: string) {
    setSelectedOptions((prev) => ({ ...prev, [name]: value }))
  }

  async function handleAddToCart() {
    if (!selectedVariant || !isAvailable) return
    await addToCart(selectedVariant.id)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] as const }}
      className="flex flex-col gap-6"
    >
      {/* Title + Price */}
      <div>
        <h1 className="font-serif text-4xl md:text-5xl tracking-tighter leading-tight mb-4">
          {product.title}
        </h1>
        <div className="flex items-baseline gap-3">
          <p className="font-sans text-lg text-black">{formatPrice(price)}</p>
          {comparePrice && (
            <p className="font-sans text-sm text-stone-400 line-through">
              {formatPrice(comparePrice)}
            </p>
          )}
        </div>
      </div>

      {/* Variant Selector */}
      <VariantSelector
        options={product.options}
        variants={variants}
        selectedOptions={selectedOptions}
        onChange={handleOptionChange}
      />

      {/* Add to Cart + Wishlist heart */}
      <div className="flex gap-3">
        <button
          onClick={handleAddToCart}
          disabled={!isAvailable || isPending}
          className={cn(
            'flex-1 font-sans text-xs tracking-widest uppercase py-5 px-8 transition-all duration-300',
            isAvailable
              ? 'bg-black text-white hover:bg-stone-800'
              : 'bg-stone-200 text-stone-400 cursor-not-allowed'
          )}
        >
          {isPending ? 'Adding...' : isAvailable ? 'Add to Cart' : 'Sold Out'}
        </button>

        <button
          onClick={() => toggle(wishlistItem)}
          aria-label={isLiked ? 'Remove from wishlist' : 'Add to wishlist'}
          className={cn(
            'w-14 border flex items-center justify-center transition-all duration-300',
            isLiked
              ? 'border-black text-black'
              : 'border-stone-200 text-stone-400 hover:border-black hover:text-black'
          )}
        >
          <HeartIcon filled={isLiked} />
        </button>
      </div>

      {!isAvailable && (
        <p className="font-sans text-xs text-stone-400 tracking-wide -mt-2">
          This combination is currently unavailable
        </p>
      )}

      {/* Accordions */}
      <div className="border-b border-stone-200 mt-2">
        {product.descriptionHtml && (
          <Accordion title="Details" defaultOpen>
            <div
              dangerouslySetInnerHTML={{ __html: product.descriptionHtml }}
              className="[&_ul]:list-disc [&_ul]:pl-4 [&_ul]:space-y-1 [&_strong]:text-black [&_strong]:font-medium space-y-3"
            />
          </Accordion>
        )}

        <Accordion title="Materials & Care">
          <p>
            Crafted from natural fibres sourced from certified suppliers. Dry clean or hand
            wash cold in a mesh bag. Lay flat to dry. Do not bleach or tumble dry.
          </p>
          {product.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-4">
              {product.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-sans text-2xs tracking-wide uppercase border border-stone-200 px-2 py-1 text-stone-500"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </Accordion>

        <Accordion title="Delivery & Returns">
          <p>
            Free UK delivery on orders over £150. EU and international shipping available.
            Returns accepted within 30 days of delivery on unworn items in original condition.
          </p>
          <Link
            href="/shipping"
            className="inline-block mt-3 font-sans text-xs tracking-widest uppercase underline hover:text-black transition-colors"
          >
            Full shipping & returns policy →
          </Link>
        </Accordion>
      </div>

    </motion.div>
  )
}
