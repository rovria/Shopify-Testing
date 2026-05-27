'use client'

import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useCart } from '@/context/CartContext'
import { cn } from '@/lib/utils'
import CartItem from './CartItem'

function formatTotal(amount: string, currencyCode: string): string {
  const formatted = new Intl.NumberFormat('en-US', {
    style:                 'currency',
    currency:              currencyCode,
    minimumFractionDigits: amount.endsWith('.00') ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(parseFloat(amount))
  return `${currencyCode} ${formatted}`
}

export default function CartDrawer() {
  const { cart, isOpen, closeCart, isPending } = useCart()

  const items     = cart?.lines.nodes ?? []
  const itemCount = cart?.totalQuantity ?? 0
  const bagLabel  = `BAG — ${String(itemCount).padStart(2, '0')}`

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') closeCart() }
    if (isOpen) document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [isOpen, closeCart])

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeCart}
            className="fixed inset-0 bg-black/25 z-50"
            aria-hidden="true"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.4, ease: [0.19, 1, 0.22, 1] as const }}
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-[440px] bg-white flex flex-col"
            role="dialog"
            aria-label="Shopping bag"
          >

            {/* ── Header ─────────────────────────────────────────── */}
            <div className="flex items-center justify-between px-6 h-11 border-b border-[#E5E5E5] shrink-0">
              <h2 className="font-serif text-[11px] tracking-[0.2em] uppercase font-semibold text-black">
                {bagLabel}
              </h2>
              <button
                onClick={closeCart}
                aria-label="Close bag"
                className="font-serif text-lg leading-none text-black hover:text-stone-400 transition-colors duration-200 -mr-0.5"
              >
                ×
              </button>
            </div>

            {/* ── Items ──────────────────────────────────────────── */}
            <div
              className={cn(
                'flex-1 overflow-y-auto',
                isPending && 'opacity-60 pointer-events-none'
              )}
            >
              {items.length > 0 ? (
                items.map((item) => <CartItem key={item.id} item={item} />)
              ) : (
                <div className="flex flex-col items-center justify-center h-full gap-5 px-6">
                  <p className="font-serif text-[11px] tracking-[0.2em] uppercase text-stone-400">
                    Your bag is empty
                  </p>
                  <button
                    onClick={closeCart}
                    className="font-serif text-[10px] tracking-[0.18em] uppercase border-b border-black pb-0.5 text-black hover:text-stone-400 transition-colors duration-200"
                  >
                    Continue Shopping
                  </button>
                </div>
              )}
            </div>

            {/* ── Footer ─────────────────────────────────────────── */}
            {items.length > 0 && cart && (
              <div className="shrink-0 border-t border-[#E5E5E5] px-6 pt-5 pb-6">

                {/* Estimated total row */}
                <div className="flex items-baseline justify-between mb-1">
                  <p className="font-serif text-[10px] tracking-[0.18em] uppercase text-black">
                    Estimated Total
                  </p>
                  <p className="font-serif text-[13px] tracking-[0.06em] font-semibold text-black">
                    {formatTotal(
                      cart.cost.totalAmount.amount,
                      cart.cost.totalAmount.currencyCode
                    )}
                  </p>
                </div>

                {/* Note */}
                <p className="font-sans text-[10px] text-stone-400 leading-relaxed mb-5">
                  Incl. import duties. Sales tax will be calculated at checkout.
                </p>

                {/* Checkout */}
                <a
                  href={cart.checkoutUrl}
                  className="block w-full text-center font-serif text-[10px] tracking-[0.22em] uppercase bg-black text-white h-12 flex items-center justify-center hover:bg-stone-900 transition-colors duration-200"
                >
                  Checkout
                </a>

              </div>
            )}

          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
