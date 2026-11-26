import React, { useState, useEffect } from 'react';
import { MessageSquare, Menu, X, ShieldCheck } from 'lucide-react';
import { COMPANY_DATA } from '../data/companyData';
import { generateWhatsAppLink } from '../utils/whatsapp';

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
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-industrial-950/95 backdrop-blur-md border-b border-industrial-800 shadow-xl py-3' 
        : 'bg-gradient-to-b from-industrial-950/90 to-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo & Legal info */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-accent to-cargo-orange p-0.5 shadow-md flex items-center justify-center">
              <div className="w-full h-full bg-industrial-950 rounded-[6px] flex items-center justify-center">
                <span className="font-heading text-xl font-bold text-amber-accent">I</span>
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-heading text-xl sm:text-2xl font-bold text-white tracking-wider group-hover:text-amber-accent transition-colors">
                  ITINERIS
                </span>
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-industrial-800 text-slate-300 border border-industrial-700 hidden sm:inline-block">
                  SpA
                </span>
              </div>
              <p className="text-[10px] text-slate-400 tracking-wider uppercase font-medium">
                Transporte de Carga • Chile
              </p>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#servicios" className="text-sm font-medium text-slate-300 hover:text-amber-accent transition-colors">
              Servicios
            </a>
            <a href="#flota" className="text-sm font-medium text-slate-300 hover:text-amber-accent transition-colors">
              Nuestra Flota
            </a>
            <a href="#cobertura" className="text-sm font-medium text-slate-300 hover:text-amber-accent transition-colors">
              Cobertura
            </a>
            <a href="#cotizador" className="text-sm font-medium text-slate-300 hover:text-amber-accent transition-colors">
              Cotizar
            </a>
            <a href="#contacto" className="text-sm font-medium text-slate-300 hover:text-amber-accent transition-colors">
              Contacto
            </a>
          </nav>

          {/* Direct Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <div className="flex items-center gap-2 text-xs text-slate-400 bg-industrial-900/80 px-3 py-1.5 rounded-full border border-industrial-800">
              <ShieldCheck className="w-4 h-4 text-amber-accent" />
              <span>RUT: {COMPANY_DATA.rut}</span>
            </div>
            <a
              href={generateWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-whatsapp-green hover:bg-whatsapp-hover text-industrial-950 font-semibold text-sm transition-all duration-200 shadow-md hover:scale-[1.02]"
            >
              <MessageSquare className="w-4 h-4 fill-current" />
              <span>Cotizar por WhatsApp</span>
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-industrial-800 focus:outline-none"
            aria-label="Abrir menú"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 pt-2 border-t border-industrial-800 space-y-3 bg-industrial-950/95 rounded-b-xl px-2">
            <a
              href="#servicios"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-white hover:bg-industrial-800"
            >
              Servicios
            </a>
            <a
              href="#flota"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-white hover:bg-industrial-800"
            >
              Nuestra Flota (International 9200)
            </a>
            <a
              href="#cobertura"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-white hover:bg-industrial-800"
            >
              Cobertura
            </a>
            <a
              href="#cotizador"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-md text-base font-medium text-amber-accent hover:bg-industrial-800 font-semibold"
            >
              Cotizar Flete
            </a>
            <a
              href="#contacto"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-white hover:bg-industrial-800"
            >
              Contacto
            </a>
            <div className="pt-2">
              <a
                href={generateWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-whatsapp-green text-industrial-950 font-bold text-sm"
              >
                <MessageSquare className="w-4 h-4 fill-current" />
                <span>Hablar por WhatsApp</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
