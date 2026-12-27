import React from 'react';
import { Mail, MapPin, Clock, FileDown, Instagram, Facebook } from 'lucide-react';
import { COMPANY_DATA, BROCHURE_URL } from '../data/companyData';
import { generateWhatsAppLink } from '../utils/whatsapp';
import { trackEvent } from '../utils/analytics';
import { asset } from '../utils/assets';

export const Footer: React.FC = () => {
  return (
    <footer id="contacto" className="bg-industrial-950 border-t border-industrial-800 text-slate-300 pt-16 pb-24 sm:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-industrial-800">
          
          {/* Brand & Legal Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl overflow-hidden bg-white shadow-md border border-slate-700 shrink-0 p-0.5">
                <img
                  src={asset('/itineris-logo-brand.webp')}
                  alt="Logo Transportes Itineris SpA"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover scale-110"
                />
              </div>
              <div>
                <span className="font-heading text-xl font-bold text-white tracking-wider block">
                  ITINERIS SpA
                </span>
                <span className="text-[10px] text-amber-accent font-semibold uppercase tracking-wider block">
                  Transportes de Carga
                </span>
              </div>
            </div>
            
            <p className="text-xs text-slate-400 leading-relaxed">
              Empresa chilena de transporte de carga por carretera. Comprometidos con la puntualidad, seguridad en el amarre y el seguimiento constante en ruta.
            </p>

            <div className="p-3 rounded-lg bg-industrial-900 border border-industrial-800 text-xs space-y-1 font-mono">
              <div><strong className="text-slate-300">Razón Social:</strong> {COMPANY_DATA.legalName}</div>
              <div><strong className="text-slate-300">RUT:</strong> {COMPANY_DATA.rut}</div>
              <div><strong className="text-slate-300">Giro:</strong> Transporte de carga por carretera</div>
            </div>
          </div>

          {/* Quick links */}
          <div className="space-y-3">
            <h4 className="font-heading text-base font-bold text-white uppercase tracking-wider">
              Servicios Destacados
            </h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#servicios" className="hover:text-amber-accent transition-colors">Transporte de Estructuras Metálicas</a></li>
              <li><a href="#servicios" className="hover:text-amber-accent transition-colors">Traslado de Contenedores 20' y 40'</a></li>
              <li><a href="#servicios" className="hover:text-amber-accent transition-colors">Cargas Generales & Palletizadas</a></li>
              <li><a href="#flota" className="hover:text-amber-accent transition-colors">Flota de Tractocamiones & Ramplas</a></li>
              <li><a href="#cobertura" className="hover:text-amber-accent transition-colors">Fletes Santiago y Regiones</a></li>
              <li><a href="#preguntas" className="hover:text-amber-accent transition-colors">Preguntas Frecuentes</a></li>
            </ul>
          </div>

          {/* Direct Contact info */}
          <div className="space-y-3">
            <h4 className="font-heading text-base font-bold text-white uppercase tracking-wider">
              Contacto Directo
            </h4>
            <div className="space-y-2.5 text-xs">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-accent shrink-0 mt-0.5" />
                <span>{COMPANY_DATA.address.street}, {COMPANY_DATA.address.commune}, Santiago</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-amber-accent shrink-0" />
                <a href={`mailto:${COMPANY_DATA.contact.email}`} className="hover:text-amber-accent transition-colors">
                  {COMPANY_DATA.contact.email}
                </a>
              </div>
              <div className="flex items-start gap-2.5 pt-1">
                <Clock className="w-4 h-4 text-amber-accent shrink-0 mt-0.5" />
                <div>
                  <p>{COMPANY_DATA.schedule.weekdays}</p>
                  <p className="text-slate-500">{COMPANY_DATA.schedule.saturday}</p>
                </div>
              </div>
            </div>
          </div>

          {/* WhatsApp Direct Action */}
          <div className="space-y-3">
            <h4 className="font-heading text-base font-bold text-white uppercase tracking-wider">
              Atención Comercial
            </h4>
            <p className="text-xs text-slate-400">
              ¿Necesitas una cotización urgente para una faena? Escríbenos directamente:
            </p>
            <a
              href={generateWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('click_whatsapp', { location: 'footer' })}
              className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-lg bg-whatsapp-green hover:bg-whatsapp-hover text-industrial-950 font-bold text-xs transition-colors"
            >
              <span>Abrir WhatsApp Business</span>
            </a>
            <a
              href={asset(BROCHURE_URL)}
              download="Brochure_Transportes_Itineris_SpA.pdf"
              onClick={() => trackEvent('download_brochure', { location: 'footer' })}
              className="inline-flex items-center justify-center gap-2 w-full px-4 py-2 rounded-lg bg-industrial-900 hover:bg-industrial-800 border border-industrial-700 text-slate-200 font-semibold text-xs transition-colors"
            >
              <FileDown className="w-4 h-4 text-amber-accent" />
              <span>Descargar Brochure (PDF)</span>
            </a>
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={COMPANY_DATA.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram de Transportes Itineris"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-industrial-900 hover:bg-industrial-800 border border-industrial-800 text-slate-300 hover:text-amber-accent text-[11px] font-semibold transition-colors"
              >
                <Instagram className="w-3.5 h-3.5" />
                <span>Instagram</span>
              </a>
              <a
                href={COMPANY_DATA.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook de Transportes Itineris"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-industrial-900 hover:bg-industrial-800 border border-industrial-800 text-slate-300 hover:text-amber-accent text-[11px] font-semibold transition-colors"
              >
                <Facebook className="w-3.5 h-3.5" />
                <span>Facebook</span>
              </a>
            </div>
            <p className="text-[11px] text-slate-500">
              Disponibilidad para emergencias de carga y viajes programados a faenas mineras e industriales.
            </p>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} Transportes Itineris SpA. Todos los derechos reservados. RUT {COMPANY_DATA.rut}.</p>
          <div className="flex items-center gap-4">
            <span className="text-slate-600">Desarrollo y Estándar Web por EstratosTech</span>
            <a href="https://www.transportesitineris.cl" className="hover:text-slate-400">www.transportesitineris.cl</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
