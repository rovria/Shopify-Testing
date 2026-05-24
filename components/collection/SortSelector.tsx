// components/collection/SortSelector.tsx
//
// Client component — updates the URL's ?sort= param on change.
// The collection page reads that param server-side and passes it to Shopify.
//
// URL-based sorting means:
//   ✓ Shareable sorted URLs
//   ✓ Browser back/forward works correctly
//   ✓ No extra client state needed

'use client'

import { useRouter, usePathname, useSearchParams } from 'next/navigation'
import { useCallback } from 'react'
import { SORT_OPTIONS, SortValue } from '@/lib/sort'

export type { SortValue }

interface SortSelectorProps {
  currentSort: SortValue
}

export default function SortSelector({ currentSort }: SortSelectorProps) {
  const router      = useRouter()
  const pathname    = usePathname()
  const searchParams = useSearchParams()

  const handleChange = useCallback((value: string) => {
    // Build new search params, preserving any existing ones (future filters)
    const params = new URLSearchParams(searchParams.toString())

    if (value === 'featured') {
      params.delete('sort')   // featured is default — clean URL, no param needed
    } else {
      params.set('sort', value)
    }

    const query = params.toString()
    router.push(`${pathname}${query ? `?${query}` : ''}`, { scroll: false })
  }, [router, pathname, searchParams])

  return (
    <div className="flex items-center gap-3">
      <label
        htmlFor="sort"
        className="font-sans text-xs tracking-widest uppercase text-stone-400 hidden sm:block"
      >
        Sort
      </label>
      <select
        id="sort"
        value={currentSort}
        onChange={(e) => handleChange(e.target.value)}
        className="font-sans text-xs tracking-wide bg-transparent border border-stone-200 px-3 py-2 text-stone-600 hover:border-stone-400 focus:outline-none focus:border-black transition-colors duration-200 cursor-pointer"
      >
        {SORT_OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  )
}