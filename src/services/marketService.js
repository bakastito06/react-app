const BASE_URL = 'https://api.coingecko.com/api/v3'
const MARKET_ENDPOINT = `${BASE_URL}/coins/markets`
const GLOBAL_ENDPOINT = `${BASE_URL}/global`

const defaultOptions = {
  vs_currency: 'usd',
  order: 'market_cap_desc',
  per_page: 50,
  page: 1,
  sparkline: false,
  price_change_percentage: '1h,24h,7d',
}

const buildQueryString = (params = {}) => {
  const query = new URLSearchParams({ ...defaultOptions, ...params })
  return query.toString()
}

export async function fetchMarketSnapshot(params) {
  const response = await fetch(`${MARKET_ENDPOINT}?${buildQueryString(params)}`)
  if (!response.ok) {
    throw new Error('Impossible de charger les donnees marche pour le moment.')
  }
  return response.json()
}

export async function fetchGlobalStats() {
  const response = await fetch(GLOBAL_ENDPOINT)
  if (!response.ok) {
    throw new Error('Impossible de charger les statistiques globales pour le moment.')
  }
  const payload = await response.json()
  return payload.data
}
