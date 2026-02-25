import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

function LoginPage() {
  const { isAuthenticated, login, error, demoUsers } = useAuth()
  const [form, setForm] = useState({ email: demoUsers[0]?.email ?? '', password: 'demo123' })

  if (isAuthenticated) {
    return <Navigate to="/" replace />
  }

  const submit = (event) => {
    event.preventDefault()
    login(form)
  }

  return (
    <section className="panel auth-panel">
      <div className="panel-header">
        <div>
          <p className="panel-kicker">Acces securise</p>
          <h2>Connexion espace utilisateur</h2>
        </div>
      </div>

      <p className="mini-muted">
        Connectez-vous pour voir les performances personnalisees, les benefices mensuels et le
        suivi de portefeuille.
      </p>

      <form className="auth-form" onSubmit={submit}>
        <label>
          Email
          <input
            type="email"
            value={form.email}
            onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
            required
          />
        </label>
        <label>
          Mot de passe
          <input
            type="password"
            value={form.password}
            onChange={(event) =>
              setForm((current) => ({ ...current, password: event.target.value }))
            }
            required
          />
        </label>

        <button className="primary" type="submit">
          Se connecter
        </button>
      </form>

      {error && <div className="inline-alert">{error}</div>}

      <div className="demo-list">
        <p className="panel-kicker">Comptes demo</p>
        {demoUsers.map((candidate) => (
          <button
            key={candidate.id}
            type="button"
            className="chip"
            onClick={() => setForm({ email: candidate.email, password: 'demo123' })}
          >
            {candidate.name} · {candidate.email}
          </button>
        ))}
      </div>
    </section>
  )
}

export default LoginPage