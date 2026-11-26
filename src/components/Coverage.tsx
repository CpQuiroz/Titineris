import React from 'react';
import { MapPin, Navigation, ShieldAlert, ArrowRight } from 'lucide-react';
import { COVERAGE_REGIONS, COMPANY_DATA } from '../data/companyData';
import { generateWhatsAppLink } from '../utils/whatsapp';

export const Coverage: React.FC = () => {
  return (
    <section id="cobertura" className="py-24 dark:bg-industrial-950 bg-slate-50 relative transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Base Location & Logistics Advantage */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full dark:bg-industrial-800 bg-amber-500/10 text-amber-600 dark:text-amber-accent text-xs font-semibold">
              <MapPin className="w-4 h-4" />
              <span>UBICACIÓN ESTRATÉGICA</span>
            </div>

            <h2 className="font-heading text-3xl sm:text-4xl font-bold dark:text-white text-slate-900">
              Base en La Cisterna, Cobertura a Todo Chile
            </h2>

            <p className="dark:text-slate-300 text-slate-600 text-sm sm:text-base leading-relaxed">
              Nuestra base operativa se ubica en <strong>{COMPANY_DATA.address.street}, La Cisterna</strong>. Esta ubicación en la zona sur de Santiago nos entrega una conectividad inmejorable con los principales ejes viales del país:
            </p>

            <div className="space-y-3">
              <div className="p-3.5 rounded-xl dark:bg-industrial-900 bg-white border dark:border-industrial-800 border-slate-200 shadow-sm flex items-start gap-3">
                <Navigation className="w-5 h-5 text-amber-accent shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold dark:text-white text-slate-900">Salida Inmediata a Ruta 5 (Norte y Sur)</h4>
                  <p className="text-xs dark:text-slate-400 text-slate-600 mt-0.5">Acceso rápido a faenas desde Arica hasta Puerto Montt.</p>
                </div>
              </div>

              <div className="p-3.5 rounded-xl dark:bg-industrial-900 bg-white border dark:border-industrial-800 border-slate-200 shadow-sm flex items-start gap-3">
                <Navigation className="w-5 h-5 text-amber-accent shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold dark:text-white text-slate-900">Conexión con Autopista Américo Vespucio Sur</h4>
                  <p className="text-xs dark:text-slate-400 text-slate-600 mt-0.5">Desplazamiento ágil a cualquier comuna o parque industrial del Gran Santiago.</p>
                </div>
              </div>

              <div className="p-3.5 rounded-xl dark:bg-industrial-900 bg-white border dark:border-industrial-800 border-slate-200 shadow-sm flex items-start gap-3">
                <Navigation className="w-5 h-5 text-amber-accent shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold dark:text-white text-slate-900">Ruta 68 y Ruta 78 (Litoral Central)</h4>
                  <p className="text-xs dark:text-slate-400 text-slate-600 mt-0.5">Conexión hacia los puertos de San Antonio y Valparaíso.</p>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={generateWhatsAppLink({ details: "Consulta por viaje especial a regiones" })}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-amber-dark dark:text-amber-accent hover:underline transition-colors"
              >
                <span>Consultar flete a tu región específica</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Zones & Route Cards */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-2xl dark:bg-industrial-900 bg-white border dark:border-industrial-800 border-slate-200 shadow-2xl space-y-6">
              <div className="flex items-center justify-between pb-4 border-b dark:border-industrial-800 border-slate-200">
                <h3 className="font-heading text-xl font-bold dark:text-white text-slate-900">
                  Rutas y Zonas Frecuentes de Traslado
                </h3>
                <span className="text-xs font-mono dark:text-slate-400 text-slate-500 dark:bg-industrial-800 bg-slate-100 px-2.5 py-1 rounded">
                  Nivel Nacional
                </span>
              </div>

              <div className="space-y-3">
                {COVERAGE_REGIONS.map((region, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl dark:bg-industrial-950 bg-slate-50 border dark:border-industrial-800/80 border-slate-200 hover:border-amber-accent/40 flex flex-col sm:flex-row sm:items-center justify-between gap-2 transition-colors"
                  >
                    <div>
                      <h4 className="font-heading text-base font-bold dark:text-slate-200 text-slate-800">
                        {region.name}
                      </h4>
                      <p className="text-xs dark:text-slate-400 text-slate-600">
                        {region.highlight}
                      </p>
                    </div>
                    <span className="text-[11px] font-mono font-medium text-amber-dark dark:text-amber-accent shrink-0 self-start sm:self-auto">
                      Servicio Directo
                    </span>
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-xl dark:bg-industrial-800/50 bg-amber-50/50 border dark:border-industrial-700/60 border-amber-200/60 flex items-center gap-3 text-xs dark:text-slate-300 text-slate-700">
                <ShieldAlert className="w-5 h-5 text-amber-accent shrink-0" />
                <span>
                  <strong>Nota sobre viajes largos:</strong> En rutas interurbanas y hacia regiones extremas se planifican descansos obligatorios según normativa legal de transporte chilena para garantizar la máxima seguridad vial.
                </span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
