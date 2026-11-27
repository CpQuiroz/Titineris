import React from 'react';
import { HardHat, Box, Truck, Check, ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/companyData';
import { generateWhatsAppLink } from '../utils/whatsapp';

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
    <section id="servicios" className="py-24 bg-white dark:bg-industrial-950 relative transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-industrial-800 text-blue-900 dark:text-amber-accent text-xs font-bold uppercase tracking-wider">
            <span>SERVICIOS DE TRANSPORTE POR CARRETERA</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white">
            Especialistas en Carga Pesada y Estructuras
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            Equipamiento pesado preparado para faenas de maestranza, movimiento de contenedores marítimos y fletes de gran volumen en todo Chile.
          </p>
        </div>

        {/* Services Cards Grid with Photos */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SERVICES.map((service) => {
            const IconComponent = getIcon(service.iconName);
            return (
              <div
                key={service.id}
                className="group relative rounded-2xl bg-slate-50 dark:bg-industrial-900 border border-slate-200 dark:border-industrial-800 hover:border-orange-500 dark:hover:border-amber-accent/60 overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 shadow-lg hover:shadow-xl"
              >
                {/* Image on top of card */}
                {service.image && (
                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-industrial-950">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-sm text-white px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider">
                      {service.tag}
                    </div>
                  </div>
                )}

                {/* Card Content */}
                <div className="p-6 space-y-4 flex-1">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-lg bg-blue-900 text-white dark:bg-amber-accent dark:text-industrial-950">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <h3 className="font-heading text-xl font-bold text-slate-900 dark:text-white group-hover:text-blue-900 dark:group-hover:text-amber-accent transition-colors">
                      {service.title}
                    </h3>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {service.shortDesc}
                  </p>

                  <div className="pt-2 border-t border-slate-200 dark:border-industrial-800 space-y-2">
                    {service.features.map((feature, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-400">
                        <Check className="w-4 h-4 text-emerald-600 dark:text-amber-accent shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA Action */}
                <div className="p-5 pt-0">
                  <a
                    href={generateWhatsAppLink({ cargoType: service.title })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between w-full px-4 py-2.5 rounded-xl bg-white dark:bg-industrial-800 hover:bg-whatsapp-green text-slate-800 dark:text-slate-200 hover:text-white dark:hover:text-industrial-950 font-bold text-xs border border-slate-200 dark:border-industrial-700 transition-all duration-200 group/btn shadow-sm"
                  >
                    <span>Cotizar este servicio</span>
                    <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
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
