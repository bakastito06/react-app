import { useMemo } from 'react'
import { useAuth } from '../hooks/useAuth'
import { useMarket } from '../hooks/useMarket'

function AccountPage() {
  const { user, benefits, regenerateBenefits } = useAuth()
  const { formatCurrency, formatPercent } = useMarket()

  const stats = useMemo(() => {
    if (!benefits) {
      return { positiveMonths: 0, avgMonthlyNet: 0 }
    }
    const positiveMonths = benefits.months.filter((item) => item.net >= 0).length
    const avgMonthlyNet =
      benefits.months.length > 0 ? benefits.totalNet / benefits.months.length : 0
    return { positiveMonths, avgMonthlyNet }
  }, [benefits])

  if (!user || !benefits) {
    return null
  }

  return (
    <div className="page-flow">
      <section className="panel">
        <div className="panel-header">
          <div>
            <p className="panel-kicker">Profil utilisateur</p>
            <h2>{user.name}</h2>
          </div>
          <span className="pill pill-success">{user.role}</span>
        </div>
        <p className="mini-muted">{user.email}</p>

        <div className="stats user-stats">
          <article className="stat-card">
            <p className="panel-kicker">Capital investi</p>
            <h3>{formatCurrency(benefits.investedCapital)}</h3>
          </article>
          <article className="stat-card">
            <p className="panel-kicker">Benefices cumules</p>
            <h3>{formatCurrency(benefits.totalNet)}</h3>
          </article>
          <article className="stat-card">
            <p className="panel-kicker">Valeur estimee</p>
            <h3>{formatCurrency(benefits.totalValue)}</h3>
          </article>
          <article className="stat-card">
            <p className="panel-kicker">Mois positifs</p>
            <h3>
              {stats.positiveMonths}/{benefits.months.length}
            </h3>
          </article>
        </div>

        <div className="hero-actions">
          <button type="button" className="primary" onClick={regenerateBenefits}>
            Simuler de nouveaux benefices
          </button>
          <span className="mini-muted">Net moyen mensuel {formatCurrency(stats.avgMonthlyNet)}</span>
        </div>
      </section>

      <section className="panel">
        <div className="panel-header">
          <div>
            <p className="panel-kicker">Historique des benefices</p>
            <h3>Performance mensuelle realistic demo</h3>
          </div>
        </div>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Mois</th>
                <th>Profit brut</th>
                <th>Frais</th>
                <th>Net</th>
                <th>ROI</th>
              </tr>
            </thead>
            <tbody>
              {benefits.months.map((row) => (
                <tr key={row.month}>
                  <td>{row.month}</td>
                  <td>{formatCurrency(row.profit)}</td>
                  <td>{formatCurrency(row.fees)}</td>
                  <td>{formatCurrency(row.net)}</td>
                  <td>
                    <span className={`trend ${row.roi >= 0 ? 'trend-up' : 'trend-down'}`}>
                      {formatPercent(row.roi)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}

export default AccountPage