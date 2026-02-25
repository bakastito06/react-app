import ServiceStack from '../components/ServiceStack'
import { useMarket } from '../hooks/useMarket'

const LEARNING_TRACKS = [
  {
    title: 'Repetition du risque',
    bullets: ['Parcourir 3 scenarios de chute', 'Attribuer des probabilites', 'Definir des checklists de sortie'],
  },
  {
    title: 'Analyse tokenomics',
    bullets: ['Calendrier des unlocks', "Cartographie d'utilite", 'Arguments de gouvernance'],
  },
  {
    title: 'Pitch automatisation',
    bullets: ['Script de journalisation tableur', "Plan des webhooks d'alerte", 'Storyboard de backtest'],
  },
]

function InsightsPage() {
  const { globalStats, formatCurrency } = useMarket()
  const totalMarketCap = globalStats?.total_market_cap?.usd ?? 0
  const activeMarkets = globalStats?.active_cryptocurrencies ?? 0
  const markets24h = globalStats?.markets ?? 0

  return (
    <div className="page-flow">
      <section className="panel">
        <div className="panel-header">
          <div>
            <p className="panel-kicker">Fiches decouverte</p>
            <h2>Analyses et services pour le diaporama</h2>
          </div>
        </div>
        <div className="insight-grid">
          <article className="insight-card">
            <h4>Capitalisation totale</h4>
            <p>{formatCurrency(totalMarketCap)}</p>
            <span className="mini-muted">Utilisez cette stat sur la diapo titre.</span>
          </article>
          <article className="insight-card">
            <h4>Actifs disponibles</h4>
            <p>{activeMarkets.toLocaleString()}</p>
            <span className="mini-muted">Nombre de cryptomonnaies negociables.</span>
          </article>
          <article className="insight-card">
            <h4>Marches suivis</h4>
            <p>{markets24h}</p>
            <span className="mini-muted">Plateformes alimentant CoinGecko.</span>
          </article>
        </div>
      </section>

      <section className="panel">
        <div className="panel-header">
          <div>
            <p className="panel-kicker">Menu atelier</p>
            <h3>Choisir une piste de service</h3>
          </div>
        </div>
        <div className="track-grid">
          {LEARNING_TRACKS.map((track) => (
            <article key={track.title} className="track-card">
              <h4>{track.title}</h4>
              <ul>
                {track.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <ServiceStack
        services={[
          {
            title: 'Permanence',
            description: 'Plages de 30 minutes pour repeter la presentation ou deboguer les automatismes tableur.',
            action: 'Reserver un creneau',
          },
          {
            title: 'Conciergerie de recherche',
            description: 'Envoyez un jeton a analyser et recevez une page avec catalyseurs et stats on-chain.',
            action: 'Nouvelle demande',
          },
          {
            title: 'Espace communaute',
            description: 'Partager les apprentissages, collecter des sondages et recenser les questions des pairs.',
            action: 'Bientot',
          },
        ]}
      />
    </div>
  )
}

export default InsightsPage
