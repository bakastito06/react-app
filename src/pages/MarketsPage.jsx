import { useMemo, useState } from 'react'
import MarketTable from '../components/MarketTable'
import { useMarket } from '../hooks/useMarket'

const FILTERS = [
  { id: 'all', label: 'Tous les actifs', predicate: () => true },
  { id: 'gainers', label: 'En hausse', predicate: (coin) => coin.price_change_percentage_24h >= 0 },
  { id: 'losers', label: 'En baisse', predicate: (coin) => coin.price_change_percentage_24h < 0 },
]

function MarketsPage() {
  const { markets } = useMarket()
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState(FILTERS[0])

  const predicate = useMemo(() => {
    return (coin) => {
      const name = String(coin?.name ?? '').toLowerCase()
      const matchesSearch = name.includes(search.toLowerCase())
      return matchesSearch && filter.predicate(coin)
    }
  }, [search, filter])

  return (
    <div className="page-flow">
      <section className="panel">
        <div className="panel-header">
          <div>
            <p className="panel-kicker">Explorateur du marche</p>
            <h2>Filtrer le tableau en direct</h2>
          </div>
        </div>

        <div className="market-filters">
          <input
            type="text"
            placeholder="Rechercher par nom"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <div className="chip-row">
            {FILTERS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={item.id === filter.id ? 'chip active' : 'chip'}
                onClick={() => setFilter(item)}
              >
                {item.label}
              </button>
            ))}
          </div>
          <span className="mini-muted">Suivi de {markets.length} actifs via CoinGecko.</span>
        </div>

        <MarketTable filterPredicate={predicate} />
      </section>

      <section className="panel services">
        <div className="panel-header">
          <div>
            <p className="panel-kicker">Services de recherche</p>
            <h3>Idees a presenter en classe</h3>
          </div>
        </div>
        <div className="service-grid">
          {['Radar de rotation du capital', 'Liste macro', 'Bureau stablecoin'].map((item) => (
            <article key={item} className="service-card">
              <h4>{item}</h4>
              <p>
                Syntheses et tableaux que vous pouvez imprimer pour montrer aux camarades pourquoi
                cette idee compte ce trimestre.
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}

export default MarketsPage
