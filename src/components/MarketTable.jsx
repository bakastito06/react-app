import { useMemo } from 'react'
import { useMarket } from '../hooks/useMarket'

const columns = ['#', 'Actif', 'Prix', '24h', 'Capitalisation']

function MarketTable({ limit = null, onSelect, selectedId, filterPredicate }) {
  const { markets, formatCurrency, formatPercent } = useMarket()

  const filtered = useMemo(() => {
    const rows = typeof filterPredicate === 'function' ? markets.filter(filterPredicate) : markets
    return limit ? rows.slice(0, limit) : rows
  }, [markets, limit, filterPredicate])

  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col}>{col}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {filtered.length === 0 && (
            <tr>
              <td colSpan={columns.length} className="empty-row">
                Aucune ligne ne correspond au filtre actuel.
              </td>
            </tr>
          )}
          {filtered.map((asset, index) => (
            <tr
              key={asset.id}
              className={selectedId === asset.id ? 'active-row' : ''}
              onClick={() => onSelect?.(asset)}
            >
              <td>{index + 1}</td>
              <td>
                <div className="asset-meta">
                  <img src={asset.image || ''} alt="" className="asset-icon" aria-hidden />
                  <div>
                    <span className="asset-label">{asset.name || asset.id}</span>
                    <span className="asset-symbol">{String(asset.symbol ?? 'n/a').toUpperCase()}</span>
                  </div>
                </div>
              </td>
              <td>{formatCurrency(asset.current_price)}</td>
              <td>
                <span className={`trend ${asset.price_change_percentage_24h >= 0 ? 'trend-up' : 'trend-down'}`}>
                  {formatPercent(asset.price_change_percentage_24h)}
                </span>
              </td>
              <td>{formatCurrency(asset.market_cap)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default MarketTable
