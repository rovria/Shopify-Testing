'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ProductCard as ProductCardType } from '@/lib/shopify/types'
import { cn } from '@/lib/utils'

interface ProductCardProps {
  product: ProductCardType
  index?: number
  priority?: boolean
}

// Maps Shopify colour option values to CSS hex strings.
// Unknown values fall back to a neutral mid-grey swatch.
const COLOR_MAP: Record<string, string> = {
  black:       '#0A0A0A',
  white:       '#F5F5F5',
  grey:        '#808080',
  gray:        '#808080',
  'dark grey': '#3D3D3D',
  'dark gray': '#3D3D3D',
  'light grey':'#C8C8C8',
  'light gray':'#C8C8C8',
  cream:       '#EDE9DF',
  navy:        '#1B2A4A',
  olive:       '#6B6B3A',
  tan:         '#C4A882',
  brown:       '#6B4226',
  red:         '#C0392B',
  blue:        '#2980B9',
  green:       '#27AE60',
  yellow:      '#F1C40F',
  orange:      '#E67E22',
  pink:        '#FCA5A5',
  purple:      '#7C3AED',
}

function resolveColor(value: string): string {
  return COLOR_MAP[value.toLowerCase()] ?? '#A0A0A0'
}

function ColorDots({ product }: { product: ProductCardType }) {
  // Collect unique colour option values across all variants
  const seen = new Set<string>()
  const colors: string[] = []

  for (const variant of product.variants.nodes) {
    const colorOpt = variant.selectedOptions.find(
      (o) => o.name.toLowerCase() === 'color' || o.name.toLowerCase() === 'colour'
    )
    if (colorOpt && !seen.has(colorOpt.value)) {
      seen.add(colorOpt.value)
      colors.push(colorOpt.value)
    }
  }

  if (colors.length === 0) return null

  return (
    <div className="flex items-center gap-1">
      {colors.slice(0, 5).map((c) => (
        <span
          key={c}
          title={c}
          className="w-1.5 h-1.5 rounded-full inline-block ring-[0.5px] ring-black/10"
          style={{ backgroundColor: resolveColor(c) }}
        />
      ))}
    </div>
  )
}

function formatUsdPrice(amount: string, currencyCode: string): string {
  const num = parseFloat(amount)
  const formatted = new Intl.NumberFormat('en-US', {
    style:                 'currency',
    currency:              currencyCode,
    minimumFractionDigits: amount.endsWith('.00') ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(num)
  return `${currencyCode} ${formatted}`
}

export default function ProductCard({
  product,
  index = 0,
  priority = false,
}: ProductCardProps) {
  const [hovered, setHovered] = useState(false)
  const price = product.priceRange.minVariantPrice

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.07, ease: [0.19, 1, 0.22, 1] as const }}
    >
      <Link
        href={`/products/${product.handle}`}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="group block"
      >
        {/* ── Product image ──────────────────────────────────── */}
        <div className="relative overflow-hidden bg-[#C0C0C0] aspect-square mb-2.5">
          {product.featuredImage ? (
            <Image
              src={product.featuredImage.url}
              alt={product.featuredImage.altText ?? product.title}
              fill
              sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
              className={cn(
                'object-cover transition-transform duration-700 ease-out-expo',
                hovered && 'scale-105'
              )}
              priority={priority}
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-serif text-[9px] tracking-widest uppercase text-black/30">
                NO IMAGE
              </span>
            </div>
          )}

          {!product.availableForSale && (
            <div className="absolute top-2.5 left-2.5">
              <span className="font-serif text-[9px] tracking-widest uppercase bg-white text-black px-2 py-0.5">
                SOLD OUT
              </span>
            </div>
          )}
        </div>

        {/* ── Info row: name | colour dots | price ───────────── */}
        <div className="flex items-center justify-between gap-2 px-0.5">
          <p className="font-serif text-[10px] tracking-[0.14em] uppercase text-black truncate">
            {product.title}
          </p>

          <ColorDots product={product} />

          <p className="font-serif text-[10px] tracking-[0.1em] uppercase text-black whitespace-nowrap shrink-0">
            {formatUsdPrice(price.amount, price.currencyCode)}
          </p>
        </div>
      </Link>
    </motion.div>
  )
}
