import { NavLink } from 'react-router-dom'

const links = [
  { path: '/', label: 'Tableau de bord' },
  { path: '/markets', label: 'Marches' },
  { path: '/portfolio', label: 'Portefeuille' },
  { path: '/insights', label: 'Analyses et services' },
]

function Layout({ children }) {
  return (
    <div className="site-shell">
      <nav className="site-nav">
        <div className="logo-mark">Laboratoire NovaCrypto</div>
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
      </nav>
      <main className="page-stack">{children}</main>
      <footer className="site-footer">
        <p>Construit pour le projet d'economie · Alimente par les API publiques CoinGecko.</p>
      </footer>
    </div>
  )
}

export default Layout
