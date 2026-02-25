import { useState } from 'react'
import PortfolioGrid from '../components/PortfolioGrid'
import { useMarket } from '../hooks/useMarket'

function PortfolioPage() {
  const { markets, addHolding, formatCurrency, portfolioRows, totals } = useMarket()
  const [selectedId, setSelectedId] = useState('bitcoin')
  const [amount, setAmount] = useState('')
  const [message, setMessage] = useState('')

  const handleAdd = (event) => {
    event.preventDefault()
    const parsed = Number(amount)
    if (!Number.isFinite(parsed) || parsed <= 0) {
      setMessage('Entrez une quantite positive pour ajouter une position.')
      return
    }
    const market = markets.find((coin) => coin.id === selectedId)
      if (!market) {
        setMessage("Choisissez d'abord un actif.")
      return
    }
    addHolding({
      id: market.id,
      label: market.name,
      symbol: market.symbol.toUpperCase(),
      amount: parsed,
    })
    setAmount('')
    setMessage(`${market.name} mis a jour !`)
  }

  return (
    <div className="page-flow">
      <PortfolioGrid />

      <section className="panel">
        <div className="panel-header">
          <div>
            <p className="panel-kicker">Ajouter des positions</p>
            <h3>Tester de nouvelles allocations</h3>
          </div>
        </div>
        <form className="add-form" onSubmit={handleAdd}>
          <label>
            Actif
            <select value={selectedId} onChange={(event) => setSelectedId(event.target.value)}>
              {markets.slice(0, 25).map((coin) => (
                <option key={coin.id} value={coin.id}>
                  {coin.name ?? coin.id} ({String(coin.symbol ?? 'n/a').toUpperCase()})
                </option>
              ))}
            </select>
          </label>
          <label>
            Quantite
            <input
              type="number"
              min="0"
              step="0.01"
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
            />
          </label>
          <button type="submit" className="primary">
            Ajouter au portefeuille d'exemple
          </button>
          {message && <span className="mini-muted">{message}</span>}
        </form>
      </section>

      <section className="panel">
        <div className="panel-header">
          <div>
            <p className="panel-kicker">Synthese d'exposition</p>
            <h3>Repartition du capital</h3>
          </div>
        </div>
        <div className="exposure-grid">
          {portfolioRows.map((coin) => (
            <article key={coin.id} className="exposure-card">
              <h4>{coin.name}</h4>
              <p>{formatCurrency(coin.value)}</p>
              <span className="mini-muted">Rang {coin.rank}</span>
            </article>
          ))}
        </div>
        <p className="mini-muted">
          Valeur totale {formatCurrency(totals.totalValue)} sur {portfolioRows.length} positions.
        </p>
      </section>
    </div>
  )
}

export default PortfolioPage
