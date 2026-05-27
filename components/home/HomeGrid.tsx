import { ProductCard as ProductCardType } from '@/lib/shopify/types'
import { Collection } from '@/lib/shopify/types'
import ProductCard from '@/components/product/ProductCard'
import CollectionFeatureCard from './CollectionFeatureCard'

interface HomeGridProps {
  products: ProductCardType[]
  featuredCollection: Collection
}

export default function HomeGrid({ products, featuredCollection }: HomeGridProps) {
  return (
    <div className="grid grid-cols-3 gap-1">

      {/* Row 1 — products[0], [1], [2] */}
      {products.slice(0, 3).map((product, i) => (
        <ProductCard
          key={product.id}
          product={product}
          index={i}
          priority={i < 3}
        />
      ))}

      {/* Row 2 — collection card (col 0), products[3] (col 1), products[4] (col 2) */}
      <CollectionFeatureCard collection={featuredCollection} />

      {products.slice(3, 5).map((product, i) => (
        <ProductCard
          key={product.id}
          product={product}
          index={i + 3}
        />
      ))}

    </div>
  )
}
