import { createContext, useCallback, useMemo, useState } from 'react'

const AUTH_STORAGE_KEY = 'novacrypto-auth-user'
const BENEFITS_STORAGE_KEY = 'novacrypto-benefits-cache'

const DEMO_USERS = [
  {
    id: 'user-maya',
    name: 'Maya Laurent',
    role: 'Analyste junior',
    email: 'maya@novacrypto.app',
    password: 'demo123',
  },
  {
    id: 'user-lucas',
    name: 'Lucas Benali',
    role: 'Gestion portefeuille',
    email: 'lucas@novacrypto.app',
    password: 'demo123',
  },
]

const safeRead = (key, fallback) => {
  if (typeof window === 'undefined') return fallback
  try {
    const raw = window.localStorage.getItem(key)
    if (!raw) return fallback
    const parsed = JSON.parse(raw)
    return parsed ?? fallback
  } catch {
    return fallback
  }
}

const safeWrite = (key, value) => {
  if (typeof window === 'undefined') return
  window.localStorage.setItem(key, JSON.stringify(value))
}

const toMonthLabel = (offset) => {
  const date = new Date()
  date.setMonth(date.getMonth() - offset)
  return date.toLocaleDateString('fr-FR', { month: 'short', year: 'numeric' })
}

const randomInRange = (min, max) => Math.random() * (max - min) + min

const createRandomBenefits = () => {
  const base = randomInRange(3200, 9800)
  const months = Array.from({ length: 6 }, (_, index) => {
    const profit = randomInRange(-450, 1450)
    const fees = randomInRange(20, 135)
    const net = profit - fees
    return {
      month: toMonthLabel(5 - index),
      profit,
      fees,
      net,
      roi: randomInRange(-6, 19),
    }
  })

  const totalNet = months.reduce((sum, row) => sum + row.net, 0)

  return {
    generatedAt: new Date().toISOString(),
    investedCapital: base,
    months,
    totalNet,
    totalValue: base + totalNet,
  }
}

const sanitizeUser = (user) => {
  if (!user) return null
  const { password, ...safeUser } = user
  return safeUser
}

export const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const storedUser = safeRead(AUTH_STORAGE_KEY, null)
  const [user, setUser] = useState(storedUser)
  const [error, setError] = useState('')

  const getBenefits = useCallback(
    (userId) => {
      if (!userId) return null
      const cache = safeRead(BENEFITS_STORAGE_KEY, {})
      if (cache[userId]) {
        return cache[userId]
      }
      const created = createRandomBenefits()
      const nextCache = { ...cache, [userId]: created }
      safeWrite(BENEFITS_STORAGE_KEY, nextCache)
      return created
    },
    [],
  )

  const [benefits, setBenefits] = useState(() => getBenefits(storedUser?.id))

  const login = useCallback(
    ({ email, password }) => {
      const normalizedEmail = String(email ?? '').trim().toLowerCase()
      const account = DEMO_USERS.find(
        (candidate) =>
          candidate.email.toLowerCase() === normalizedEmail && candidate.password === password,
      )

      if (!account) {
        setError('Identifiants invalides. Essayez un compte demo.')
        return false
      }

      const safeUser = sanitizeUser(account)
      setUser(safeUser)
      setBenefits(getBenefits(safeUser.id))
      setError('')
      safeWrite(AUTH_STORAGE_KEY, safeUser)
      return true
    },
    [getBenefits],
  )

  const logout = useCallback(() => {
    setUser(null)
    setBenefits(null)
    setError('')
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(AUTH_STORAGE_KEY)
    }
  }, [])

  const regenerateBenefits = useCallback(() => {
    if (!user?.id) return
    const cache = safeRead(BENEFITS_STORAGE_KEY, {})
    const refreshed = createRandomBenefits()
    const nextCache = { ...cache, [user.id]: refreshed }
    safeWrite(BENEFITS_STORAGE_KEY, nextCache)
    setBenefits(refreshed)
  }, [user?.id])

  const value = useMemo(
    () => ({
      user,
      error,
      isAuthenticated: Boolean(user),
      demoUsers: DEMO_USERS.map(sanitizeUser),
      benefits,
      login,
      logout,
      regenerateBenefits,
    }),
    [user, error, benefits, login, logout, regenerateBenefits],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}