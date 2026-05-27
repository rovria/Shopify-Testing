'use client'

import { useEffect, useRef, useState, useTransition } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { subscribeToNewsletter } from '@/app/actions/newsletter'

interface NewsletterModalProps {
  open:    boolean
  onClose: () => void
}

export default function NewsletterModal({ open, onClose }: NewsletterModalProps) {
  const [email, setEmail]         = useState('')
  const [error, setError]         = useState('')
  const [success, setSuccess]     = useState(false)
  const [isPending, startTransition] = useTransition()
  const inputRef = useRef<HTMLInputElement>(null)

  /* ── Reset state when modal closes ─────────────────────────────── */
  useEffect(() => {
    if (!open) {
      setTimeout(() => {
        setEmail('')
        setError('')
        setSuccess(false)
      }, 400)
    } else {
      setTimeout(() => inputRef.current?.focus(), 120)
    }
  }, [open])

  /* ── Body scroll lock ───────────────────────────────────────────── */
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  /* ── Escape key ─────────────────────────────────────────────────── */
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    startTransition(async () => {
      const result = await subscribeToNewsletter(email)
      if (result.success) {
        setSuccess(true)
      } else {
        setError(result.error)
      }
    })
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* ── Backdrop ──────────────────────────────────────────── */}
          <motion.div
            key="newsletter-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[80] bg-black/70"
            onClick={onClose}
          />

          {/* ── Modal ─────────────────────────────────────────────── */}
          <motion.div
            key="newsletter-modal"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.4, ease: [0.19, 1, 0.22, 1] as const }}
            className="fixed inset-0 z-[90] flex items-center justify-center px-4 pointer-events-none"
          >
            <div
              className="relative w-full max-w-sm bg-white pointer-events-auto"
              onClick={(e) => e.stopPropagation()}
            >

              {/* Close button */}
              <button
                onClick={onClose}
                aria-label="Close"
                className="absolute top-5 right-5 font-serif text-[10px] tracking-[0.18em] uppercase text-stone-400 hover:text-black transition-colors duration-200"
              >
                ×
              </button>

              <div className="px-8 pt-10 pb-8">
                <AnimatePresence mode="wait">
                  {success ? (
                    /* ── Success state ──────────────────────────────── */
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.35 }}
                      className="flex flex-col items-center text-center py-4"
                    >
                      {/* Animated circle check */}
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.1 }}
                        className="w-12 h-12 rounded-full border border-black flex items-center justify-center mb-6"
                      >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 13l4 4L19 7" />
                        </svg>
                      </motion.div>

                      <p className="font-serif text-[11px] tracking-[0.22em] uppercase text-black mb-2">
                        YOU&apos;RE IN.
                      </p>
                      <p className="font-serif text-[10px] tracking-[0.1em] uppercase text-stone-400">
                        Welcome to MILIOS.
                      </p>
                    </motion.div>
                  ) : (
                    /* ── Form state ─────────────────────────────────── */
                    <motion.div
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      {/* Heading */}
                      <p className="font-serif text-[9px] tracking-[0.22em] uppercase text-stone-400 mb-1">
                        MILIOS STUDIO
                      </p>
                      <h2 className="font-serif text-xl tracking-tight uppercase text-black mb-3">
                        NEWSLETTER
                      </h2>
                      <p className="font-serif text-[10px] tracking-[0.1em] uppercase text-stone-400 leading-relaxed mb-7">
                        Early access. Exclusive drops.<br />No noise.
                      </p>

                      {/* Email form */}
                      <form onSubmit={handleSubmit} noValidate>
                        <div className="border-b border-black mb-6">
                          <input
                            ref={inputRef}
                            type="email"
                            value={email}
                            onChange={(e) => { setEmail(e.target.value); setError('') }}
                            placeholder="YOUR EMAIL"
                            required
                            disabled={isPending}
                            className="
                              w-full bg-transparent outline-none py-2
                              font-serif text-[11px] tracking-[0.16em] uppercase
                              text-black placeholder:text-stone-300
                              disabled:opacity-50
                            "
                          />
                        </div>

                        {error && (
                          <p className="font-serif text-[9px] tracking-[0.14em] uppercase text-red-500 mb-4">
                            {error}
                          </p>
                        )}

                        <button
                          type="submit"
                          disabled={isPending || !email}
                          className="
                            w-full bg-black text-white
                            font-serif text-[10px] tracking-[0.22em] uppercase
                            py-4 transition-colors duration-200
                            hover:bg-stone-900
                            disabled:opacity-40 disabled:cursor-not-allowed
                          "
                        >
                          {isPending ? 'SUBSCRIBING...' : 'SUBSCRIBE'}
                        </button>
                      </form>

                      <p className="font-serif text-[8px] tracking-[0.1em] uppercase text-stone-300 mt-4 text-center">
                        You can unsubscribe at any time.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
