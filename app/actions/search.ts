'use server'

import { searchProducts } from '@/lib/shopify'
import { ProductCard } from '@/lib/shopify/types'

export async function searchAction(
  query: string
): Promise<{ results: ProductCard[]; totalCount: number }> {
  return searchProducts(query, 12)
}
