'use client'

import { useRef, useEffect, useState } from 'react'
import ProductGallery from './ProductGallery'
import ProductInfo from './ProductInfo'
import { Product } from '@/lib/shopify/types'

interface ProductPageLayoutProps {
  product: Product
}

export default function ProductPageLayout({ product }: ProductPageLayoutProps) {
  const infoRef  = useRef<HTMLDivElement>(null)
  const [bottomPad, setBottomPad] = useState(0)

  useEffect(() => {
    const el = infoRef.current
    if (!el) return

    function update() {
      if (!el) return
      setBottomPad(window.innerWidth >= 1024 ? 0 : el.offsetHeight)
    }

    const obs = new ResizeObserver(update)
    obs.observe(el)
    window.addEventListener('resize', update)
    update()

    return () => {
      obs.disconnect()
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <section
      className="relative flex flex-col lg:flex-row"
      style={{ marginTop: 'var(--header-height)' }}
    >
      {/* LEFT — scrollable image stack */}
      <div
        className="flex-1 bg-[#E8E8E8]"
        style={{ paddingBottom: bottomPad > 0 ? bottomPad : undefined }}
      >
        <ProductGallery images={product.images.nodes} title={product.title} />
      </div>

      {/* RIGHT — sticky on desktop, fixed bottom sheet on mobile */}
      <div
        ref={infoRef}
        className="
          fixed inset-x-0 bottom-0 z-30 border-t border-[#E5E5E5] bg-white
          lg:static lg:w-100 lg:shrink-0 lg:border-t-0 lg:border-l lg:border-[#E5E5E5] lg:z-auto
        "
      >
        <div
          className="
            overflow-y-auto scrollbar-hide
            max-h-[62vh]
            lg:max-h-none lg:overflow-y-auto lg:sticky
            lg:[height:calc(100vh-var(--header-height))]
            lg:[top:var(--header-height)]
          "
        >
          <ProductInfo product={product} />
        </div>
      </div>
    </section>
  )
}
