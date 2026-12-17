const footerLinks = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Sobre el técnico', href: '#tecnico' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Cómo funciona', href: '#proceso' },
]

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main page-shell">
        <div className="footer-brand-block">
          <a className="brand footer-brand" href="#inicio">
            <span className="brand-mark" aria-hidden="true">❄</span>
            <span className="brand-copy"><strong>Servicio técnico</strong><small>Neveras y congeladores</small></span>
          </a>
          <p>Reparación y mantenimiento de neveras y congeladores a domicilio en Pereira.</p>
        </div>
        <div className="footer-links-block">
          <h2>Explora</h2>
          <nav aria-label="Navegación del pie de página">
            {footerLinks.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
          </nav>
        </div>
      </div>
      <div className="footer-bottom page-shell">
        <span>© {new Date().getFullYear()} Servicio técnico. Todos los derechos reservados.</span>
        <a href="#inicio">Volver arriba ↑</a>
      </div>
    </footer>
  )
}
