import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { COMPANY_DATA } from '../data/companyData';
import { generateWhatsAppLink } from '../utils/whatsapp';
import { trackEvent } from '../utils/analytics';
import { BrandMark } from './BrandMark';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { href: '#caso', label: 'Caso real' },
    { href: '#servicios', label: 'Servicios' },
    { href: '#flota', label: 'Flota' },
    { href: '#cobertura', label: 'Cobertura' },
    { href: '#preguntas', label: 'Preguntas' },
  ];

  return (
    <div className="nav-shell">
      <header className="nav-pill">
        <a href="#inicio" className="brand" aria-label="Transportes Itineris inicio">
          <BrandMark />
          <span className="brand-word">Itineris</span>
        </a>

        <nav className="nav-links" aria-label="Navegación principal">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-right">
          <span className="nav-meta num">RUT {COMPANY_DATA.rut}</span>
          <a
            href={generateWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('click_whatsapp', { location: 'navbar' })}
            className="btn btn--primary btn--sm"
          >
            Cotizar flete
          </a>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="nav-menu-btn"
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-panel"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {mobileMenuOpen && (
        <nav id="mobile-nav-panel" className="nav-mobile-panel" aria-label="Menú móvil">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="nav-mobile-link"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#cotizador"
            onClick={() => setMobileMenuOpen(false)}
            className="nav-mobile-link"
          >
            Cotizador directo
          </a>
          <a
            href={generateWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              setMobileMenuOpen(false);
              trackEvent('click_whatsapp', { location: 'navbar_mobile' });
            }}
            className="btn btn--primary btn--full"
          >
            Cotizar por WhatsApp
          </a>
        </nav>
      )}
    </div>
  );
};
