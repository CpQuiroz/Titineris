import React from 'react';
import { Building2, ShieldCheck, CheckCircle2, Quote, ArrowRight } from 'lucide-react';
import { CLIENTS } from '../data/companyData';
import { generateWhatsAppLink } from '../utils/whatsapp';
import { trackEvent } from '../utils/analytics';
import { asset } from '../utils/assets';

export const Clients: React.FC = () => {
  const featuredClient = CLIENTS.find(c => c.featured);
  const otherClients = CLIENTS.filter(c => !c.featured);

  return (
    <section id="clientes" className="py-20 bg-slate-50 dark:bg-industrial-950 border-t border-slate-200 dark:border-industrial-800 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-industrial-800 text-blue-900 dark:text-amber-accent text-xs font-bold uppercase tracking-wider">
            <Building2 className="w-3.5 h-3.5" />
            <span>CONFIANZA EMPRESARIAL COMPROBADA</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white">
            Nuestros Clientes & Sectores de Confianza
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
            Trabajamos mano a mano con maestranzas metalúrgicas, empresas de montaje y contratistas que exigen puntualidad rigurosa para no detener sus cuadrillas en obra.
          </p>
        </div>

        {/* Featured Case: Maestranza Cachapoal */}
        {featuredClient && (
          <div className="mb-12 rounded-3xl bg-white dark:bg-industrial-900 border-2 border-orange-500/30 dark:border-amber-accent/40 shadow-xl overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
              
              {/* Photo of truck at maestranza */}
              <div className="lg:col-span-5 relative bg-slate-100 dark:bg-industrial-950 aspect-[4/3] lg:aspect-auto">
                <img
                  src={asset('/truck-steel-maestranza.webp')}
                  alt="Carguío de vigas en Maestranza Cachapoal - Transportes Itineris"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 bg-orange-600 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-md uppercase tracking-wider">
                  Caso Destacado
                </div>
              </div>

              {/* Story & Details */}
              <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold text-orange-600 dark:text-amber-accent uppercase tracking-wider">
                      {featuredClient.tag}
                    </span>
                    <span className="text-xs font-mono px-2.5 py-0.5 rounded bg-slate-100 dark:bg-industrial-800 text-slate-600 dark:text-slate-400 font-semibold">
                      {featuredClient.location}
                    </span>
                  </div>

                  <h3 className="font-heading text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                    {featuredClient.name}
                  </h3>

                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {featuredClient.description}
                  </p>

                  {/* Highlights checklist */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                    <div className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-amber-accent shrink-0" />
                      <span>Cadenas y amarras grado 70 para vigas</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-amber-accent shrink-0" />
                      <span>Coordinación directa con grúa de carga</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-amber-accent shrink-0" />
                      <span>Cumplimiento estricto de hora en faena</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-amber-accent shrink-0" />
                      <span>Facturación formal con RUT 77.804.471-4</span>
                    </div>
                  </div>

                  {/* Testimonial Quote */}
                  {featuredClient.testimonial && (
                    <div className="p-4 rounded-xl bg-slate-50 dark:bg-industrial-800/60 border border-slate-200 dark:border-industrial-700/60 flex items-start gap-3 mt-3">
                      <Quote className="w-6 h-6 text-orange-600 dark:text-amber-accent shrink-0 mt-0.5" />
                      <p className="text-xs sm:text-sm italic text-slate-700 dark:text-slate-300 leading-relaxed">
                        "{featuredClient.testimonial}"
                      </p>
                    </div>
                  )}
                </div>

                <div className="pt-2">
                  <a
                    href={generateWhatsAppLink({ cargoType: "Estructuras Metálicas para Maestranza" })}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('click_whatsapp', { location: 'clients' })}
                    className="inline-flex items-center gap-2 text-sm font-bold text-blue-900 dark:text-amber-accent hover:underline"
                  >
                    <span>¿Tienes piezas de maestranza para trasladar? Cotiza con nosotros</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* Other Clients / Sectors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {otherClients.map((client) => (
            <div
              key={client.id}
              className="p-6 rounded-2xl bg-white dark:bg-industrial-900 border border-slate-200 dark:border-industrial-800 shadow-md space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-blue-900 dark:text-amber-accent uppercase tracking-wider">
                  {client.tag}
                </span>
                <span className="text-xs text-slate-500">{client.location}</span>
              </div>

              <h4 className="font-heading text-xl font-bold text-slate-900 dark:text-white">
                {client.name}
              </h4>

              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {client.description}
              </p>

              <div className="flex items-center gap-2 pt-1 text-xs text-emerald-600 dark:text-emerald-400 font-semibold">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>Atención a empresas y clientes particulares</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
