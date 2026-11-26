import React from 'react';
import { Truck, ShieldCheck, Wrench, Gauge, CheckCircle } from 'lucide-react';
import { COMPANY_DATA } from '../data/companyData';
import { generateWhatsAppLink } from '../utils/whatsapp';

export const Fleet: React.FC = () => {
  const { fleet } = COMPANY_DATA;

  return (
    <section id="flota" className="py-24 bg-industrial-900 border-t border-industrial-800 relative overflow-hidden">
      
      {/* Background industrial graphic accent */}
      <div className="absolute right-0 top-0 w-1/3 h-full bg-gradient-to-l from-amber-accent/5 to-transparent pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: Technical Fleet Info */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-industrial-800 text-amber-accent text-xs font-semibold">
              <Truck className="w-4 h-4" />
              <span>EQUIPAMIENTO & TRACTOCAMIÓN</span>
            </div>

            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
              Nuestra Flota: <span className="text-amber-accent">{fleet.brand} {fleet.model}</span> ({fleet.year})
            </h2>

            <p className="text-base text-slate-300 leading-relaxed">
              Unidad tractora pesada de alta confiabilidad mecánica, especialmente configurada para el arrastre de plataformas de carga plana, amarre de estructuras metálicas de gran formato y contenedores marítimos en rutas de alta exigencia en Chile.
            </p>

            {/* Spec Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
              <div className="p-3.5 rounded-xl bg-industrial-950 border border-industrial-800">
                <span className="text-[11px] text-slate-400 uppercase font-medium block">Capacidad</span>
                <span className="font-heading text-lg font-bold text-white">{fleet.capacityTon}</span>
              </div>
              <div className="p-3.5 rounded-xl bg-industrial-950 border border-industrial-800">
                <span className="text-[11px] text-slate-400 uppercase font-medium block">Motor</span>
                <span className="font-heading text-lg font-bold text-white">{fleet.engine}</span>
              </div>
              <div className="p-3.5 rounded-xl bg-industrial-950 border border-industrial-800 col-span-2 sm:col-span-1">
                <span className="text-[11px] text-slate-400 uppercase font-medium block">Revisión & Seguros</span>
                <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1 mt-1">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  Al día y vigentes
                </span>
              </div>
            </div>

            {/* Checklist of equipment */}
            <div className="space-y-3 pt-3">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-200">
                Seguridad y Aseguramiento de Carga
              </h4>
              <div className="space-y-2">
                {fleet.features.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-sm text-slate-300">
                    <CheckCircle className="w-4 h-4 text-amber-accent shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4">
              <a
                href={generateWhatsAppLink({ details: `Consulta disponibilidad de camión ${fleet.brand} ${fleet.model} (año ${fleet.year})` })}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-industrial-800 hover:bg-amber-accent hover:text-industrial-950 text-white font-semibold text-sm border border-industrial-700 transition-all duration-200"
              >
                <span>Consultar disponibilidad de la flota</span>
                <Wrench className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right: Technical Blueprint / Visual Spec Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl p-6 bg-industrial-950 border border-industrial-800 shadow-2xl space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-industrial-800">
                <div>
                  <span className="text-[10px] font-mono text-amber-accent uppercase tracking-widest">
                    FICHA TÉCNICA VEHICULAR
                  </span>
                  <h3 className="font-heading text-xl font-bold text-white">
                    International 9200 DayCab / Sleeper
                  </h3>
                </div>
                <Gauge className="w-6 h-6 text-slate-400" />
              </div>

              <div className="space-y-4 text-xs">
                <div className="flex justify-between py-2 border-b border-industrial-800/60">
                  <span className="text-slate-400">Año de Fabricación:</span>
                  <span className="font-mono text-slate-200 font-semibold">{fleet.year}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-industrial-800/60">
                  <span className="text-slate-400">Tipo de Rampla:</span>
                  <span className="text-slate-200 font-medium text-right">Plataforma Plana con Piñas</span>
                </div>
                <div className="flex justify-between py-2 border-b border-industrial-800/60">
                  <span className="text-slate-400">Tracción y Ejes:</span>
                  <span className="text-slate-200 font-medium">Tracto 6x4 para trabajo pesado</span>
                </div>
                <div className="flex justify-between py-2 border-b border-industrial-800/60">
                  <span className="text-slate-400">Conductor:</span>
                  <span className="text-slate-200 font-medium">Licencia A5 Profesional al día</span>
                </div>
                <div className="flex justify-between py-2 border-b border-industrial-800/60">
                  <span className="text-slate-400">Equipamiento EPP:</span>
                  <span className="text-slate-200 font-medium">Completo para ingreso a faenas</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-industrial-900 border border-industrial-800 text-xs text-slate-300">
                <strong className="text-amber-accent block mb-1">Compromiso de Mantención:</strong>
                Revisión preventiva antes de cada viaje a regiones para asegurar cero fallas mecánicas en ruta.
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
