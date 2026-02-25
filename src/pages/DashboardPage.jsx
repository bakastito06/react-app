import PortfolioGrid from '../components/PortfolioGrid'
import MarketTable from '../components/MarketTable'
import ServiceStack from '../components/ServiceStack'
import { useMarket } from '../hooks/useMarket'

function DashboardPage() {
  const { totals, globalStats, refresh, isLoading, error, formatCurrency } = useMarket()

  const dominance = globalStats?.market_cap_percentage?.btc ?? 0
  const totalMarketCap = globalStats?.total_market_cap?.usd ?? 0
  const volume = globalStats?.total_volume?.usd ?? 0

  return (
    <div className="page-flow">
      <header className="hero">
        <div className="eyebrow">Projet scolaire / Donnees ouvertes</div>
        <h1>Portefeuille crypto et suivi du marche</h1>
        <p>
          Flux CoinGecko en direct et portefeuille etudiant selectionne. Utilisez le bouton de
          rafraichissement pendant la presentation pour montrer a la classe la vitesse des
          changements de structure.
        </p>
        <div className="hero-actions">
          <button className="primary" onClick={() => refresh()} disabled={isLoading}>
            {isLoading ? 'Mise a jour des prix...' : 'Actualiser la capture'}
          </button>
          <span className={`pill ${error ? 'pill-error' : 'pill-success'}`}>
            {error || 'Mise a jour automatique toutes les deux minutes'}
          </span>
        </div>
      </header>

      <section className="panel stats">
        <div className="stat-card">
          <p className="panel-kicker">Valeur du portefeuille</p>
          <h3>{formatCurrency(totals.totalValue)}</h3>
        </div>
        <div className="stat-card">
          <p className="panel-kicker">Capitalisation mondiale</p>
          <h3>{formatCurrency(totalMarketCap)}</h3>
        </div>
        <div className="stat-card">
          <p className="panel-kicker">Volume spot 24h</p>
          <h3>{formatCurrency(volume)}</h3>
        </div>
        <div className="stat-card">
          <p className="panel-kicker">Dominance BTC</p>
          <h3>{dominance.toFixed(2)}%</h3>
        </div>
      </section>

      <div className="split-lanes">
        <PortfolioGrid editable={false} />
        <section className="panel market">
          <div className="panel-header">
            <div>
              <p className="panel-kicker">Mouvements du marche</p>
              <h3>Vue des plus grosses capitalisations</h3>
            </div>
          </div>
          <MarketTable limit={8} />
        </section>
      </div>

      <ServiceStack />
    </div>
  )
}

export default DashboardPage
