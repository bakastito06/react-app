import { useCallback, useEffect, useMemo, useState } from 'react'
import { fetchGlobalStats, fetchMarketSnapshot } from '../services/marketService'
import { mockGlobalStats, mockMarkets } from '../data/mockMarket'

const DEFAULT_REFRESH_MS = 120_000
const STORAGE_KEYS = {
  markets: 'market-cache',
  global: 'market-global-cache',
}
const DEMO_MESSAGE = 'Donnees live temporairement indisponibles. Jeu demo affiche.'

const ensureArray = (value, fallback) => (Array.isArray(value) && value.length ? value : fallback)
const ensureObject = (value, fallback) =>
  value && typeof value === 'object' && !Array.isArray(value) ? value : fallback

const normalizeText = (value, fallback = '') => (typeof value === 'string' ? value : fallback)
const normalizeNumber = (value, fallback = 0) =>
  Number.isFinite(Number(value)) ? Number(value) : fallback

const normalizeMarket = (coin, index) => {
  const symbol = normalizeText(coin?.symbol, 'n/a')
  return {
    id: normalizeText(coin?.id, `asset-${index}`),
    symbol,
    name: normalizeText(coin?.name, symbol.toUpperCase()),
    image: normalizeText(coin?.image),
    current_price: normalizeNumber(coin?.current_price),
    price_change_percentage_24h: normalizeNumber(coin?.price_change_percentage_24h),
    market_cap: normalizeNumber(coin?.market_cap),
    total_volume: normalizeNumber(coin?.total_volume),
    market_cap_rank: normalizeNumber(coin?.market_cap_rank, 0),
  }
}

const normalizeGlobalStats = (stats) => {
  const safeStats = ensureObject(stats, mockGlobalStats)
  return {
    active_cryptocurrencies: normalizeNumber(safeStats.active_cryptocurrencies),
    markets: normalizeNumber(safeStats.markets),
    total_market_cap: {
      usd: normalizeNumber(safeStats?.total_market_cap?.usd),
    },
    total_volume: {
      usd: normalizeNumber(safeStats?.total_volume?.usd),
    },
    market_cap_percentage: {
      btc: normalizeNumber(safeStats?.market_cap_percentage?.btc),
    },
  }
}

const readCache = (key, fallback) => {
  if (typeof window === 'undefined') return fallback
  try {
    const raw = window.localStorage.getItem(key)
    if (!raw) return fallback
    const parsed = JSON.parse(raw)
    if (Array.isArray(fallback)) {
      return ensureArray(parsed, fallback)
    }
    if (fallback && typeof fallback === 'object') {
      return ensureObject(parsed, fallback)
    }
    return parsed ?? fallback
  } catch (error) {
    console.warn('Unable to read cache', error)
    return fallback
  }
}

const writeCache = (key, value) => {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch (error) {
    console.warn('Unable to persist cache', error)
  }
}

export function useMarketData(refreshInterval = DEFAULT_REFRESH_MS) {
  const initialMarkets = readCache(STORAGE_KEYS.markets, mockMarkets)
  const initialGlobal = readCache(STORAGE_KEYS.global, mockGlobalStats)
  const hasPrefill = initialMarkets.length && initialGlobal
  const [markets, setMarkets] = useState(initialMarkets)
  const [globalStats, setGlobalStats] = useState(initialGlobal)
  const [status, setStatus] = useState({
    isLoading: !hasPrefill,
    error: '',
  })

  const fetchSnapshot = useCallback(
    async (options = {}) => {
      const { showSpinner = false } = options
      if (showSpinner) {
        setStatus((prev) => ({ ...prev, isLoading: true, error: '' }))
      }

      try {
        const [marketPayload, globalPayload] = await Promise.all([
          fetchMarketSnapshot(),
          fetchGlobalStats(),
        ])

        const marketSource = ensureArray(marketPayload, mockMarkets)
        const globalSource = ensureObject(globalPayload, mockGlobalStats)
        const nextMarkets = marketSource.map(normalizeMarket)
        const nextGlobal = normalizeGlobalStats(globalSource)
        const usedDemo = marketSource === mockMarkets || globalSource === mockGlobalStats

        setMarkets(nextMarkets)
        setGlobalStats(nextGlobal)
        writeCache(STORAGE_KEYS.markets, nextMarkets)
        writeCache(STORAGE_KEYS.global, nextGlobal)
        setStatus({ isLoading: false, error: usedDemo ? DEMO_MESSAGE : '' })
      } catch (error) {
        const fallbackMessage = (error.message || 'Probleme inattendu lors du chargement des marches.')
        setStatus({ isLoading: false, error: `${fallbackMessage} Jeu demo affiche.` })
        setMarkets((current) => ensureArray(current, mockMarkets).map(normalizeMarket))
        setGlobalStats((current) => normalizeGlobalStats(current))
      }
    },
    [],
  )

  const refresh = useCallback(async () => {
    await fetchSnapshot({ showSpinner: true })
  }, [fetchSnapshot])

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      fetchSnapshot({ showSpinner: true })
    }, 0)
    const intervalId = setInterval(fetchSnapshot, refreshInterval)
    return () => {
      clearTimeout(timeoutId)
      clearInterval(intervalId)
    }
  }, [fetchSnapshot, refreshInterval])

  useEffect(() => {
    if (markets.length) {
      writeCache(STORAGE_KEYS.markets, markets)
    }
  }, [markets])

  useEffect(() => {
    if (globalStats) {
      writeCache(STORAGE_KEYS.global, globalStats)
    }
  }, [globalStats])

  const memoizedState = useMemo(
    () => ({ markets, globalStats, ...status, refresh }),
    [markets, globalStats, status, refresh],
  )

  return memoizedState
}
