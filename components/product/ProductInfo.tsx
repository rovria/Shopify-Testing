'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import Image from 'next/image'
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
      width="16"
      height="16"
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
  const collectionLabel = product.productType || (product.tags[0] ?? null)

  return (
    <div className="flex flex-col px-6 py-6 lg:px-7 lg:py-7 bg-white h-full">

      {/* ── Collection label ──────────────────────────────────────── */}
      {collectionLabel && (
        <p className="font-serif text-[9px] tracking-[0.22em] uppercase text-stone-400 mb-1">
          {collectionLabel}
        </p>
      )}

      {/* ── Title + Price ─────────────────────────────────────────── */}
      <div className="flex items-start justify-between gap-4 mb-5">
        <h1 className="font-serif text-[11px] tracking-[0.18em] uppercase text-black leading-snug">
          {product.title}
        </h1>
        <div className="text-right shrink-0">
          <p className="font-serif text-[11px] tracking-[0.12em] uppercase text-black">
            {formatPrice(price)}
          </p>
          {comparePrice && (
            <p className="font-serif text-[10px] text-stone-400 line-through mt-0.5">
              {formatPrice(comparePrice)}
            </p>
          )}
        </div>
      </div>

      {/* ── Colour thumbnails ─────────────────────────────────────── */}
      {colorOption && colorThumbnails.length > 1 && (
        <div className="mb-5">
          <div className="flex gap-2 flex-wrap">
            {colorThumbnails.map(({ value, image }) => (
              <button
                key={value}
                onClick={() => handleOptionChange(colorOption.name, value)}
                aria-label={value}
                className={cn(
                  'relative w-11 h-11 overflow-hidden bg-stone-200 transition-all duration-200',
                  selectedOptions[colorOption.name] === value
                    ? 'ring-1 ring-black ring-offset-1'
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

      {/* ── Size selector ─────────────────────────────────────────── */}
      {sizeOption && (
        <div className="mb-4">
          <div className="flex items-center justify-between mb-3">
            <p className="font-serif text-[10px] tracking-[0.18em] uppercase text-black">
              {selectedSizeLabel ? `SIZE: ${selectedSizeLabel}` : 'SIZE'}
            </p>
            <Link
              href="/size-guide"
              className="font-serif text-[10px] tracking-[0.18em] uppercase text-stone-400 hover:text-black transition-colors duration-200"
            >
              SIZE GUIDE
            </Link>
          </div>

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
                    'relative font-serif text-[10px] tracking-[0.12em] uppercase',
                    'px-3.5 py-3 border border-black',
                    idx > 0 && '-ml-px',
                    'transition-colors duration-150',
                    selected
                      ? 'bg-black text-white z-10'
                      : available
                        ? 'bg-transparent text-black hover:bg-black hover:text-white hover:z-10'
                        : 'bg-transparent text-stone-300 border-stone-200 cursor-not-allowed'
                  )}
                >
                  {value}
                  {!available && (
                    <span aria-hidden className="absolute inset-0 overflow-hidden pointer-events-none">
                      <span className="absolute inset-x-0 top-1/2 h-px bg-stone-300 rotate-[-18deg] origin-center" />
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
        <div key={option.name} className="mb-4">
          <p className="font-serif text-[10px] tracking-[0.18em] uppercase text-black mb-3">
            {option.name}{selectedOptions[option.name] ? `: ${selectedOptions[option.name]}` : ''}
          </p>
          <div className="flex flex-wrap">
            {option.values.map((value, idx) => (
              <button
                key={value}
                onClick={() => handleOptionChange(option.name, value)}
                className={cn(
                  'relative font-serif text-[10px] tracking-[0.12em] uppercase',
                  'px-3.5 py-3 border border-black',
                  idx > 0 && '-ml-px',
                  'transition-colors duration-150',
                  selectedOptions[option.name] === value
                    ? 'bg-black text-white z-10'
                    : 'bg-transparent text-black hover:bg-black hover:text-white hover:z-10'
                )}
              >
                {value}
              </button>
            ))}
          </div>
        </div>
      ))}

      {/* ── Add to Bag + wishlist ─────────────────────────────────── */}
      <div className="flex gap-2 mb-1 mt-2">
        <button
          onClick={handleAddToCart}
          disabled={!isAvailable || isPending}
          className={cn(
            'flex-1 font-serif text-[10px] tracking-[0.22em] uppercase py-4 transition-colors duration-200',
            isAvailable
              ? 'bg-black text-white hover:bg-stone-900'
              : 'bg-stone-200 text-stone-400 cursor-not-allowed'
          )}
        >
          {isPending ? 'ADDING...' : isAvailable ? 'ADD TO BAG' : 'SOLD OUT'}
        </button>

        <button
          onClick={() => toggle(wishlistItem)}
          aria-label={isLiked ? 'Remove from wishlist' : 'Add to wishlist'}
          className={cn(
            'w-14 border flex items-center justify-center transition-all duration-200',
            isLiked
              ? 'border-black text-black'
              : 'border-stone-300 text-stone-400 hover:border-black hover:text-black'
          )}
        >
          <HeartIcon filled={isLiked} />
        </button>
      </div>

      {!isAvailable && selectedVariant && (
        <p className="font-serif text-[10px] tracking-wide text-stone-400 mt-1 mb-2">
          This combination is currently unavailable
        </p>
      )}

      {/* ── Description ──────────────────────────────────────────── */}
      {product.description && (
        <p className="font-serif text-[10px] tracking-[0.14em] uppercase text-black leading-loose mt-5 mb-5">
          {product.description}
        </p>
      )}

      {/* ── Detail rows ──────────────────────────────────────────── */}
      <div className="border-t border-[#E5E5E5] mt-auto">
        <DetailRow label="SIZE & FIT" value="Main model is wearing size L and he is 6.2ft/1.88m with chest 38cm/38cm." />
        <DetailRow label="COMPOSITION" value="34% Cotton — 33% Linen — 33% Nylon" />
        <DetailRow label="MADE IN" value="Italy" />
        <DetailRow
          label="DELIVERY INFO"
          value={
            <>
              Free Shipping over €300 / $350 / £300 / HK$ 2800 / ¥45000.{' '}
              Worldwide Express Shipping 2-5 days. Europe Standard Shipping 2-5 days.{' '}
              <Link href="/shipping" className="underline hover:text-black transition-colors duration-200">
                Check the shipping costs for your country here.
              </Link>{' '}
              Returns: 14 days to return. Exchanges: 14 days to exchange, free of charges.
            </>
          }
        />
      </div>

    </div>
  )
}

function DetailRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex gap-6 py-4 border-b border-[#E5E5E5]">
      <span className="font-serif text-[9px] tracking-[0.18em] uppercase text-stone-400 w-24 shrink-0 pt-px leading-relaxed">
        {label}
      </span>
      <span className="font-serif text-[10px] tracking-[0.08em] text-black leading-relaxed">{value}</span>
    </div>
  )
}
