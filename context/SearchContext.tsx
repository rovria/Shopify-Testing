'use client'

import { createContext, useContext, useState } from 'react'

interface SearchContextType {
  isOpen:      boolean
  openSearch:  () => void
  closeSearch: () => void
}

const SearchContext = createContext<SearchContextType | null>(null)

export function SearchProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <SearchContext.Provider
      value={{
        isOpen,
        openSearch:  () => setIsOpen(true),
        closeSearch: () => setIsOpen(false),
      }}
    >
      {children}
    </SearchContext.Provider>
  )
}

export function useSearch() {
  const ctx = useContext(SearchContext)
  if (!ctx) throw new Error('useSearch must be used inside SearchProvider')
  return ctx
}
