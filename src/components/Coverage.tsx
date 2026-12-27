import React, { useState } from 'react';
import { MapPin, Navigation, ArrowRight, Truck, CheckCircle2 } from 'lucide-react';
import { COVERAGE_REGIONS } from '../data/companyData';
import { generateWhatsAppLink } from '../utils/whatsapp';
import { trackEvent } from '../utils/analytics';
import { asset } from '../utils/assets';

export const Coverage: React.FC = () => {
  const [selectedRegionIndex, setSelectedRegionIndex] = useState(0);
  const activeRegion = COVERAGE_REGIONS[selectedRegionIndex];

  return (
    <section id="cobertura" className="py-24 bg-white dark:bg-industrial-950 relative transition-colors duration-200 border-t border-slate-200 dark:border-industrial-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading (Nazar Style: "Cobertura / Estrategia Nacional") */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-industrial-800 text-blue-900 dark:text-amber-accent text-xs font-bold uppercase tracking-wider border border-blue-100 dark:border-industrial-700">
            <MapPin className="w-4 h-4" />
            <span>ESTRATEGIA & COBERTURA NACIONAL</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white uppercase tracking-tight">
            Base en La Cisterna, <span className="text-blue-900 dark:text-amber-accent">Conectividad a Todo Chile</span>
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Nuestra base central en La Cisterna (Ruta 5 Sur / Vespucio Sur) permite despacho inmediato y continuo hacia los principales puertos, faenas mineras y parques industriales de Chile.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Route Corridors & Region List */}
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider block">
              Seleccione Zona Operativa:
            </span>

            <div className="space-y-2.5">
              {COVERAGE_REGIONS.map((region, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedRegionIndex(idx)}
                  className={`w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between ${
                    selectedRegionIndex === idx
                      ? 'bg-blue-900 text-white border-blue-900 dark:bg-amber-accent dark:text-industrial-950 dark:border-amber-accent shadow-lg scale-[1.01]'
                      : 'bg-slate-50 dark:bg-industrial-900 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-industrial-800 hover:border-slate-400'
                  }`}
                >
                  <div>
                    <h4 className="font-heading text-base font-bold">
                      {region.name}
                    </h4>
                    <p className={`text-xs mt-0.5 ${selectedRegionIndex === idx ? 'text-blue-100 dark:text-slate-900' : 'text-slate-500 dark:text-slate-400'}`}>
                      {region.highlight}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 shrink-0 ml-2" />
                </button>
              ))}
            </div>

            <div className="p-4 rounded-xl bg-slate-50 dark:bg-industrial-900 border border-slate-200 dark:border-industrial-800 text-xs text-slate-600 dark:text-slate-400 space-y-2">
              <div className="flex items-center gap-2 font-bold text-slate-800 dark:text-slate-200">
                <Navigation className="w-4 h-4 text-amber-accent" />
                <span>Salida Inmediata por Ejes Troncales:</span>
              </div>
              <ul className="list-disc list-inside space-y-1 pl-1">
                <li>Ruta 5 Norte y Sur sin congestión urbana central</li>
                <li>Autopista Américo Vespucio Sur para todo el Gran Santiago</li>
                <li>Ruta 68 y 78 directo a terminales de Valparaíso y San Antonio</li>
              </ul>
            </div>
          </div>

          {/* Right Column: Route Details Card with Transport Photography (Nazar Style) */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-industrial-800 bg-slate-50 dark:bg-industrial-900 shadow-2xl space-y-0">
              
              {/* Transport in Route Image */}
              <div className="relative aspect-[16/9] overflow-hidden bg-slate-950">
                <img
                  src={asset('/truck-highway-route.webp')}
                  alt="Camión en carretera de Chile"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent" />
                
                <div className="absolute top-4 left-4 bg-slate-950/80 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 text-white text-xs font-mono font-bold flex items-center gap-2">
                  <Truck className="w-3.5 h-3.5 text-amber-accent" />
                  <span>Ruta Activa • {activeRegion.name}</span>
                </div>

                <div className="absolute bottom-4 left-5 right-5 text-white">
                  <span className="text-[10px] font-mono text-amber-accent uppercase tracking-wider block">
                    DESTINO FRECUENTE
                  </span>
                  <h3 className="font-heading text-xl sm:text-2xl font-bold">
                    {activeRegion.name}
                  </h3>
                  <p className="text-xs text-slate-300 mt-0.5">
                    {activeRegion.highlight}
                  </p>
                </div>
              </div>

              {/* Technical Route Details */}
              <div className="p-6 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3.5 rounded-xl bg-white dark:bg-industrial-950 border border-slate-200 dark:border-industrial-800">
                    <span className="text-[10px] uppercase font-semibold text-slate-500 block">Punto de Origen</span>
                    <strong className="text-sm font-heading font-bold text-slate-900 dark:text-white">
                      La Cisterna (Santiago)
                    </strong>
                  </div>
                  <div className="p-3.5 rounded-xl bg-white dark:bg-industrial-950 border border-slate-200 dark:border-industrial-800">
                    <span className="text-[10px] uppercase font-semibold text-slate-500 block">Capacidad Disponible</span>
                    <strong className="text-sm font-heading font-bold text-amber-accent">
                      Hasta 28 Toneladas
                    </strong>
                  </div>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-amber-accent shrink-0" />
                    <span>Seguimiento continuo y reporte de estado al mandante</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-amber-accent shrink-0" />
                    <span>Coordinación directa con cuadrilla de grúa en punto de entrega</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-amber-accent shrink-0" />
                    <span>Facturación formal con RUT 77.804.471-4</span>
                  </div>
                </div>

                <div className="pt-2">
                  <a
                    href={generateWhatsAppLink({ details: `Cotización de flete a ${activeRegion.name}` })}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('click_whatsapp', { location: 'coverage', region: activeRegion.name })}
                    className="inline-flex items-center justify-center gap-3 w-full py-3.5 rounded-full bg-whatsapp-green hover:bg-whatsapp-hover text-white dark:text-industrial-950 font-bold text-sm shadow-md transition-all hover:scale-[1.01]"
                  >
                    <span>Cotizar Viaje a {activeRegion.name}</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>

              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
