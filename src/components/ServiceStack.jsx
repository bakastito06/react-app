const defaultServices = [
  {
    title: 'Fiches de recherche guidees',
    description: 'Mini pages qui resumment un jeton, ses catalyseurs et les points pour la classe.',
  },
  {
    title: 'Checklist de reequilibrage',
    description: 'Feuille pas a pas pour verifier si le portefeuille exemple reste dans la cible.',
  },
  {
    title: 'Atelier automatisation',
    description: 'Esquisse de scripts (Sheets + Apps Script) qui journalisent les prix toutes les heures.',
  },
]

function ServiceStack({ services = defaultServices }) {
  return (
    <section className="panel services">
      <div className="panel-header">
        <div>
          <p className="panel-kicker">Services etudiants</p>
          <h3>Parcours d'accompagnement</h3>
        </div>
      </div>
      <div className="service-grid">
        {services.map((service) => (
          <article key={service.title} className="service-card">
            <h4>{service.title}</h4>
            <p>{service.description}</p>
            {service.action && <span className="pill pill-success">{service.action}</span>}
          </article>
        ))}
      </div>
    </section>
  )
}

export default ServiceStack
