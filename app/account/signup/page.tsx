'use client'

import { useState, useTransition } from 'react'
import Link from 'next/link'
import { signupAction } from '@/app/actions/customer'

export default function SignupPage() {
  const [error, setError]            = useState('')
  const [isPending, startTransition] = useTransition()

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError('')
    const formData = new FormData(e.currentTarget)
    startTransition(async () => {
      const result = await signupAction(formData)
      if (result?.error) setError(result.error)
    })
  }

  return (
    <main className="pt-(--header-height) min-h-screen flex items-center justify-center px-6">
      <div className="w-full max-w-sm">

        <p className="font-sans text-xs tracking-widest uppercase text-stone-400 mb-3 text-center">
          Join MAISON
        </p>
        <h1 className="font-serif text-4xl tracking-tighter text-center mb-10">
          Create Account
        </h1>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="firstName" className="font-sans text-xs tracking-widest uppercase text-stone-500 block mb-2">
                First Name
              </label>
              <input
                id="firstName"
                name="firstName"
                type="text"
                required
                autoComplete="given-name"
                className="w-full border border-stone-200 px-4 py-3 font-sans text-sm bg-transparent focus:outline-none focus:border-black transition-colors duration-200"
              />
            </div>
            <div>
              <label htmlFor="lastName" className="font-sans text-xs tracking-widest uppercase text-stone-500 block mb-2">
                Last Name
              </label>
              <input
                id="lastName"
                name="lastName"
                type="text"
                required
                autoComplete="family-name"
                className="w-full border border-stone-200 px-4 py-3 font-sans text-sm bg-transparent focus:outline-none focus:border-black transition-colors duration-200"
              />
            </div>
          </div>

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
              className="w-full border border-stone-200 px-4 py-3 font-sans text-sm bg-transparent focus:outline-none focus:border-black transition-colors duration-200"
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
              minLength={8}
              autoComplete="new-password"
              className="w-full border border-stone-200 px-4 py-3 font-sans text-sm bg-transparent focus:outline-none focus:border-black transition-colors duration-200"
            />
            <p className="font-sans text-2xs text-stone-400 mt-1.5">Minimum 8 characters</p>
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
            {isPending ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        <p className="font-sans text-xs text-stone-500 text-center mt-8">
          Already have an account?{' '}
          <Link href="/account/login" className="text-black underline hover:text-stone-600 transition-colors">
            Sign in
          </Link>
        </p>

      </div>
    </main>
  )
}
