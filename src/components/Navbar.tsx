import React, { useState, useEffect } from 'react';
import { MessageSquare, Menu, X, Phone } from 'lucide-react';
import { COMPANY_DATA } from '../data/companyData';
import { generateWhatsAppLink } from '../utils/whatsapp';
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
        <div className="flex items-center justify-between gap-2">
          
          {/* Logo & Legal info */}
          <a href="#" className="flex items-center gap-2.5 sm:gap-3 group min-w-0">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl overflow-hidden bg-white shadow-md border border-slate-200 dark:border-industrial-700 shrink-0 p-0.5 group-hover:scale-105 transition-transform">
              <img
                src={asset('/itineris-logo-brand.jpg')}
                alt="Logo Transportes Itineris SpA"
                className="w-full h-full object-cover scale-110"
              />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 sm:gap-2">
                <span className="font-heading text-lg sm:text-2xl font-black dark:text-white text-slate-900 tracking-wider group-hover:text-blue-900 dark:group-hover:text-amber-accent transition-colors">
                  ITINERIS
                </span>
                <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded dark:bg-industrial-800 bg-slate-200 dark:text-slate-300 text-slate-700 dark:border-industrial-700 border-slate-300">
                  SpA
                </span>
              </div>
              <p className="whitespace-nowrap text-[9.5px] sm:text-[11px] font-bold text-orange-600 dark:text-amber-accent tracking-wide sm:tracking-wider uppercase">
                Transportes de Carga Pesada
              </p>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7">
            <a href="#servicios" className="text-sm font-semibold dark:text-slate-300 text-slate-700 hover:text-blue-900 dark:hover:text-amber-accent transition-colors">
              Servicios
            </a>
            <a href="#flota" className="text-sm font-semibold dark:text-slate-300 text-slate-700 hover:text-blue-900 dark:hover:text-amber-accent transition-colors">
              Nuestra Flota
            </a>
            <a href="#estandares" className="text-sm font-semibold dark:text-slate-300 text-slate-700 hover:text-blue-900 dark:hover:text-amber-accent transition-colors">
              Estándares & Seguridad
            </a>
            <a href="#clientes" className="text-sm font-semibold dark:text-slate-300 text-slate-700 hover:text-blue-900 dark:hover:text-amber-accent transition-colors">
              Clientes & Maestranza
            </a>
            <a href="#cobertura" className="text-sm font-semibold dark:text-slate-300 text-slate-700 hover:text-blue-900 dark:hover:text-amber-accent transition-colors">
              Cobertura
            </a>
            <a href="#cotizador" className="text-sm font-semibold dark:text-slate-300 text-slate-700 hover:text-blue-900 dark:hover:text-amber-accent transition-colors">
              Cotizar
            </a>
            <a href="#contacto" className="text-sm font-semibold dark:text-slate-300 text-slate-700 hover:text-blue-900 dark:hover:text-amber-accent transition-colors">
              Contacto
            </a>
          </nav>

          {/* Direct Phone & WhatsApp CTA */}
          <div className="hidden sm:flex items-center gap-3">
            
            {/* Phone Direct Call Link */}
            <a
              href={`tel:${COMPANY_DATA.contact.phoneRaw}`}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-industrial-800 bg-white dark:bg-industrial-900 hover:bg-slate-50 dark:hover:bg-industrial-800 text-slate-800 dark:text-slate-200 text-xs font-bold transition-all shadow-sm"
              title="Llamar directamente"
            >
              <Phone className="w-3.5 h-3.5 text-blue-900 dark:text-amber-accent fill-current" />
              <span>{COMPANY_DATA.contact.phoneDisplay}</span>
            </a>

            {/* WhatsApp CTA */}
            <a
              href={generateWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-whatsapp-green hover:bg-whatsapp-hover text-white dark:text-industrial-950 font-bold text-xs transition-all duration-200 shadow-md hover:scale-[1.02]"
            >
              <MessageSquare className="w-4 h-4 fill-current" />
              <span>Cotizar WhatsApp</span>
            </a>

            {/* Theme Toggle Button */}
            <ThemeToggle />
          </div>

          {/* Mobile menu and toggle button */}
          <div className="flex items-center gap-1.5 shrink-0 sm:hidden">
            <a
              href={`tel:${COMPANY_DATA.contact.phoneRaw}`}
              className="p-2 rounded-lg bg-blue-900 text-white"
              aria-label="Llamar"
            >
              <Phone className="w-4 h-4 fill-current" />
            </a>
            <ThemeToggle />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg dark:text-slate-400 text-slate-600 hover:text-slate-900 dark:hover:text-white dark:hover:bg-industrial-800 hover:bg-slate-100 focus:outline-none"
              aria-label="Abrir menú"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile dropdown */}
        {mobileMenuOpen && (
          <div className="sm:hidden mt-4 pb-4 pt-2 border-t dark:border-industrial-800 border-slate-200 space-y-3 dark:bg-industrial-950/95 bg-white/95 rounded-b-xl px-2 shadow-xl">
            <div className="px-3 py-2 bg-slate-100 dark:bg-industrial-900 rounded-lg flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">Teléfono Directo:</span>
              <a href={`tel:${COMPANY_DATA.contact.phoneRaw}`} className="text-xs font-bold text-blue-900 dark:text-amber-accent">
                {COMPANY_DATA.contact.phoneDisplay}
              </a>
            </div>

            <a
              href="#servicios"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-md text-base font-semibold dark:text-slate-300 text-slate-700 hover:text-slate-950 dark:hover:text-white"
            >
              Servicios de Carga
            </a>
            <a
              href="#flota"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-md text-base font-semibold dark:text-slate-300 text-slate-700 hover:text-slate-950 dark:hover:text-white"
            >
              Nuestra Flota de Carga Pesada
            </a>
            <a
              href="#estandares"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-md text-base font-semibold dark:text-slate-300 text-slate-700 hover:text-slate-950 dark:hover:text-white"
            >
              Estándares & Seguridad
            </a>
            <a
              href="#clientes"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-md text-base font-semibold dark:text-slate-300 text-slate-700 hover:text-slate-950 dark:hover:text-white"
            >
              Clientes (Maestranza Cachapoal)
            </a>
            <a
              href="#cobertura"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-md text-base font-semibold dark:text-slate-300 text-slate-700 hover:text-slate-950 dark:hover:text-white"
            >
              Cobertura Santiago y Regiones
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
              Contacto & Dirección
            </a>
            <div className="pt-2">
              <a
                href={generateWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-whatsapp-green text-white dark:text-industrial-950 font-bold text-sm"
              >
                <MessageSquare className="w-4 h-4 fill-current" />
                <span>Hablar por WhatsApp (+56 9 9141 5495)</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
