'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Product, ProductVariant } from '@/lib/shopify/types'
import { formatPrice } from '@/lib/utils'
import { cn } from '@/lib/utils'
import { useCart } from '@/context/CartContext'
import { useWishlist, WishlistItem } from '@/context/WishlistContext'

interface ProductInfoProps {
  product: Product
}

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

export default function ProductInfo({ product }: ProductInfoProps) {
  const variants = product.variants.nodes
  const { addToCart, isPending } = useCart()
  const { toggle, isWishlisted } = useWishlist()

  const colorOption = product.options.find(
    (o) => o.name.toLowerCase() === 'color' || o.name.toLowerCase() === 'colour'
  )
  const sizeOption = product.options.find((o) => o.name.toLowerCase() === 'size')
  const otherOptions = product.options.filter((o) => o !== colorOption && o !== sizeOption)

  const initialOptions = useMemo(() => {
    const firstAvailable = variants.find((v) => v.availableForSale) ?? variants[0]
    return Object.fromEntries(
      firstAvailable?.selectedOptions.map((o) => [o.name, o.value]) ?? []
    )
  }, [variants])

  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>(initialOptions)

  const selectedVariant = useMemo((): ProductVariant | undefined => {
    return variants.find((variant) =>
      variant.selectedOptions.every((opt) => selectedOptions[opt.name] === opt.value)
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

  const colorThumbnails = useMemo(() => {
    if (!colorOption) return []
    return colorOption.values.map((colorValue) => {
      const variant = variants.find((v) =>
        v.selectedOptions.some((o) => o.name === colorOption.name && o.value === colorValue)
      )
      return {
        value: colorValue,
        image: variant?.image ?? product.featuredImage ?? null,
      }
    })
  }, [colorOption, variants, product.featuredImage])

  function isSizeAvailable(sizeValue: string) {
    if (!sizeOption) return true
    return variants.some(
      (v) =>
        v.availableForSale &&
        v.selectedOptions.every((o) => {
          if (o.name === sizeOption.name) return o.value === sizeValue
          return selectedOptions[o.name] === o.value
        })
    )
  }

  function handleOptionChange(name: string, value: string) {
    setSelectedOptions((prev) => ({ ...prev, [name]: value }))
  }

  async function handleAddToCart() {
    if (!selectedVariant || !isAvailable) return
    await addToCart(selectedVariant.id)
  }

  const selectedSizeLabel = sizeOption ? selectedOptions[sizeOption.name] : null

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col p-6 lg:p-8"
    >
      {/* ── Title + Price ─────────────────────────────────────────── */}
      <div className="flex items-start justify-between gap-4 mb-5">
        <h1 className="font-sans text-[11px] tracking-[0.18em] uppercase text-bm-text-primary leading-relaxed">
          {product.title}
        </h1>
        <div className="text-right shrink-0">
          <p className="font-sans text-[13px] text-bm-text-primary">{formatPrice(price)}</p>
          {comparePrice && (
            <p className="font-sans text-[11px] text-[#AAAAAA] line-through">{formatPrice(comparePrice)}</p>
          )}
        </div>
      </div>

      {/* ── Colour thumbnails ─────────────────────────────────────── */}
      {colorOption && colorThumbnails.length > 1 && (
        <div className="mb-5">
          <p className="font-sans text-[10px] tracking-[0.18em] uppercase text-[#737373] mb-2.5">
            Colour: <span className="text-bm-text-primary">{selectedOptions[colorOption.name]}</span>
          </p>
          <div className="flex gap-2 flex-wrap">
            {colorThumbnails.map(({ value, image }) => (
              <button
                key={value}
                onClick={() => handleOptionChange(colorOption.name, value)}
                aria-label={value}
                className={cn(
                  'relative w-11 h-11 overflow-hidden bg-stone-200 transition-all duration-200',
                  selectedOptions[colorOption.name] === value
                    ? 'ring-1 ring-[#1A1A1A] ring-offset-1'
                    : 'opacity-50 hover:opacity-100'
                )}
              >
                {image ? (
                  <Image
                    src={image.url}
                    alt={image.altText ?? value}
                    fill
                    sizes="44px"
                    className="object-cover"
                  />
                ) : (
                  <span className="absolute inset-0 bg-stone-300" />
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ── Size selector — Acne Studios style ───────────────────── */}
      {sizeOption && (
        <div className="mb-5">
          <div className="flex items-center justify-between mb-3">
            <p className="font-sans text-[10px] tracking-[0.18em] uppercase text-bm-text-primary">
              {selectedSizeLabel ? `Size: ${selectedSizeLabel}` : 'Size'}
            </p>
            <Link
              href="/size-guide"
              className="font-sans text-[10px] tracking-[0.18em] uppercase text-[#737373] underline hover:text-bm-text-primary transition-colors duration-200"
            >
              Size Guide
            </Link>
          </div>

          {/* Shared-border row — Acne Studios style */}
          <div className="flex flex-wrap">
            {sizeOption.values.map((value, idx) => {
              const available = isSizeAvailable(value)
              const selected  = selectedOptions[sizeOption.name] === value
              return (
                <button
                  key={value}
                  onClick={() => available && handleOptionChange(sizeOption.name, value)}
                  disabled={!available}
                  className={cn(
                    'relative font-sans text-[10px] tracking-[0.12em] uppercase',
                    'px-3.5 py-3 border border-bm-text-primary',
                    idx > 0 && '-ml-px',
                    'transition-colors duration-150',
                    selected
                      ? 'bg-bm-text-primary text-white z-10'
                      : available
                        ? 'bg-transparent text-bm-text-primary hover:bg-bm-text-primary hover:text-white hover:z-10'
                        : 'bg-transparent text-[#BBBBBB] border-[#DDDDDD] cursor-not-allowed'
                  )}
                >
                  {value}
                  {!available && (
                    <span aria-hidden className="absolute inset-0 overflow-hidden pointer-events-none">
                      <span className="absolute inset-x-0 top-1/2 h-px bg-[#CCCCCC] rotate-[-18deg] origin-center" />
                    </span>
                  )}
                </button>
              )
            })}
          </div>
        </div>
      )}

      {/* ── Other options ─────────────────────────────────────────── */}
      {otherOptions.map((option) => (
        <div key={option.name} className="mb-5">
          <p className="font-sans text-[10px] tracking-[0.18em] uppercase text-bm-text-primary mb-3">
            {option.name}{selectedOptions[option.name] ? `: ${selectedOptions[option.name]}` : ''}
          </p>
          <div className="flex flex-wrap">
            {option.values.map((value, idx) => (
              <button
                key={value}
                onClick={() => handleOptionChange(option.name, value)}
                className={cn(
                  'relative font-sans text-[10px] tracking-[0.12em] uppercase',
                  'px-3.5 py-3 border border-bm-text-primary',
                  idx > 0 && '-ml-px',
                  'transition-colors duration-150',
                  selectedOptions[option.name] === value
                    ? 'bg-bm-text-primary text-white z-10'
                    : 'bg-transparent text-bm-text-primary hover:bg-bm-text-primary hover:text-white hover:z-10'
                )}
              >
                {value}
              </button>
            ))}
          </div>
        </div>
      ))}

      {/* ── Add to Bag + wishlist ─────────────────────────────────── */}
      <div className="flex gap-2.5 mb-2">
        <button
          onClick={handleAddToCart}
          disabled={!isAvailable || isPending}
          className={cn(
            'flex-1 font-sans text-[10px] tracking-[0.18em] uppercase py-4 transition-colors duration-200',
            isAvailable
              ? 'bg-[#1A1A1A] text-white hover:bg-[#2D2D2D]'
              : 'bg-stone-200 text-stone-400 cursor-not-allowed'
          )}
        >
          {isPending ? 'Adding...' : isAvailable ? 'Add to Bag' : 'Sold Out'}
        </button>

        <button
          onClick={() => toggle(wishlistItem)}
          aria-label={isLiked ? 'Remove from wishlist' : 'Add to wishlist'}
          className={cn(
            'w-14 border flex items-center justify-center transition-all duration-200',
            isLiked
              ? 'border-[#1A1A1A] text-[#1A1A1A]'
              : 'border-[#BDBDBD] text-[#737373] hover:border-[#1A1A1A] hover:text-[#1A1A1A]'
          )}
        >
          <HeartIcon filled={isLiked} />
        </button>
      </div>

      {!isAvailable && selectedVariant && (
        <p className="font-sans text-[10px] text-[#737373] tracking-wide mb-4">
          This combination is currently unavailable
        </p>
      )}

      {/* ── Description ──────────────────────────────────────────── */}
      {product.description && (
        <p className="font-sans text-[10px] text-[#444444] uppercase tracking-[0.14em] leading-loose mt-5 mb-6">
          {product.description}
        </p>
      )}

      {/* ── Detail rows ──────────────────────────────────────────── */}
      <div className="border-t border-stone-200 mt-1">
        <DetailRow label="Size & Fit" value="True to size. Model wears size S." />
        <DetailRow
          label="Composition"
          value={product.tags.length > 0 ? product.tags.join(', ') : '100% Natural Fibres'}
        />
        <DetailRow label="Made In" value="Italy" />
        <DetailRow
          label="Delivery Info"
          value={
            <>
              Free UK delivery over £150. 30-day returns.{' '}
              <Link href="/shipping" className="underline hover:text-bm-text-primary transition-colors duration-200">
                Full policy →
              </Link>
            </>
          }
        />
      </div>
    </motion.div>
  )
}

function DetailRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex gap-5 py-4 border-b border-stone-200">
      <span className="font-sans text-[10px] tracking-[0.14em] uppercase text-[#737373] w-24 shrink-0 pt-px">
        {label}
      </span>
      <span className="font-sans text-[11px] text-[#444444] leading-relaxed">{value}</span>
    </div>
  )
}
