// app/actions/cart.ts
//
// Server Actions — functions that run on the server but can be called
// from client components directly (no API route boilerplate needed).
//
// 'use server' at the top marks every export as a Server Action.
//
// WHY SERVER ACTIONS FOR CART?
// Our Shopify credentials live in server-only env vars.
// Cart mutations must go through the server to keep the token safe.
// Server Actions give us a direct bridge: client component → server function.
//
// WHY COOKIES FOR CART ID?
// The cart ID must persist across page refreshes and navigation.
// Cookies are readable server-side (unlike localStorage), which means
// we can restore the cart on initial page load without a client round-trip.
// httpOnly: true means JavaScript cannot read it — XSS protection.

'use server'

import { cookies } from 'next/headers'
import {
  createCart,
  addToCart,
  removeFromCart,
  updateCart,
  getCart,
} from '@/lib/shopify'
import { Cart } from '@/lib/shopify/types'

const CART_COOKIE = 'maison_cart_id'

const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'strict' as const,
  maxAge: 60 * 60 * 24 * 30,   // 30 days
}

// ─── GET CART ─────────────────────────────────────────────────────
// Called on app load to restore an existing cart session.
// Returns null if no cart exists yet (new visitor).

export async function getCartAction(): Promise<Cart | null> {
  const cookieStore = await cookies()
  const cartId = cookieStore.get(CART_COOKIE)?.value
  if (!cartId) return null

  try {
    const cart = await getCart(cartId)
    // Cart may have expired on Shopify's side — if so, clear the cookie
    if (!cart) {
      cookieStore.delete(CART_COOKIE)
      return null
    }
    return cart
  } catch {
    return null
  }
}

// ─── ADD TO CART ──────────────────────────────────────────────────
// Creates a new cart if none exists, otherwise adds to existing.
// Always returns the full updated cart.

export async function addToCartAction(
  merchandiseId: string,
  quantity = 1
): Promise<Cart> {
  const cookieStore = await cookies()
  const cartId = cookieStore.get(CART_COOKIE)?.value

  if (cartId) {
    // Existing cart — add to it
    return addToCart(cartId, [{ merchandiseId, quantity }])
  } else {
    // No cart yet — create one
    const cart = await createCart([{ merchandiseId, quantity }])
    cookieStore.set(CART_COOKIE, cart.id, COOKIE_OPTIONS)
    return cart
  }
}

// ─── REMOVE FROM CART ─────────────────────────────────────────────
// lineId is the cart LINE id — not the product or variant id.
// Each item in the cart gets its own line id from Shopify.

export async function removeFromCartAction(lineId: string): Promise<Cart | null> {
  const cookieStore = await cookies()
  const cartId = cookieStore.get(CART_COOKIE)?.value
  if (!cartId) return null
  return removeFromCart(cartId, [lineId])
}

// ─── UPDATE QUANTITY ──────────────────────────────────────────────

export async function updateCartAction(
  lineId: string,
  quantity: number
): Promise<Cart | null> {
  const cookieStore = await cookies()
  const cartId = cookieStore.get(CART_COOKIE)?.value
  if (!cartId) return null

  // quantity = 0 means remove — Shopify handles this
  if (quantity === 0) {
    return removeFromCart(cartId, [lineId])
  }

  return updateCart(cartId, [{ id: lineId, quantity }])
}