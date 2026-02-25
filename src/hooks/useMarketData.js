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

        const nextMarkets = ensureArray(marketPayload, mockMarkets)
        const nextGlobal = ensureObject(globalPayload, mockGlobalStats)
        const usedDemo = nextMarkets === mockMarkets || nextGlobal === mockGlobalStats

        setMarkets(nextMarkets)
        setGlobalStats(nextGlobal)
        writeCache(STORAGE_KEYS.markets, nextMarkets)
        writeCache(STORAGE_KEYS.global, nextGlobal)
        setStatus({ isLoading: false, error: usedDemo ? DEMO_MESSAGE : '' })
      } catch (error) {
        const fallbackMessage = (error.message || 'Probleme inattendu lors du chargement des marches.')
        setStatus({ isLoading: false, error: `${fallbackMessage} Jeu demo affiche.` })
        setMarkets((current) => ensureArray(current, mockMarkets))
        setGlobalStats((current) => ensureObject(current, mockGlobalStats))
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
