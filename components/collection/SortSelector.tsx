'use client'

import { useRouter, usePathname, useSearchParams } from 'next/navigation'
import { useCallback } from 'react'
import { SORT_OPTIONS, SortValue } from '@/lib/sort'

export type { SortValue }

interface SortSelectorProps {
  currentSort: SortValue
}

function SortIcon() {
  return (
    <svg width="12" height="10" viewBox="0 0 12 10" fill="none" aria-hidden>
      <rect y="0"  width="12" height="1.5" fill="currentColor" />
      <rect y="4"  width="9"  height="1.5" fill="currentColor" />
      <rect y="8"  width="6"  height="1.5" fill="currentColor" />
    </svg>
  )
}

export default function SortSelector({ currentSort }: SortSelectorProps) {
  const router       = useRouter()
  const pathname     = usePathname()
  const searchParams = useSearchParams()

  const handleChange = useCallback((value: string) => {
    const params = new URLSearchParams(searchParams.toString())
    if (value === 'featured') {
      params.delete('sort')
    } else {
      params.set('sort', value)
    }
    const query = params.toString()
    router.push(`${pathname}${query ? `?${query}` : ''}`, { scroll: false })
  }, [router, pathname, searchParams])

  return (
    <div className="relative flex items-center gap-2 cursor-pointer group">
      {/* Visual label */}
      <SortIcon />
      <span className="font-serif text-[10px] tracking-[0.18em] uppercase text-black group-hover:text-stone-400 transition-colors duration-200 pointer-events-none">
        Sort by
      </span>

      {/* Invisible native select layered on top for interaction */}
      <select
        value={currentSort}
        onChange={(e) => handleChange(e.target.value)}
        aria-label="Sort products"
        className="absolute inset-0 opacity-0 cursor-pointer w-full"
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
