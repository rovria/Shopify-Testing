// lib/shopify/queries/product.ts
//
// FIX: Fragments no longer embed sub-fragments inside themselves.
// Each fragment is a "dumb" string — it uses spread syntax (...FragmentName)
// but never includes the fragment definition of its dependencies.
// The final query is responsible for including ALL fragments it needs, once.

// ─── BASE FRAGMENTS ───────────────────────────────────────────────
// These are exported so collection.ts can import and use them too
// without redefining them (which caused the duplicate error).

export const IMAGE_FRAGMENT = `
  fragment ImageFields on Image {
    url
    altText
    width
    height
  }
`

export const MONEY_FRAGMENT = `
  fragment MoneyFields on MoneyV2 {
    amount
    currencyCode
  }
`

// Depends on MoneyFields and ImageFields — but does NOT include them.
// The query that uses this fragment is responsible for including those.
export const PRODUCT_VARIANT_FRAGMENT = `
  fragment ProductVariantFields on ProductVariant {
    id
    title
    availableForSale
    selectedOptions {
      name
      value
    }
    price {
      ...MoneyFields
    }
    compareAtPrice {
      ...MoneyFields
    }
    image {
      ...ImageFields
    }
  }
`

// Same rule — uses MoneyFields and ImageFields spreads, doesn't define them.
export const PRODUCT_CARD_FRAGMENT = `
  fragment ProductCardFields on Product {
    id
    handle
    title
    availableForSale
    featuredImage {
      ...ImageFields
    }
    priceRange {
      minVariantPrice {
        ...MoneyFields
      }
    }
    variants(first: 1) {
      nodes {
        id
        availableForSale
        selectedOptions {
          name
          value
        }
        price {
          ...MoneyFields
        }
      }
    }
  }
`

// ─── QUERIES ──────────────────────────────────────────────────────
// Each query includes ALL fragments it depends on — exactly once.

export const GET_PRODUCT_QUERY = `
  query GetProduct($handle: String!) {
    product(handle: $handle) {
      id
      handle
      title
      description
      descriptionHtml
      availableForSale
      productType
      tags
      updatedAt
      seo {
        title
        description
      }
      featuredImage {
        ...ImageFields
      }
      priceRange {
        minVariantPrice { ...MoneyFields }
        maxVariantPrice { ...MoneyFields }
      }
      options {
        id
        name
        values
      }
      variants(first: 100) {
        nodes {
          ...ProductVariantFields
        }
      }
      images(first: 20) {
        nodes {
          ...ImageFields
        }
      }
    }
  }
  ${IMAGE_FRAGMENT}
  ${MONEY_FRAGMENT}
  ${PRODUCT_VARIANT_FRAGMENT}
`

export const GET_PRODUCTS_QUERY = `
  query GetProducts($first: Int!, $sortKey: ProductSortKeys, $reverse: Boolean) {
    products(first: $first, sortKey: $sortKey, reverse: $reverse) {
      nodes {
        ...ProductCardFields
      }
    }
  }
  ${IMAGE_FRAGMENT}
  ${MONEY_FRAGMENT}
  ${PRODUCT_CARD_FRAGMENT}
`

export const GET_PRODUCTS_BY_TAG_QUERY = `
  query GetProductsByTag($tag: String!, $first: Int!) {
    products(first: $first, query: $tag) {
      nodes {
        ...ProductCardFields
      }
    }
  }
  ${IMAGE_FRAGMENT}
  ${MONEY_FRAGMENT}
  ${PRODUCT_CARD_FRAGMENT}
`