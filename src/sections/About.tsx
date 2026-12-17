const highlights = [
  {
    icon: '⌂',
    title: 'Atención a domicilio',
    description: 'El servicio se presta en el hogar del cliente, dentro de Pereira.',
  },
  {
    icon: '❄',
    title: 'Enfoque especializado',
    description: 'Trabajo dedicado exclusivamente a neveras y congeladores.',
  },
  {
    icon: '✓',
    title: 'Información antes de reparar',
    description: 'Después de revisar el equipo, se informa el daño y el precio para que decidas.',
  },
]

export default function About() {
  return (
    <section className="about-section" id="tecnico" aria-labelledby="about-title">
      <div className="about-layout page-shell">
        <div className="about-intro">
          <p className="eyebrow">Sobre el técnico</p>
          <h2 id="about-title">Atención directa para cuidar tus equipos.</h2>
          <p className="about-description">
            Servicio técnico enfocado en la reparación y el mantenimiento de neveras y congeladores, con atención a domicilio en Pereira. Antes de iniciar cualquier reparación, se explican los hallazgos y el precio para que puedas decidir con claridad.
          </p>
          <a className="text-link" href="#servicios">Conoce los servicios <span aria-hidden="true">→</span></a>
        </div>

        <div className="about-card">
          <div className="about-card-heading">
            <span className="about-card-icon" aria-hidden="true">
              <svg viewBox="0 0 32 32"><path d="M9 4.5h14a2.5 2.5 0 0 1 2.5 2.5v18a2.5 2.5 0 0 1-2.5 2.5H9A2.5 2.5 0 0 1 6.5 25V7A2.5 2.5 0 0 1 9 4.5Z" /><path d="M7 15h18M21 8v5m0 5v6" /></svg>
            </span>
            <span><strong>Servicio enfocado</strong><small>Neveras y congeladores</small></span>
          </div>
          <div className="about-divider" />
          <ul className="about-highlights">
            {highlights.map((item) => (
              <li key={item.title}>
                <span className="highlight-icon" aria-hidden="true">{item.icon}</span>
                <span><strong>{item.title}</strong><small>{item.description}</small></span>
              </li>
            ))}
          </ul>
          <div className="about-location"><span aria-hidden="true">⌖</span> Pereira, Risaralda</div>
        </div>
      </div>
    </section>
  )
}
