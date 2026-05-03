import { useCurrency } from '../context/CurrencyContext'
import { formatPrice } from '../services/currency'

export default function DealCard({ deal, stores = [] }) {
  const store = stores.find((s) => s.storeID === deal.storeID)
  const { currency, rates } = useCurrency()

  const discount = Math.round(
    ((parseFloat(deal.normalPrice) - parseFloat(deal.salePrice)) /
      parseFloat(deal.normalPrice)) *
      100
  )

  const handleClick = () => {
    window.open(
      `https://www.cheapshark.com/redirect?dealID=${deal.dealID}`,
      '_blank'
    )
  }

  const isFree = parseFloat(deal.salePrice) === 0

  return (
    <div
      onClick={handleClick}
      className="group bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden cursor-pointer hover:border-zinc-600 hover:scale-[1.02] transition-all duration-200"
    >
      {/* Thumbnail */}
      <div className="relative bg-zinc-800 h-36 flex items-center justify-center overflow-hidden">
        {deal.thumb ? (
          <img
            src={deal.thumb}
            alt={deal.title}
            className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
          />
        ) : (
          <span className="text-zinc-600 text-sm">Sem imagem</span>
        )}
        <span className="absolute top-2 right-2 bg-green-500 text-black text-xs font-bold px-2 py-1 rounded-md">
          -{discount}%
        </span>
      </div>

      {/* Info */}
      <div className="p-3">
        <h3 className="text-white text-sm font-medium leading-snug line-clamp-2 mb-2">
          {deal.title}
        </h3>

        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-green-400 font-bold text-base">
              {isFree
                ? 'Grátis'
                : formatPrice(deal.salePrice, currency, rates)}
            </span>
            {!isFree && (
              <span className="text-zinc-500 text-xs line-through">
                {formatPrice(deal.normalPrice, currency, rates)}
              </span>
            )}
          </div>

          {deal.steamRatingPercent && parseFloat(deal.steamRatingPercent) > 0 && (
            <span className="text-zinc-400 text-xs">
              ⭐ {deal.steamRatingPercent}%
            </span>
          )}
        </div>
      </div>{/* Loja */}
        {store && (
          <div className="flex items-center gap-2 px-3 pb-3 border-t border-zinc-800 pt-2">
            <img
              src={`https://www.cheapshark.com/img/stores/icons/${deal.storeID}.png`}
              alt={store.storeName}
              className="w-4 h-4 object-contain"
            />
            <span className="text-zinc-500 text-xs">{store.storeName}</span>
          </div>
        )}
    </div>
  )
}
