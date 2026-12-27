import React from 'react';
import { HardHat, Box, Truck, Check, ArrowRight } from 'lucide-react';
import { SERVICES } from '../data/companyData';
import { generateWhatsAppLink } from '../utils/whatsapp';
import { trackEvent } from '../utils/analytics';
import { asset } from '../utils/assets';

export const Services: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'HardHat':
        return HardHat;
      case 'Container':
        return Box;
      default:
        return Truck;
    }
  };

  return (
    <section id="servicios" className="py-24 bg-white dark:bg-industrial-950 relative transition-colors duration-200 border-b border-slate-200 dark:border-industrial-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading (Nazar Style) */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-industrial-800 text-blue-900 dark:text-amber-accent text-xs font-bold uppercase tracking-wider border border-blue-100 dark:border-industrial-700">
            <Truck className="w-4 h-4" />
            <span>SERVICIOS DE TRANSPORTE ESPECIALIZADO</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white uppercase tracking-tight">
            Una Flota Preparada para cada <span className="text-blue-900 dark:text-amber-accent">Desafío Industrial</span>
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Equipamiento pesado propio preparado para faenas de maestranza, traslado de vigas y celosías sobredimensionadas, contenedores marítimos y fletes directos en todo Chile.
          </p>
        </div>

        {/* Services Cards Grid with High-Impact Transport Photos */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service) => {
            const IconComponent = getIcon(service.iconName);
            return (
              <div
                key={service.id}
                className="group relative rounded-2xl bg-slate-50 dark:bg-industrial-900 border border-slate-200 dark:border-industrial-800 hover:border-amber-accent dark:hover:border-amber-accent/80 overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 shadow-md hover:shadow-2xl"
              >
                {/* Photo Header */}
                {service.image && (
                  <div className="relative aspect-[16/11] overflow-hidden bg-slate-200 dark:bg-industrial-950">
                    <img
                      src={asset(service.image)}
                      alt={service.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-[1.08] transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" />
                    
                    {/* Badge */}
                    <div className="absolute top-3 left-3 bg-slate-950/85 backdrop-blur-md text-white px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider border border-white/10">
                      {service.tag}
                    </div>

                    <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-white">
                      <div className="p-2 rounded-lg bg-blue-900/90 dark:bg-amber-accent/90 dark:text-slate-950 text-white backdrop-blur-sm">
                        <IconComponent className="w-4 h-4" />
                      </div>
                      <span className="text-[11px] font-mono font-bold text-amber-accent uppercase tracking-wider bg-slate-950/70 px-2 py-0.5 rounded">
                        28 TON MÁX
                      </span>
                    </div>
                  </div>
                )}

                {/* Card Content */}
                <div className="p-5 space-y-3.5 flex-1">
                  <h3 className="font-heading text-lg font-bold text-slate-900 dark:text-white group-hover:text-blue-900 dark:group-hover:text-amber-accent transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {service.shortDesc}
                  </p>

                  <div className="pt-3 border-t border-slate-200 dark:border-industrial-800 space-y-2">
                    {service.features.map((feature, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-400">
                        <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-amber-accent shrink-0 mt-0.5" />
                        <span className="leading-snug">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA Action (Nazar Style pill) */}
                <div className="p-5 pt-0">
                  <a
                    href={generateWhatsAppLink({ cargoType: service.title })}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('click_whatsapp', { location: 'service_card', service: service.id })}
                    className="inline-flex items-center justify-between w-full px-4 py-2.5 rounded-full bg-white dark:bg-industrial-800 hover:bg-whatsapp-green text-slate-900 dark:text-slate-200 hover:text-white dark:hover:text-slate-950 font-bold text-xs border border-slate-200 dark:border-industrial-700 transition-all duration-200 shadow-sm group/btn"
                  >
                    <span>Cotizar este servicio</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
