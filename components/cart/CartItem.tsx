'use client'

import Image from 'next/image'
import { CartItem as CartItemType } from '@/lib/shopify/types'
import { cn } from '@/lib/utils'
import { useCart } from '@/context/CartContext'

interface CartItemProps {
  item: CartItemType
}

function formatItemPrice(amount: string, currencyCode: string): string {
  const formatted = new Intl.NumberFormat('en-US', {
    style:                 'currency',
    currency:              currencyCode,
    minimumFractionDigits: amount.endsWith('.00') ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(parseFloat(amount))
  return `${currencyCode} ${formatted}`
}

export default function CartItem({ item }: CartItemProps) {
  const { removeFromCart, updateQuantity, isPending } = useCart()
  const { merchandise, quantity } = item

  // Filter "Default Title" — appears on single-variant products
  const options = merchandise.selectedOptions.filter(
    (o) => o.value !== 'Default Title'
  )

  const price = formatItemPrice(
    merchandise.price.amount,
    merchandise.price.currencyCode
  )

  return (
    <div
      className={cn(
        'flex gap-4 px-6 py-5 border-b border-[#E5E5E5]',
        isPending && 'opacity-50 pointer-events-none'
      )}
    >

      {/* ── Product image ───────────────────────────────────────── */}
      <div className="relative w-[100px] h-[100px] shrink-0 bg-[#C0C0C0] overflow-hidden">
        {merchandise.product.featuredImage ? (
          <Image
            src={merchandise.product.featuredImage.url}
            alt={merchandise.product.featuredImage.altText ?? merchandise.product.title}
            fill
            sizes="100px"
            className="object-cover"
          />
        ) : null}
      </div>

      {/* ── Details ────────────────────────────────────────────── */}
      <div className="flex-1 flex flex-col min-w-0">

        {/* Name + price */}
        <div className="flex items-start justify-between gap-3 mb-2">
          <p className="font-serif text-[11px] tracking-[0.14em] uppercase text-black font-medium leading-tight">
            {merchandise.product.title}
          </p>
          <p className="font-serif text-[11px] tracking-[0.1em] uppercase text-black shrink-0">
            {price}
          </p>
        </div>

        {/* Options: COLOR: BLACK / SIZE: M */}
        {options.length > 0 && (
          <div className="mb-3 space-y-0.5">
            {options.map((opt) => (
              <p
                key={opt.name}
                className="font-serif text-[10px] tracking-[0.1em] uppercase text-stone-400"
              >
                {opt.name}: {opt.value}
              </p>
            ))}
          </div>
        )}

        {/* Quantity selector — 3-cell black-border grid */}
        <div className="flex border border-black w-fit">
          <button
            onClick={() => updateQuantity(item.id, quantity - 1)}
            aria-label="Decrease quantity"
            className="w-[46px] h-9 flex items-center justify-center font-serif text-sm text-black hover:bg-stone-50 transition-colors duration-150 border-r border-black"
          >
            −
          </button>

          <span className="w-[46px] h-9 flex items-center justify-center font-serif text-[11px] tracking-[0.1em] text-black select-none">
            {String(quantity).padStart(2, '0')}
          </span>

          <button
            onClick={() => updateQuantity(item.id, quantity + 1)}
            aria-label="Increase quantity"
            className="w-[46px] h-9 flex items-center justify-center font-serif text-sm text-black hover:bg-stone-50 transition-colors duration-150 border-l border-black"
          >
            +
          </button>
        </div>

        {/* Remove */}
        <button
          onClick={() => removeFromCart(item.id)}
          className="mt-2 font-serif text-[10px] tracking-[0.14em] uppercase text-stone-400 hover:text-black transition-colors duration-200 text-left w-fit"
        >
          Remove
        </button>

      </div>
    </div>
  )
}
