// components/cart/CartItem.tsx
//
// A single line item in the cart drawer.
// Shows: image, product name, variant, price, quantity controls, remove.

'use client'

import Image from 'next/image'
import { CartItem as CartItemType } from '@/lib/shopify/types'
import { formatPrice } from '@/lib/utils'
import { cn } from '@/lib/utils'
import { useCart } from '@/context/CartContext'

interface CartItemProps {
  item: CartItemType
}

export default function CartItem({ item }: CartItemProps) {
  const { removeFromCart, updateQuantity, isPending } = useCart()

  const { merchandise, quantity, cost } = item

  // Filter out "Default Title" — shown on products with no real options
  const variantTitle = merchandise.selectedOptions
    .filter(opt => opt.value !== 'Default Title')
    .map(opt => opt.value)
    .join(' / ')

  return (
    <div className={cn(
      'flex gap-4 py-6 border-b border-stone-200 last:border-0',
      'transition-opacity duration-200',
      isPending && 'opacity-50 pointer-events-none',
    )}>

      {/* ── IMAGE ──────────────────────────────────────────────── */}
      <div className="relative w-20 h-24 flex-shrink-0 bg-stone-100 overflow-hidden">
        {merchandise.product.featuredImage ? (
          <Image
            src={merchandise.product.featuredImage.url}
            alt={merchandise.product.featuredImage.altText ?? merchandise.product.title}
            fill
            sizes="80px"
            className="object-cover"
          />
        ) : (
          <div className="w-full h-full bg-stone-200" />
        )}
      </div>

      {/* ── DETAILS ────────────────────────────────────────────── */}
      <div className="flex-1 flex flex-col justify-between min-w-0">

        {/* Top row: title + price */}
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="font-sans text-sm text-black truncate">
              {merchandise.product.title}
            </p>
            {variantTitle && (
              <p className="font-sans text-xs text-stone-400 mt-0.5">
                {variantTitle}
              </p>
            )}
          </div>
          <p className="font-sans text-sm text-black flex-shrink-0">
            {formatPrice(cost.totalAmount)}
          </p>
        </div>

        {/* Bottom row: quantity controls + remove */}
        <div className="flex items-center justify-between mt-3">

          {/* Quantity control */}
          <div className="flex items-center border border-stone-200">
            <button
              onClick={() => updateQuantity(item.id, quantity - 1)}
              aria-label="Decrease quantity"
              className="w-8 h-8 flex items-center justify-center text-stone-500 hover:text-black transition-colors"
            >
              −
            </button>
            <span className="font-sans text-xs w-8 text-center">
              {quantity}
            </span>
            <button
              onClick={() => updateQuantity(item.id, quantity + 1)}
              aria-label="Increase quantity"
              className="w-8 h-8 flex items-center justify-center text-stone-500 hover:text-black transition-colors"
            >
              +
            </button>
          </div>

          {/* Remove */}
          <button
            onClick={() => removeFromCart(item.id)}
            className="font-sans text-xs tracking-wide text-stone-400 hover:text-black transition-colors"
          >
            Remove
          </button>

        </div>
      </div>
    </div>
  )
}