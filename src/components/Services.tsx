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
    <section id="servicios" className="py-24 dark:bg-industrial-950 bg-slate-50 relative transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full dark:bg-industrial-800 bg-amber-500/10 text-amber-600 dark:text-amber-accent text-xs font-semibold">
            <span>SOLUCIONES DE TRANSPORTE</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold dark:text-white text-slate-900">
            Nuestros Servicios de Carga
          </h2>
          <p className="text-base dark:text-slate-400 text-slate-600 leading-relaxed">
            Equipamiento preparado para transportar desde materiales de construcción y estructuras pesadas hasta contenedores y bultos comerciales en todo Chile.
          </p>
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SERVICES.map((service) => {
            const IconComponent = getIcon(service.iconName);
            return (
              <div
                key={service.id}
                className="group relative rounded-2xl dark:bg-industrial-900 bg-white border dark:border-industrial-800 border-slate-200 hover:border-amber-accent/60 p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 shadow-lg hover:shadow-amber-accent/10"
              >
                {/* Top Badge */}
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3.5 rounded-xl dark:bg-industrial-800 bg-amber-500/10 text-amber-accent group-hover:bg-amber-accent group-hover:text-industrial-950 transition-colors">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <span className="text-[11px] font-mono uppercase tracking-wider font-semibold px-2.5 py-1 rounded-md dark:bg-industrial-800/80 bg-slate-100 dark:text-slate-300 text-slate-700 dark:border-industrial-700 border-slate-200">
                    {service.tag}
                  </span>
                </div>

                {/* Content */}
                <div className="space-y-4 mb-8">
                  <h3 className="font-heading text-2xl font-bold dark:text-white text-slate-900 group-hover:text-amber-accent transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm dark:text-slate-300 text-slate-600 leading-relaxed">
                    {service.shortDesc}
                  </p>

                  <div className="pt-3 border-t dark:border-industrial-800/80 border-slate-200 space-y-2.5">
                    {service.features.map((feature, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2.5 text-xs dark:text-slate-400 text-slate-600">
                        <Check className="w-4 h-4 text-amber-accent shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA Action */}
                <div className="pt-4 border-t dark:border-industrial-800 border-slate-200">
                  <a
                    href={generateWhatsAppLink({ cargoType: service.title })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between w-full px-4 py-2.5 rounded-lg dark:bg-industrial-800/80 bg-slate-100 hover:bg-whatsapp-green dark:text-slate-200 text-slate-800 hover:text-industrial-950 font-semibold text-xs transition-all duration-200 group/btn"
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
