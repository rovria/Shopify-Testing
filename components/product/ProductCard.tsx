'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ProductCard as ProductCardType } from '@/lib/shopify/types'
import { formatPrice } from '@/lib/utils'
import { cn } from '@/lib/utils'
import { useWishlist, WishlistItem } from '@/context/WishlistContext'

interface ProductCardProps {
  product: ProductCardType
  index?: number
  priority?: boolean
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

export default function ProductCard({
  product,
  index = 0,
  priority = false,
}: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const { toggle, isWishlisted }  = useWishlist()

  const images        = product.featuredImage ? [product.featuredImage] : []
  const hasHoverImage = images.length > 1
  const price         = product.priceRange.minVariantPrice
  const isLiked       = isWishlisted(product.id)

  const wishlistItem: WishlistItem = {
    id:           product.id,
    handle:       product.handle,
    title:        product.title,
    price:        price.amount,
    currencyCode: price.currencyCode,
    image:        product.featuredImage?.url ?? null,
    imageAlt:     product.featuredImage?.altText ?? null,
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.6,
        delay: index * 0.08,
        ease: [0.19, 1, 0.22, 1] as const,
      }}
      className="relative"
    >
      {/* Wishlist heart — absolute over the image */}
      <button
        onClick={(e) => {
          e.preventDefault()
          toggle(wishlistItem)
        }}
        aria-label={isLiked ? 'Remove from wishlist' : 'Add to wishlist'}
        className={cn(
          'absolute top-3 right-3 z-10',
          'w-8 h-8 flex items-center justify-center',
          'bg-white/80 hover:bg-white transition-colors duration-200',
          // Always visible on touch devices; fade in on hover for pointer devices
          'opacity-100 md:opacity-0 md:group-hover:opacity-100',
          isLiked && 'md:opacity-100',
        )}
      >
        <HeartIcon filled={isLiked} />
      </button>

      <Link
        href={`/products/${product.handle}`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="group block"
      >
        {/* Image container */}
        <div className="relative overflow-hidden bg-stone-100 aspect-product mb-4">

          {images[0] ? (
            <Image
              src={images[0].url}
              alt={images[0].altText ?? product.title}
              fill
              sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
              className={cn(
                'object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105',
                hasHoverImage && isHovered ? 'opacity-0' : 'opacity-100',
              )}
              priority={priority}
            />
          ) : (
            <div className="absolute inset-0 bg-stone-200 flex items-center justify-center">
              <span className="text-stone-400 text-xs tracking-widest uppercase">No Image</span>
            </div>
          )}

          {hasHoverImage && images[1] && (
            <Image
              src={images[1].url}
              alt={images[1].altText ?? product.title}
              fill
              sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
              className={cn(
                'object-cover absolute inset-0 transition-opacity duration-500',
                isHovered ? 'opacity-100' : 'opacity-0',
              )}
            />
          )}

          {!product.availableForSale && (
            <div className="absolute top-3 left-3">
              <span className="font-sans text-2xs tracking-widest uppercase bg-white px-2 py-1">
                Sold Out
              </span>
            </div>
          )}
        </div>

        {/* Title + price */}
        <div className="flex items-start justify-between gap-4">
          <p className="font-sans text-sm text-black transition-colors duration-300 group-hover:text-stone-500">
            {product.title}
          </p>
          <p className="font-sans text-sm text-stone-500 whitespace-nowrap shrink-0">
            {formatPrice(price)}
          </p>
        </div>
      </Link>
    </motion.div>
  )
}
