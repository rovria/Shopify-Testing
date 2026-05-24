'use client'

import { useState, useTransition } from 'react'
import Link from 'next/link'
import { loginAction } from '@/app/actions/customer'

export default function LoginPage() {
  const [error, setError]     = useState('')
  const [isPending, startTransition] = useTransition()

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError('')
    const formData = new FormData(e.currentTarget)
    startTransition(async () => {
      const result = await loginAction(formData)
      if (result?.error) setError(result.error)
    })
  }

  return (
    <main className="pt-(--header-height) min-h-screen flex items-center justify-center px-6">
      <div className="w-full max-w-sm">

        <p className="font-sans text-xs tracking-widest uppercase text-stone-400 mb-3 text-center">
          Welcome Back
        </p>
        <h1 className="font-serif text-4xl tracking-tighter text-center mb-10">
          Sign In
        </h1>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="email" className="font-sans text-xs tracking-widest uppercase text-stone-500 block mb-2">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              className="w-full border border-stone-200 px-4 py-3 font-sans text-sm text-black bg-transparent focus:outline-none focus:border-black transition-colors duration-200"
            />
          </div>

          <div>
            <label htmlFor="password" className="font-sans text-xs tracking-widest uppercase text-stone-500 block mb-2">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              autoComplete="current-password"
              className="w-full border border-stone-200 px-4 py-3 font-sans text-sm text-black bg-transparent focus:outline-none focus:border-black transition-colors duration-200"
            />
          </div>

          {error && (
            <p className="font-sans text-xs text-red-600 leading-relaxed">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={isPending}
            className="w-full bg-black text-white font-sans text-xs tracking-widest uppercase py-4 hover:bg-stone-800 transition-colors duration-300 disabled:opacity-50"
          >
            {isPending ? 'Signing In...' : 'Sign In'}
          </button>
        </form>

        <p className="font-sans text-xs text-stone-500 text-center mt-8">
          No account?{' '}
          <Link href="/account/signup" className="text-black underline hover:text-stone-600 transition-colors">
            Create one
          </Link>
        </p>

      </div>
    </main>
  )
}
