// lib/shopify/queries/collection.ts
//
// Imports base fragments from product.ts rather than redefining them.
// This is the single source of truth for ImageFields and MoneyFields.

import {
  PRODUCT_CARD_FRAGMENT,
  IMAGE_FRAGMENT,
  MONEY_FRAGMENT,
} from './product'

export const GET_COLLECTION_QUERY = `
  query GetCollection($handle: String!) {
    collection(handle: $handle) {
      id
      handle
      title
      description
      updatedAt
      image {
        ...ImageFields
      }
      seo {
        title
        description
      }
    }
  }
  ${IMAGE_FRAGMENT}
`

export const GET_COLLECTION_WITH_PRODUCTS_QUERY = `
  query GetCollectionWithProducts(
    $handle: String!
    $first: Int!
    $after: String
    $sortKey: ProductCollectionSortKeys
    $reverse: Boolean
  ) {
    collection(handle: $handle) {
      id
      handle
      title
      description
      image {
        ...ImageFields
      }
      seo {
        title
        description
      }
      products(
        first: $first
        after: $after
        sortKey: $sortKey
        reverse: $reverse
      ) {
        nodes {
          ...ProductCardFields
        }
        pageInfo {
          hasNextPage
          endCursor
        }
      }
    }
  }
  ${IMAGE_FRAGMENT}
  ${MONEY_FRAGMENT}
  ${PRODUCT_CARD_FRAGMENT}
`

export const GET_COLLECTIONS_QUERY = `
  query GetCollections($first: Int!) {
    collections(first: $first) {
      nodes {
        id
        handle
        title
        image {
          ...ImageFields
        }
      }
    }
  }
  ${IMAGE_FRAGMENT}
`