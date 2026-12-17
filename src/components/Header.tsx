import { useState } from 'react'
import ContactActions from './ContactActions'

const navigation = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Sobre el técnico', href: '#tecnico' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Cómo funciona', href: '#proceso' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <header className="site-header">
      <a className="brand" href="#inicio" onClick={closeMenu} aria-label="Servicio técnico, ir al inicio">
        <span className="brand-mark" aria-hidden="true">❄</span>
        <span className="brand-copy">
          <strong>Servicio técnico</strong>
          <small>Neveras y congeladores</small>
        </span>
      </a>
      <button
        className="menu-toggle"
        type="button"
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span /><span /><span />
      </button>
      <nav id="primary-navigation" className={`primary-navigation${menuOpen ? ' is-open' : ''}`} aria-label="Navegación principal">
        {navigation.map((item) => (
          <a key={item.href} href={item.href} onClick={closeMenu}>{item.label}</a>
        ))}
        <ContactActions className="header-contact-actions" onAction={closeMenu} />
      </nav>
    </header>
  )
}
