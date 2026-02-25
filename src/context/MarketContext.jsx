import { useMemo, useState } from 'react'
import { useMarketData } from '../hooks/useMarketData'
import { MarketContext } from './MarketContext'

const DEFAULT_HOLDINGS = [
  { id: 'bitcoin', symbol: 'BTC', label: 'Bitcoin', amount: 0.45 },
  { id: 'ethereum', symbol: 'ETH', label: 'Ethereum', amount: 2.8 },
  { id: 'solana', symbol: 'SOL', label: 'Solana', amount: 20 },
  { id: 'chainlink', symbol: 'LINK', label: 'Chainlink', amount: 75 },
  { id: 'usd-coin', symbol: 'USDC', label: 'USD Coin', amount: 900 },
]

const formatCurrency = (value) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: value < 1 ? 4 : 2,
  }).format(value ?? 0)

const formatPercent = (value = 0) => `${value >= 0 ? '+' : ''}${value.toFixed(2)}%`

export function MarketProvider({ children }) {
  const marketState = useMarketData()
  const [holdings, setHoldings] = useState(DEFAULT_HOLDINGS)

  const marketMap = useMemo(
    () => new Map(marketState.markets.map((coin) => [coin.id, coin])),
    [marketState.markets],
  )

  const portfolioRows = useMemo(() => {
    return holdings.map((holding) => {
      const market = marketMap.get(holding.id)
      const price = market?.current_price ?? 0
      const changePct = market?.price_change_percentage_24h ?? 0
      const value = price * holding.amount

      return {
        ...holding,
        name: market?.name ?? holding.label,
        price,
        changePct,
        value,
        icon: market?.image,
        rank: market?.market_cap_rank ?? '--',
      }
    })
  }, [holdings, marketMap])

  const totals = useMemo(() => {
    const totalValue = portfolioRows.reduce((sum, coin) => sum + coin.value, 0)
    const dayMove = portfolioRows.reduce(
      (sum, coin) => sum + coin.value * (coin.changePct / 100),
      0,
    )
    const weightedChange = totalValue ? (dayMove / totalValue) * 100 : 0
    const allocation = portfolioRows.map((coin) => ({
      id: coin.id,
      symbol: coin.symbol,
      value: coin.value,
      contribution: totalValue ? (coin.value / totalValue) * 100 : 0,
    }))

    return { totalValue, weightedChange, allocation }
  }, [portfolioRows])

  const updateHoldingAmount = (id, amount) => {
    const parsed = Number(amount)
    const safeValue = Number.isFinite(parsed) && parsed >= 0 ? parsed : 0
    setHoldings((current) =>
      current.map((coin) => (coin.id === id ? { ...coin, amount: safeValue } : coin)),
    )
  }

  const addHolding = ({ id, label, symbol, amount }) => {
    setHoldings((current) => {
      if (current.some((coin) => coin.id === id)) {
        return current.map((coin) =>
          coin.id === id ? { ...coin, amount: coin.amount + amount } : coin,
        )
      }
      return [...current, { id, label, symbol, amount }]
    })
  }

  const derivedHelpers = useMemo(
    () => ({
      formatCurrency,
      formatPercent,
    }),
    [],
  )

  const value = useMemo(
    () => ({
      ...marketState,
      holdings,
      portfolioRows,
      totals,
      updateHoldingAmount,
      addHolding,
      ...derivedHelpers,
    }),
    [marketState, holdings, portfolioRows, totals, derivedHelpers],
  )

  return <MarketContext.Provider value={value}>{children}</MarketContext.Provider>
}
