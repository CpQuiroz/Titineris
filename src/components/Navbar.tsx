import React, { useState, useEffect } from 'react';
import { MessageSquare, Menu, X } from 'lucide-react';
import { generateWhatsAppLink } from '../utils/whatsapp';
import { trackEvent } from '../utils/analytics';
import { ThemeToggle } from './ThemeToggle';
import { asset } from '../utils/assets';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 dark:bg-industrial-950/95 bg-white/95 backdrop-blur-md border-b dark:border-industrial-800 border-slate-200/80 ${
      isScrolled ? 'shadow-md py-2.5' : 'shadow-sm py-3'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-6">
          
          {/* Logo & Legal info */}
          <a href="#" className="flex items-center gap-2.5 sm:gap-3 group min-w-0 shrink-0">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl overflow-hidden bg-white shadow-md border border-slate-200 dark:border-industrial-700 shrink-0 p-0.5 group-hover:scale-105 transition-transform">
              <img
                src={asset('/itineris-logo-brand.webp')}
                alt="Logo Transportes Itineris SpA"
                className="w-full h-full object-cover scale-110"
              />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 sm:gap-2">
                <span className="font-heading text-lg sm:text-xl font-black dark:text-white text-slate-900 tracking-wider group-hover:text-blue-900 dark:group-hover:text-amber-accent transition-colors">
                  ITINERIS
                </span>
                <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded dark:bg-industrial-800 bg-slate-200 dark:text-slate-300 text-slate-700 dark:border-industrial-700 border-slate-300">
                  SpA
                </span>
              </div>
              <p className="whitespace-nowrap text-[9.5px] sm:text-[10.5px] font-bold text-orange-600 dark:text-amber-accent tracking-wide sm:tracking-wider uppercase">
                Transportes de Carga Pesada
              </p>
            </div>
          </a>

          {/* Desktop Navigation — Clean, single-line & well-spaced */}
          <nav className="hidden lg:flex items-center gap-7 xl:gap-9">
            <a href="#servicios" className="whitespace-nowrap text-sm font-semibold dark:text-slate-300 text-slate-700 hover:text-blue-900 dark:hover:text-amber-accent transition-colors">
              Servicios
            </a>
            <a href="#flota" className="whitespace-nowrap text-sm font-semibold dark:text-slate-300 text-slate-700 hover:text-blue-900 dark:hover:text-amber-accent transition-colors">
              Flota
            </a>
            <a href="#clientes" className="whitespace-nowrap text-sm font-semibold dark:text-slate-300 text-slate-700 hover:text-blue-900 dark:hover:text-amber-accent transition-colors">
              Clientes
            </a>
            <a href="#cobertura" className="whitespace-nowrap text-sm font-semibold dark:text-slate-300 text-slate-700 hover:text-blue-900 dark:hover:text-amber-accent transition-colors">
              Cobertura
            </a>
            <a href="#contacto" className="whitespace-nowrap text-sm font-semibold dark:text-slate-300 text-slate-700 hover:text-blue-900 dark:hover:text-amber-accent transition-colors">
              Contacto
            </a>
          </nav>

          {/* WhatsApp CTA, Theme Toggle & Tablet/Mobile Menu */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <a
              href={generateWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('click_whatsapp', { location: 'navbar' })}
              className="hidden sm:inline-flex whitespace-nowrap items-center gap-2 px-4 py-2.5 rounded-full bg-whatsapp-green hover:bg-whatsapp-hover text-white dark:text-industrial-950 font-bold text-xs transition-all duration-200 shadow-md hover:scale-[1.02]"
            >
              <MessageSquare className="w-4 h-4 fill-current shrink-0" />
              <span>Cotizar WhatsApp</span>
            </a>

            <ThemeToggle />

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg dark:text-slate-400 text-slate-600 hover:text-slate-900 dark:hover:text-white dark:hover:bg-industrial-800 hover:bg-slate-100 focus:outline-none"
              aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile & Tablet dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 pt-2 border-t dark:border-industrial-800 border-slate-200 space-y-2.5 dark:bg-industrial-950/95 bg-white/95 rounded-b-xl px-2 shadow-xl">
            <a
              href="#servicios"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-md text-base font-semibold dark:text-slate-300 text-slate-700 hover:text-slate-950 dark:hover:text-white"
            >
              Servicios
            </a>
            <a
              href="#flota"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-md text-base font-semibold dark:text-slate-300 text-slate-700 hover:text-slate-950 dark:hover:text-white"
            >
              Flota
            </a>
            <a
              href="#clientes"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-md text-base font-semibold dark:text-slate-300 text-slate-700 hover:text-slate-950 dark:hover:text-white"
            >
              Clientes
            </a>
            <a
              href="#cobertura"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-md text-base font-semibold dark:text-slate-300 text-slate-700 hover:text-slate-950 dark:hover:text-white"
            >
              Cobertura
            </a>
            <a
              href="#preguntas"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-md text-base font-semibold dark:text-slate-300 text-slate-700 hover:text-slate-950 dark:hover:text-white"
            >
              Preguntas Frecuentes
            </a>
            <a
              href="#cotizador"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-md text-base font-bold text-orange-600 dark:text-amber-accent"
            >
              Cotizar Flete Rápido
            </a>
            <a
              href="#contacto"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-md text-base font-semibold dark:text-slate-300 text-slate-700 hover:text-slate-950 dark:hover:text-white"
            >
              Contacto
            </a>
            <div className="pt-2">
              <a
                href={generateWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('click_whatsapp', { location: 'navbar_mobile' })}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-whatsapp-green text-white dark:text-industrial-950 font-bold text-sm"
              >
                <MessageSquare className="w-4 h-4 fill-current" />
                <span>Contactar por WhatsApp</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
