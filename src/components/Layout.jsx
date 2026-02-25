import { NavLink } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

const appLinks = [
  { path: '/', label: 'Tableau de bord' },
  { path: '/markets', label: 'Marches' },
  { path: '/portfolio', label: 'Portefeuille' },
  { path: '/insights', label: 'Analyses et services' },
  { path: '/account', label: 'Espace utilisateur' },
]

function Layout({ children }) {
  const { isAuthenticated, user, logout } = useAuth()
  const links = isAuthenticated ? appLinks : [{ path: '/login', label: 'Connexion' }]

  return (
    <div className="site-shell">
      <nav className="site-nav">
        <div className="logo-mark">Laboratoire NovaCrypto</div>
        <div className="nav-row">
          <div className="nav-links">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === '/'}
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            >
              {link.label}
            </NavLink>
          ))}
          </div>
          {isAuthenticated && (
            <div className="account-actions">
              <span className="mini-muted">{user?.name}</span>
              <button type="button" className="chip" onClick={logout}>
                Deconnexion
              </button>
            </div>
          )}
        </div>
      </nav>
      <main className="page-stack">{children}</main>
      <footer className="site-footer">
        <p>Construit pour le projet d'economie · Alimente par les API publiques CoinGecko.</p>
      </footer>
    </div>
  )
}

export default Layout
