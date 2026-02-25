import { useMarket } from '../hooks/useMarket'

function PortfolioGrid({ editable = true }) {
  const { portfolioRows, totals, updateHoldingAmount, formatCurrency, formatPercent } = useMarket()

  return (
    <section className="panel portfolio">
      <div className="panel-header">
        <div>
          <p className="panel-kicker">Vue du portefeuille</p>
          <h2>{formatCurrency(totals.totalValue)}</h2>
        </div>
        <div className={`badge ${totals.weightedChange >= 0 ? 'trend-up' : 'trend-down'}`}>
          {formatPercent(totals.weightedChange)} 24h
        </div>
      </div>

      <div className="allocation-bars" aria-hidden>
        {totals.allocation.map((holding) => (
          <span
            key={holding.id}
            style={{ flexGrow: holding.value > 0 ? holding.value : 0.3 }}
            className="allocation-bar"
            title={`${holding.symbol} - ${holding.contribution.toFixed(1)}%`}
          />
        ))}
      </div>

      <div className="portfolio-grid">
        {portfolioRows.map((holding) => (
          <article key={holding.id} className="portfolio-card">
            <header>
              <div className="asset-meta">
                {holding.icon ? (
                  <img src={holding.icon} alt="" aria-hidden className="asset-icon" />
                ) : (
                  <div className="asset-icon placeholder">{holding.symbol}</div>
                )}
                <div>
                  <p className="asset-label">{holding.name}</p>
                  <span className="asset-symbol">{holding.symbol}</span>
                </div>
              </div>
              <span className={`trend ${holding.changePct >= 0 ? 'trend-up' : 'trend-down'}`}>
                {formatPercent(holding.changePct)}
              </span>
            </header>
            <dl>
              <div>
                <dt>Quantite</dt>
                <dd>
                  {editable ? (
                    <>
                      <input
                        type="number"
                        min="0"
                        step="0.01"
                        value={holding.amount}
                        onChange={(event) =>
                          updateHoldingAmount(holding.id, event.target.value)
                        }
                      />
                      <span className="unit">{holding.symbol}</span>
                    </>
                  ) : (
                    `${holding.amount} ${holding.symbol}`
                  )}
                </dd>
              </div>
              <div>
                <dt>Valeur</dt>
                <dd>{formatCurrency(holding.value)}</dd>
              </div>
              <div>
                <dt>Prix</dt>
                <dd>{formatCurrency(holding.price)}</dd>
              </div>
            </dl>
          </article>
        ))}
      </div>
    </section>
  )
}

export default PortfolioGrid
