// components/product/VariantSelector.tsx
//
// Renders the option selectors for a product (Size, Color, etc.)
//
// How Shopify variants work:
//   A product has OPTIONS: [{ name: "Size", values: ["XS","S","M","L"] }]
//   A product has VARIANTS: every combination of options
//   "XS" + "Black" = one variant with its own price, availability, and ID
//
// This component renders buttons for each option value.
// It tracks which options are selected and tells the parent
// which variant matches the current selection.

'use client'

import { cn } from '@/lib/utils'
import { ProductOption, ProductVariant } from '@/lib/shopify/types'

interface VariantSelectorProps {
  options: ProductOption[]
  variants: ProductVariant[]
  selectedOptions: Record<string, string>     // { Size: "M", Color: "Black" }
  onChange: (optionName: string, value: string) => void
}

export default function VariantSelector({
  options,
  variants,
  selectedOptions,
  onChange,
}: VariantSelectorProps) {

  // Determine if a specific option value is available for purchase.
  // A value is unavailable if ALL variants containing it are sold out.
  function isValueAvailable(optionName: string, value: string): boolean {
    return variants.some((variant) => {
      const hasThisValue = variant.selectedOptions.some(
        (opt) => opt.name === optionName && opt.value === value
      )
      return hasThisValue && variant.availableForSale
    })
  }

  // Filter out options with only one value — no point showing a selector
  // for "Title: Default Title" (Shopify's placeholder for simple products)
  const visibleOptions = options.filter(
    (opt) => !(opt.values.length === 1 && opt.values[0] === 'Default Title')
  )

  if (!visibleOptions.length) return null

  return (
    <div className="space-y-6">
      {visibleOptions.map((option) => (
        <div key={option.id}>

          {/* Option label — "Size", "Color", etc. */}
          <div className="flex items-center justify-between mb-3">
            <p className="font-sans text-xs tracking-widest uppercase text-stone-500">
              {option.name}
            </p>
            {/* Selected value shown inline */}
            <p className="font-sans text-xs text-black">
              {selectedOptions[option.name]}
            </p>
          </div>

          {/* Value buttons */}
          <div className="flex flex-wrap gap-2">
            {option.values.map((value) => {
              const isSelected   = selectedOptions[option.name] === value
              const isAvailable  = isValueAvailable(option.name, value)

              return (
                <button
                  key={value}
                  onClick={() => isAvailable && onChange(option.name, value)}
                  disabled={!isAvailable}
                  className={cn(
                    'relative font-sans text-xs tracking-wide',
                    'px-4 py-2.5 border',
                    'transition-all duration-200',
                    // Default state
                    'border-stone-200 text-stone-600',
                    // Hover (available, not selected)
                    !isSelected && isAvailable && 'hover:border-black hover:text-black',
                    // Selected state
                    isSelected && 'border-black text-black bg-black text-white',
                    // Unavailable — show with strikethrough diagonal
                    !isAvailable && 'opacity-30 cursor-not-allowed',
                  )}
                >
                  {value}
                  {/* Diagonal strikethrough line for sold-out values */}
                  {!isAvailable && (
                    <span
                      aria-hidden
                      className="absolute inset-0 flex items-center justify-center pointer-events-none"
                    >
                      <span className="w-full h-px bg-stone-400 rotate-[-20deg] block" />
                    </span>
                  )}
                </button>
              )
            })}
          </div>

        </div>
      ))}
    </div>
  )
}