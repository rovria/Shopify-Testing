'use client'

import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useCart } from '@/context/CartContext'
import { formatPrice } from '@/lib/utils'
import { cn } from '@/lib/utils'
import CartItem from './CartItem'

export default function CartDrawer() {
  const { cart, isOpen, closeCart, isPending } = useCart()

  const items = cart?.lines.nodes ?? []
  const itemCount = cart?.totalQuantity ?? 0

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCart()
    }
    if (isOpen) document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [isOpen, closeCart])

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeCart}
            className="fixed inset-0 bg-black/30 z-50 backdrop-blur-sm"
            aria-hidden="true"
          />

          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.45, ease: [0.19, 1, 0.22, 1] }}
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-cream flex flex-col shadow-2xl"
            role="dialog"
            aria-label="Shopping cart"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-stone-200">
              <div className="flex items-baseline gap-3">
                <h2 className="font-serif text-2xl tracking-tight">
                  Your Cart
                </h2>
                {itemCount > 0 && (
                  <span className="font-sans text-xs text-stone-400 tracking-wide">
                    {itemCount} {itemCount === 1 ? 'item' : 'items'}
                  </span>
                )}
              </div>
              <button
                onClick={closeCart}
                aria-label="Close cart"
                className="font-sans text-xs tracking-widest uppercase text-stone-500 hover:text-black transition-colors duration-300"
              >
                Close
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6">
              {items.length > 0 ? (
                <div className={cn('transition-opacity duration-200', isPending && 'opacity-60')}>
                  {items.map((item) => (
                    <CartItem key={item.id} item={item} />
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-full gap-6 py-20">
                  <p className="font-serif text-2xl text-stone-400 tracking-tight">
                    Your cart is empty
                  </p>
                  <button
                    onClick={closeCart}
                    className="font-sans text-xs tracking-widest uppercase border-b border-black pb-0.5"
                  >
                    Continue Shopping
                  </button>
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && cart && (
              <div className="border-t border-stone-200 px-6 py-6 space-y-4">
                <div className="flex items-center justify-between">
                  <p className="font-sans text-sm text-stone-500 tracking-wide">
                    Subtotal
                  </p>
                  <p className="font-sans text-sm text-black">
                    {formatPrice(cart.cost.subtotalAmount)}
                  </p>
                </div>

                <p className="font-sans text-xs text-stone-400 leading-relaxed">
                  Taxes and shipping calculated at checkout
                </p>

                <a
                  href={cart.checkoutUrl}
                  className="block w-full text-center font-sans text-xs tracking-widest uppercase bg-black text-white py-5 px-8 hover:bg-stone-800 transition-colors duration-300"
                >
                  Checkout
                </a>

                <button
                  onClick={closeCart}
                  className="block w-full text-center font-sans text-xs tracking-widest uppercase text-stone-400 hover:text-black transition-colors duration-300 py-1"
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
