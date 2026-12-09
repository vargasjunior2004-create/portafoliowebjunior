import type { ReactElement } from 'react'
import { whatsappUrl } from '../../data/site'

export default function Navbar(): ReactElement {
  return (
    <header className="site-header">
      <a className="wordmark" href="#inicio" aria-label="Inicio">JV<span>.</span><small>PORTAFOLIO</small></a>
      <nav aria-label="Navegación principal" className="site-nav">
        <a href="#experiencia" className="nav-link">Experiencia</a>
        <a href="#sobre-mi" className="nav-link">Perfil</a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="nav-link nav-contact"
          aria-label="Contactar por WhatsApp"
        >
          WhatsApp <span aria-hidden="true">↗</span>
        </a>
      </nav>
    </header>
  )
}
