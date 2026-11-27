import React, { useState } from 'react';
import { Truck, ShieldCheck, Wrench, Gauge, CheckCircle } from 'lucide-react';
import { COMPANY_DATA } from '../data/companyData';
import { generateWhatsAppLink } from '../utils/whatsapp';

export const Fleet: React.FC = () => {
  const { fleet } = COMPANY_DATA;
  const [selectedPhoto, setSelectedPhoto] = useState('/truck-steel-maestranza.jpg');

  const gallery = [
    {
      src: '/truck-steel-maestranza.jpg',
      title: 'Carga de Estructuras & Vigas',
      subtitle: 'Operación en patio de Maestranza con amarras certificadas'
    },
    {
      src: '/truck-container-highway.jpg',
      title: 'Transporte de Contenedor 40ft',
      subtitle: 'En carretera central con piñas twist-lock de seguridad'
    },
    {
      src: '/hero-light.jpg',
      title: 'International 9200 en Faena',
      subtitle: 'Tractocamión Heavy-Duty año 2011 con plataforma plana'
    }
  ];

  return (
    <section id="flota" className="py-24 bg-white dark:bg-industrial-900 border-t border-slate-200 dark:border-industrial-800 relative overflow-hidden transition-colors duration-200">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-industrial-800 text-blue-900 dark:text-amber-accent text-xs font-bold uppercase tracking-wider">
            <Truck className="w-4 h-4" />
            <span>NUESTRO EQUIPAMIENTO EN TERRENO</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white">
            Flota Propia: <span className="text-blue-900 dark:text-amber-accent">{fleet.brand} {fleet.model}</span> ({fleet.year})
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
            Unidad pesada con mantenciones preventivas continuas, rampla plana de alta resistencia y seguros vigentes para ingreso inmediato a faenas mineras e industriales.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Interactive Photo Showcase */}
          <div className="lg:col-span-7 space-y-4">
            
            {/* Main Featured Photo Display */}
            <div className="relative rounded-2xl overflow-hidden border border-slate-200 dark:border-industrial-700 shadow-xl aspect-[16/10] bg-slate-100 dark:bg-industrial-950">
              <img
                src={selectedPhoto}
                alt="Camión International 9200 Transportes Itineris"
                className="w-full h-full object-cover transition-all duration-300"
              />
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-slate-950/80 via-slate-950/40 to-transparent p-4 text-white">
                <span className="text-xs font-mono font-bold text-orange-400 dark:text-amber-accent uppercase block">
                  Foto Operativa en Faena
                </span>
                <p className="text-sm font-semibold">
                  Tractocamión International 9200 con rampla plana de 28 toneladas
                </p>
              </div>
            </div>

            {/* Gallery Thumbnails */}
            <div className="grid grid-cols-3 gap-3">
              {gallery.map((photo, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedPhoto(photo.src)}
                  className={`relative rounded-xl overflow-hidden border-2 text-left transition-all ${
                    selectedPhoto === photo.src
                      ? 'border-blue-900 dark:border-amber-accent ring-2 ring-blue-500/30'
                      : 'border-slate-200 dark:border-industrial-700 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={photo.src} alt={photo.title} className="w-full h-20 sm:h-24 object-cover" />
                  <div className="p-1.5 bg-white dark:bg-industrial-900 border-t border-slate-100 dark:border-industrial-800">
                    <span className="text-[10px] font-bold text-slate-800 dark:text-slate-200 truncate block">
                      {photo.title}
                    </span>
                  </div>
                </button>
              ))}
            </div>

          </div>

          {/* Right Column: Technical Fleet Specs Card */}
          <div className="lg:col-span-5 space-y-4">
            
            <div className="rounded-2xl p-6 bg-slate-50 dark:bg-industrial-950 border border-slate-200 dark:border-industrial-800 shadow-xl space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-industrial-800">
                <div>
                  <span className="text-[10px] font-mono font-bold text-orange-600 dark:text-amber-accent uppercase tracking-widest">
                    FICHA TÉCNICA VEHICULAR
                  </span>
                  <h3 className="font-heading text-xl font-bold text-slate-900 dark:text-white">
                    International 9200 Heavy-Duty
                  </h3>
                </div>
                <Gauge className="w-6 h-6 text-slate-400" />
              </div>

              {/* Quick metrics */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-white dark:bg-industrial-900 border border-slate-200 dark:border-industrial-800">
                  <span className="text-[10px] text-slate-500 block uppercase font-medium">Capacidad Máxima</span>
                  <strong className="text-base font-heading font-bold text-slate-900 dark:text-white">{fleet.capacityTon}</strong>
                </div>
                <div className="p-3 rounded-xl bg-white dark:bg-industrial-900 border border-slate-200 dark:border-industrial-800">
                  <span className="text-[10px] text-slate-500 block uppercase font-medium">Año y Motor</span>
                  <strong className="text-base font-heading font-bold text-slate-900 dark:text-white">{fleet.year} • Cummins ISX</strong>
                </div>
              </div>

              {/* Specs detail list */}
              <div className="space-y-2.5 text-xs">
                <div className="flex justify-between py-1.5 border-b border-slate-200 dark:border-industrial-800">
                  <span className="text-slate-500 dark:text-slate-400">Tipo de Rampla:</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200 text-right">Plataforma Plana con Piñas</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-slate-200 dark:border-industrial-800">
                  <span className="text-slate-500 dark:text-slate-400">Seguridad de Carga:</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">Cadenas G70 & Fajas certificadas</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-slate-200 dark:border-industrial-800">
                  <span className="text-slate-500 dark:text-slate-400">Conductor:</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">Licencia A5 Profesional al día</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-slate-200 dark:border-industrial-800">
                  <span className="text-slate-500 dark:text-slate-400">Documentación:</span>
                  <span className="font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" /> Revisión y seguros al día
                  </span>
                </div>
              </div>

              {/* Equipment features */}
              <div className="space-y-2 pt-2">
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200 block uppercase tracking-wider">
                  Equipamiento Estándar
                </span>
                {fleet.features.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-600 dark:text-amber-accent shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <a
                  href={generateWhatsAppLink({ details: "Consulta por disponibilidad de camión International 9200" })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 rounded-xl bg-blue-900 hover:bg-blue-950 text-white font-bold text-xs flex items-center justify-center gap-2 transition-all shadow"
                >
                  <Wrench className="w-4 h-4 text-amber-accent" />
                  <span>Consultar Disponibilidad de Camión</span>
                </a>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
