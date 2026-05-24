import Link from 'next/link'
import { Collection } from '@/lib/shopify/types'

const INFO_LINKS = [
  { label: 'About',          href: '/about'          },
  { label: 'Sustainability', href: '/sustainability'  },
  { label: 'Careers',        href: '/careers'         },
]

const SUPPORT_LINKS = [
  { label: 'Shipping & Returns', href: '/shipping'   },
  { label: 'Size Guide',         href: '/size-guide'  },
  { label: 'Contact',            href: '/contact'     },
  { label: 'FAQ',                href: '/faq'         },
]

interface FooterProps {
  collections: Collection[]
}

export default function Footer({ collections }: FooterProps) {
  const year = new Date().getFullYear()

  const shopLinks = [
    ...collections.slice(0, 5).map(c => ({ label: c.title, href: `/collections/${c.handle}` })),
    { label: 'All Collections', href: '/collections' },
  ]

  return (
    <footer className="border-t border-stone-200 bg-cream mt-auto">

      <div className="max-w-480 mx-auto px-6 md:px-10 lg:px-16 py-16 md:py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-8">

          {/* Brand column */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="inline-block mb-4">
              <span className="font-serif text-lg tracking-widest uppercase">
                MAISON
              </span>
            </Link>
            <p className="font-sans text-xs text-stone-500 leading-relaxed max-w-[180px]">
              Considered design.<br />Enduring quality.
            </p>
          </div>

          {/* Shop — dynamic from Shopify */}
          <div>
            <p className="font-sans text-2xs tracking-widest uppercase text-stone-400 mb-5">
              Shop
            </p>
            <ul className="space-y-3">
              {shopLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-sans text-xs text-stone-600 hover:text-black transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <p className="font-sans text-2xs tracking-widest uppercase text-stone-400 mb-5">
              Company
            </p>
            <ul className="space-y-3">
              {INFO_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-sans text-xs text-stone-600 hover:text-black transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <p className="font-sans text-2xs tracking-widest uppercase text-stone-400 mb-5">
              Support
            </p>
            <ul className="space-y-3">
              {SUPPORT_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-sans text-xs text-stone-600 hover:text-black transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>

      <div className="border-t border-stone-200 px-6 md:px-10 lg:px-16 py-5">
        <div className="max-w-480 mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-sans text-2xs text-stone-400 tracking-wide">
            © {year} MAISON. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="font-sans text-2xs text-stone-400 hover:text-black transition-colors duration-300">
              Privacy Policy
            </Link>
            <Link href="/terms" className="font-sans text-2xs text-stone-400 hover:text-black transition-colors duration-300">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>

    </footer>
  )
}
