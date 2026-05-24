'use client'

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from 'react'
import { Customer } from '@/lib/shopify/types'
import { getCustomerAction } from '@/app/actions/customer'

interface CustomerContextType {
  customer: Customer | null
  isLoading: boolean
  refresh: () => void
}

const CustomerContext = createContext<CustomerContextType | null>(null)

export function CustomerProvider({ children }: { children: React.ReactNode }) {
  const [customer,  setCustomer]  = useState<Customer | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  const refresh = useCallback(() => {
    setIsLoading(true)
    getCustomerAction()
      .then((c) => setCustomer(c))
      .catch(() => setCustomer(null))
      .finally(() => setIsLoading(false))
  }, [])

  useEffect(() => { refresh() }, [refresh])

  return (
    <CustomerContext.Provider value={{ customer, isLoading, refresh }}>
      {children}
    </CustomerContext.Provider>
  )
}

export function useCustomer(): CustomerContextType {
  const ctx = useContext(CustomerContext)
  if (!ctx) throw new Error('useCustomer() must be inside <CustomerProvider>')
  return ctx
}
