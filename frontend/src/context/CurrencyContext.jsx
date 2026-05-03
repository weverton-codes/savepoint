import { createContext, useContext, useEffect, useState } from 'react'
import { getExchangeRates } from '../services/currency'

const CurrencyContext = createContext()

export function CurrencyProvider({ children }) {
  const [currency, setCurrency] = useState('USD')
  const [rates, setRates] = useState({ USD: 1, BRL: 5.7, EUR: 0.92, GBP: 0.79 })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getExchangeRates()
      .then(setRates)
      .finally(() => setLoading(false))
  }, [])

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency, rates, loading }}>
      {children}
    </CurrencyContext.Provider>
  )
}

export function useCurrency() {
  return useContext(CurrencyContext)
}
