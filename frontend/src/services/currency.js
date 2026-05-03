const BASE_URL = 'https://api.exchangerate-api.com/v4/latest/USD'

export async function getExchangeRates() {
  try {
    const res = await fetch(BASE_URL)
    if (!res.ok) throw new Error('Erro ao buscar taxas')
    const data = await res.json()
    return {
      USD: 1,
      BRL: data.rates.BRL,
      EUR: data.rates.EUR,
      GBP: data.rates.GBP,
    }
  } catch (error) {
    console.error('Erro ao buscar taxas de câmbio:', error)
    // Fallback com taxas aproximadas caso a API falhe
    return { USD: 1, BRL: 5.7, EUR: 0.92, GBP: 0.79 }
  }
}

export function formatPrice(amountUSD, currency, rates) {
  if (!rates) return `$${parseFloat(amountUSD).toFixed(2)}`

  const converted = parseFloat(amountUSD) * rates[currency]

  const symbols = { USD: '$', BRL: 'R$', EUR: '€', GBP: '£' }
  const symbol = symbols[currency]

  return `${symbol}${converted.toFixed(2)}`
}
