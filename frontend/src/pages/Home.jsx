import { useEffect, useState } from 'react'
import { getDeals, getStores } from '../services/api'
import DealCard from '../components/DealCard'
import CurrencySelector from '../components/CurrencySelector'

export default function Home() {
  const [deals, setDeals] = useState([])
  const [stores, setStores] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const [filters, setFilters] = useState({
  storeID: '',
  upperPrice: '',
  sortBy: 'DealRating',
  title: '',
})

  async function fetchDeals() {
    setLoading(true)
    setError(null)
    try {
      const activeFilters = Object.fromEntries(
        Object.entries(filters).filter(([, v]) => v !== '')
      )
      const data = await getDeals(activeFilters)
      setDeals(data)
    } catch (err) {
      setError('Não foi possível carregar as promoções.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getStores().then(setStores).catch(() => {})
    fetchDeals()
  }, [])

  function handleFilterChange(e) {
    setFilters((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    fetchDeals()
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      {/* Header */}
      <header className="border-b border-zinc-800 px-6 py-4 flex items-center justify-between">
        <h1 className="text-xl font-bold tracking-tight">
          🎮 <span className="text-green-400">Save</span>Point
        </h1>
        <div className="flex items-center gap-4">
          <CurrencySelector />
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8">
        {/* Filtros */}
        <form onSubmit={handleSubmit} className="flex flex-wrap gap-3 mb-8 items-end">
          <div className="flex flex-col gap-1">
            <label className="text-xs text-zinc-400">Loja</label>
            <select
              name="storeID"
              value={filters.storeID}
              onChange={handleFilterChange}
              className="bg-zinc-900 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-zinc-500"
            >
              <option value="">Todas as lojas</option>
              {stores.map((s) => (
                <option key={s.storeID} value={s.storeID}>
                  {s.storeName}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs text-zinc-400">Preço máximo ($)</label>
            <input
              type="number"
              name="upperPrice"
              value={filters.upperPrice}
              onChange={handleFilterChange}
              placeholder="Ex: 10"
              min="0"
              className="bg-zinc-900 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-white w-32 focus:outline-none focus:border-zinc-500"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs text-zinc-400">Ordenar por</label>
            <select
              name="sortBy"
              value={filters.sortBy}
              onChange={handleFilterChange}
              className="bg-zinc-900 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-zinc-500"
            >
              <option value="DealRating">Melhor oferta</option>
              <option value="Price">Menor preço</option>
              <option value="Savings">Maior desconto</option>
              <option value="Reviews">Avaliação Steam</option>
              <option value="Recent">Mais recente</option>
            </select>
          </div>

          <div className="flex flex-col gap-1">
  <label className="text-xs text-zinc-400">Nome do jogo</label>
  <input
    type="text"
    name="title"
    value={filters.title}
    onChange={handleFilterChange}
    placeholder="Ex: Cyberpunk"
    className="bg-zinc-900 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-white w-44 focus:outline-none focus:border-zinc-500"
  />
</div><button
            type="submit"
            className="bg-green-500 hover:bg-green-400 text-black font-semibold text-sm px-4 py-2 rounded-lg transition-colors"
          >
            Buscar
          </button>
        </form>

        {/* Loading */}
        {loading && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {Array.from({ length: 10 }).map((_, i) => (
              <div key={i} className="bg-zinc-900 border border-zinc-800 rounded-xl h-52 animate-pulse" />
            ))}
          </div>
        )}

        {/* Erro */}
        {error && !loading && (
          <div className="text-center py-20">
            <p className="text-zinc-400">{error}</p>
            <button onClick={fetchDeals} className="mt-4 text-green-400 underline text-sm">
              Tentar novamente
            </button>
          </div>
        )}

        {/* Grid */}
        {!loading && !error && (
          <>
            <p className="text-zinc-500 text-sm mb-4">{deals.length} promoções encontradas</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {deals.map((deal) => (
  <DealCard key={deal.dealID} deal={deal} stores={stores} />
))}
            </div>
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-800 px-6 py-4 flex items-center justify-center gap-4">
  <a
    href="https://github.com/weverton-codes"
    target="_blank"
    rel="noopener noreferrer"
    className="text-zinc-500 text-sm hover:text-green-400 transition-colors"
  >
    github.com/weverton-codes
  </a>
  <span className="text-zinc-700">|</span>
  
    <a
    href="https://www.cheapshark.com"
    target="_blank"
    rel="noopener noreferrer"
    className="text-zinc-500 text-sm hover:text-green-400 transition-colors"
  >
    Powered by CheapShark
  </a>
</footer>
    </div>
  )
}