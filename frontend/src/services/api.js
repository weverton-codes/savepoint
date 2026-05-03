const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001'

export async function getDeals(filters = {}) {
  const params = new URLSearchParams()

  if (filters.storeID) params.append('storeID', filters.storeID)
  if (filters.upperPrice !== undefined) params.append('upperPrice', filters.upperPrice)
  if (filters.title) params.append('title', filters.title)
  if (filters.sortBy) params.append('sortBy', filters.sortBy)
  if (filters.pageNumber !== undefined) params.append('pageNumber', filters.pageNumber)

  const query = params.toString() ? `?${params.toString()}` : ''
  const res = await fetch(`${BASE_URL}/api/deals${query}`)

  if (!res.ok) throw new Error('Erro ao buscar promoções')
  return res.json()
}

export async function getStores() {
  const res = await fetch(`${BASE_URL}/api/stores`)
  if (!res.ok) throw new Error('Erro ao buscar lojas')
  return res.json()
}

export async function getDealById(id) {
  const res = await fetch(`${BASE_URL}/api/deals/${id}`)
  if (!res.ok) throw new Error('Erro ao buscar promoção')
  return res.json()
}
