// context/CartContext.tsx
//
// Global cart state — available to every component in the app.
//
// React Context works by: a Provider component wraps the app in layout.tsx,
// and any component anywhere in the tree can call useCart() to read
// the current cart and call actions (addToCart, removeFromCart, etc.)
//
// WHY NOT ZUSTAND OR REDUX?
// For a single slice of state (the cart), Context is sufficient and
// avoids an extra dependency. We'd consider Zustand if we had 5+ slices.

'use client'

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useTransition,
} from 'react'
import { Cart } from '@/lib/shopify/types'
import {
  getCartAction,
  addToCartAction,
  removeFromCartAction,
  updateCartAction,
} from '@/app/actions/cart'

// ─── TYPES ────────────────────────────────────────────────────────

interface CartContextType {
  cart:           Cart | null
  isOpen:         boolean
  isPending:      boolean        // true while a cart action is in flight
  openCart:       () => void
  closeCart:      () => void
  addToCart:      (merchandiseId: string, quantity?: number) => Promise<void>
  removeFromCart: (lineId: string) => Promise<void>
  updateQuantity: (lineId: string, quantity: number) => Promise<void>
}

// ─── CONTEXT ──────────────────────────────────────────────────────

const CartContext = createContext<CartContextType | null>(null)

// ─── PROVIDER ─────────────────────────────────────────────────────

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart,    setCart]    = useState<Cart | null>(null)
  const [isOpen,  setIsOpen]  = useState(false)

  // useTransition gives us isPending — a boolean that's true while
  // a non-urgent state update (our server action) is processing.
  // This lets the UI stay responsive during the async action.
  const [isPending, startTransition] = useTransition()

  // Restore existing cart session on first load
  useEffect(() => {
    getCartAction().then(setCart).catch(() => setCart(null))
  }, [])

  const openCart  = useCallback(() => setIsOpen(true),  [])
  const closeCart = useCallback(() => setIsOpen(false), [])

  // ── ADD TO CART ─────────────────────────────────────────────────
  const addToCart = useCallback(
    async (merchandiseId: string, quantity = 1) => {
      startTransition(async () => {
        try {
          const updatedCart = await addToCartAction(merchandiseId, quantity)
          setCart(updatedCart)
          setIsOpen(true)    // auto-open drawer after adding
        } catch (err) {
          console.error('Add to cart failed:', err)
        }
      })
    },
    []
  )

  // ── REMOVE FROM CART ────────────────────────────────────────────
  const removeFromCart = useCallback(async (lineId: string) => {
    startTransition(async () => {
      try {
        const updatedCart = await removeFromCartAction(lineId)
        setCart(updatedCart)
      } catch (err) {
        console.error('Remove from cart failed:', err)
      }
    })
  }, [])

  // ── UPDATE QUANTITY ─────────────────────────────────────────────
  const updateQuantity = useCallback(
    async (lineId: string, quantity: number) => {
      startTransition(async () => {
        try {
          const updatedCart = await updateCartAction(lineId, quantity)
          setCart(updatedCart)
        } catch (err) {
          console.error('Update cart failed:', err)
        }
      })
    },
    []
  )

  return (
    <CartContext.Provider
      value={{
        cart,
        isOpen,
        isPending,
        openCart,
        closeCart,
        addToCart,
        removeFromCart,
        updateQuantity,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

// ─── HOOK ─────────────────────────────────────────────────────────
//
// Throws a helpful error if used outside of CartProvider.
// This catches the common mistake of forgetting to wrap the app.

export function useCart(): CartContextType {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart() must be used inside <CartProvider>')
  return ctx
}