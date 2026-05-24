'use client'

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from 'react'

const WISHLIST_KEY = 'maison_wishlist'

export interface WishlistItem {
  id: string
  handle: string
  title: string
  price: string
  currencyCode: string
  image: string | null
  imageAlt: string | null
}

interface WishlistContextType {
  items: WishlistItem[]
  toggle: (item: WishlistItem) => void
  isWishlisted: (id: string) => boolean
  count: number
}

const WishlistContext = createContext<WishlistContextType | null>(null)

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<WishlistItem[]>([])

  // Hydrate from localStorage once on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(WISHLIST_KEY)
      if (stored) setItems(JSON.parse(stored))
    } catch {
      // localStorage may be unavailable (private browsing, SSR)
    }
  }, [])

  const toggle = useCallback((item: WishlistItem) => {
    setItems((prev) => {
      const exists = prev.some((i) => i.id === item.id)
      const next   = exists ? prev.filter((i) => i.id !== item.id) : [...prev, item]
      try {
        localStorage.setItem(WISHLIST_KEY, JSON.stringify(next))
      } catch {}
      return next
    })
  }, [])

  const isWishlisted = useCallback(
    (id: string) => items.some((i) => i.id === id),
    [items]
  )

  return (
    <WishlistContext.Provider
      value={{ items, toggle, isWishlisted, count: items.length }}
    >
      {children}
    </WishlistContext.Provider>
  )
}

export function useWishlist(): WishlistContextType {
  const ctx = useContext(WishlistContext)
  if (!ctx) throw new Error('useWishlist() must be inside <WishlistProvider>')
  return ctx
}
