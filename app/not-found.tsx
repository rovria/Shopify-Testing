// app/not-found.tsx
//
// Renders when notFound() is called from a page, or when Next.js
// can't match a URL to any route.
// Keeps the same header/footer since layout.tsx wraps it automatically.

import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="pt-[var(--header-height)] flex-1 flex items-center justify-center px-6">
      <div className="text-center">
        <p className="font-sans text-xs tracking-widest uppercase text-stone-400 mb-6">
          404
        </p>
        <h1 className="font-serif text-5xl md:text-6xl tracking-tighter mb-6">
          Page Not Found
        </h1>
        <p className="font-sans text-sm text-stone-500 mb-10 max-w-sm mx-auto leading-relaxed">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link
          href="/"
          className="font-sans text-xs tracking-widest uppercase border-b border-black pb-0.5 hover:text-stone-500 hover:border-stone-500 transition-colors duration-300"
        >
          Return Home
        </Link>
      </div>
    </main>
  )
}