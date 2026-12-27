import React, { useState } from 'react';
import { Truck, ShieldCheck, Wrench, Gauge, CheckCircle, FileDown } from 'lucide-react';
import { COMPANY_DATA, BROCHURE_URL } from '../data/companyData';
import { generateWhatsAppLink } from '../utils/whatsapp';
import { trackEvent } from '../utils/analytics';
import { asset } from '../utils/assets';

export const Fleet: React.FC = () => {
  const { fleet } = COMPANY_DATA;

  const gallery = [
    {
      src: '/real-truck-ferroviario-grua.webp',
      isReal: true,
      title: 'Carga Pesada en Faena Ferroviaria',
      category: 'Faena Real',
      subtitle: 'Tractocamión International con rampla plana en operación real de carga de durmientes de hormigón con grúa articulada.'
    },
    {
      src: '/real-truck-izaje-faena.webp',
      isReal: true,
      title: 'Izaje y Trincaje en Terreno',
      category: 'Estiba Real',
      subtitle: 'Maniobra de carga con grúa y sujeción con fajas de alta resistencia en terreno con personal equipado.'
    },
    {
      src: '/real-truck-bins-campo.webp',
      isReal: true,
      title: 'Transporte de Bins y Carga Agroindustrial',
      category: 'Agroindustria',
      subtitle: 'Rampla plana cargada a capacidad completa en faena agrícola y retiro directo en campo.'
    },
    {
      src: '/real-truck-bins-perfil.webp',
      isReal: true,
      title: 'Tractocamión International 9200i en Ruta',
      category: 'Unidad Propia',
      subtitle: 'Equipo pesado propio de Transportes Itineris operando en caminos rurales e interurbanos.'
    },
    {
      src: '/truck-steel-maestranza.webp',
      isReal: false,
      title: 'Carga de Estructuras & Vigas',
      category: 'Maestranzas',
      subtitle: 'Operación en patio metalúrgico con trincaje de cadenas Grado 70 certificadas.'
    },
    {
      src: '/truck-container-highway.webp',
      isReal: false,
      title: 'Transporte de Contenedores 40ft',
      category: 'Contenedores',
      subtitle: 'En carretera central con fijaciones twist-lock reglamentarias para contenedores y módulos.'
    },
    {
      src: '/truck-logistics-hub.webp',
      isReal: false,
      title: 'Logística en Centro de Distribución',
      category: 'Logística',
      subtitle: 'Acceso y maniobras ágiles en andenes de carga de Santiago y regiones.'
    },
    {
      src: '/truck-container-port.webp',
      isReal: false,
      title: 'Operación y Retiro Portuario',
      category: 'Puertos',
      subtitle: 'Conexión continua con terminales de Valparaíso, San Antonio y puertos secos.'
    }
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const currentPhoto = gallery[activeIndex];

  return (
    <section id="flota" className="py-16 sm:py-24 bg-slate-50 dark:bg-industrial-900 border-t border-slate-200 dark:border-industrial-800 relative overflow-hidden transition-colors duration-200">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Section Heading (Nazar Style) */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-industrial-800 text-blue-900 dark:text-amber-accent text-xs font-bold uppercase tracking-wider border border-blue-100 dark:border-industrial-700">
            <Truck className="w-4 h-4" />
            <span>NUESTRO EQUIPAMIENTO EN TERRENO</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white uppercase tracking-tight">
            Flota Propia: <span className="text-blue-900 dark:text-amber-accent">Tractocamiones Heavy-Duty</span> & Ramplas Planas
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Flota propia de unidades pesadas preparadas para alta exigencia en carretera, ramplas planas reforzadas de 28 toneladas y seguros vigentes para ingreso inmediato a faenas mineras, industriales y portuarias en todo Chile.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Interactive Featured Stage + 6 Photos Strip */}
          <div className="lg:col-span-7 space-y-4">
            
            {/* Main Featured Photo Display with Cinematic Overlay */}
            <div className="relative rounded-2xl overflow-hidden border border-slate-200 dark:border-industrial-700 shadow-2xl aspect-[16/10] bg-slate-950 group">
              <img
                src={asset(currentPhoto.src)}
                alt={currentPhoto.title}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-all duration-500 group-hover:scale-[1.02]"
              />
              
              {/* Overlay with info */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/50 to-transparent pointer-events-none" />
              
              <div className="absolute top-4 left-4 bg-blue-950/80 backdrop-blur-md border border-blue-400/30 text-amber-accent px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider">
                {currentPhoto.category}
              </div>

              {currentPhoto.isReal && (
                <div className="absolute top-4 right-4 bg-emerald-600/90 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow">
                  Foto Real
                </div>
              )}

              <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 text-white space-y-1">
                <span className="text-xs font-mono font-bold text-amber-accent uppercase tracking-wider block">
                  Foto {activeIndex + 1} de {gallery.length} • {currentPhoto.isReal ? 'Foto Real en Terreno' : 'Operaciones en Terreno'}
                </span>
                <h3 className="text-lg sm:text-xl font-heading font-bold text-white">
                  {currentPhoto.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-xl">
                  {currentPhoto.subtitle}
                </p>
              </div>
            </div>

            {/* Gallery Thumbnails Grid (All 8 Transport Views) */}
            <div className="grid grid-cols-4 gap-2.5">
              {gallery.map((photo, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`group relative rounded-xl overflow-hidden border-2 text-left transition-all aspect-[4/3] ${
                    activeIndex === idx
                      ? 'border-blue-900 dark:border-amber-accent ring-2 ring-blue-500/40 dark:ring-amber-accent/40 scale-[1.02]'
                      : 'border-slate-200 dark:border-industrial-700 opacity-70 hover:opacity-100 hover:border-slate-400'
                  }`}
                  title={photo.title}
                >
                  <img
                    src={asset(photo.src)}
                    alt={photo.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-slate-950/20 group-hover:bg-transparent transition-colors" />
                  <div className="absolute bottom-0 inset-x-0 bg-slate-950/80 p-1 text-[9px] font-bold text-white truncate text-center">
                    {photo.category}
                  </div>
                </button>
              ))}
            </div>

          </div>

          {/* Right Column: Technical Specs Card (Nazar Style) */}
          <div className="lg:col-span-5 space-y-4">
            
            <div className="rounded-2xl p-6 bg-white dark:bg-industrial-950 border border-slate-200 dark:border-industrial-800 shadow-xl space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-industrial-800">
                <div>
                  <span className="text-[10px] font-mono font-bold text-orange-600 dark:text-amber-accent uppercase tracking-widest block">
                    FICHA TÉCNICA DE FLOTA
                  </span>
                  <h3 className="font-heading text-xl font-bold text-slate-900 dark:text-white">
                    Tractocamiones & Equipamiento
                  </h3>
                </div>
                <div className="p-2.5 rounded-xl bg-blue-50 dark:bg-industrial-800 text-blue-900 dark:text-amber-accent">
                  <Gauge className="w-6 h-6" />
                </div>
              </div>

              {/* Quick metrics grid */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-industrial-900 border border-slate-200 dark:border-industrial-800">
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 block uppercase font-semibold">Capacidad de Carga</span>
                  <strong className="text-sm sm:text-base font-heading font-bold text-slate-900 dark:text-white">Hasta 28 Ton / Unidad</strong>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-industrial-900 border border-slate-200 dark:border-industrial-800">
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 block uppercase font-semibold">Motorización</span>
                  <strong className="text-sm sm:text-base font-heading font-bold text-slate-900 dark:text-white">Cummins Heavy-Duty</strong>
                </div>
              </div>

              {/* Specs detail list */}
              <div className="space-y-2 text-xs">
                <div className="flex justify-between py-1.5 border-b border-slate-100 dark:border-industrial-800/80">
                  <span className="text-slate-500 dark:text-slate-400">Tipo de Semirremolques:</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200 text-right">Ramplas Planas con Piñas Twist-Lock</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-slate-100 dark:border-industrial-800/80">
                  <span className="text-slate-500 dark:text-slate-400">Seguridad de Trincaje:</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">Cadenas G70 & Fajas certificadas</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-slate-100 dark:border-industrial-800/80">
                  <span className="text-slate-500 dark:text-slate-400">Conductores:</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">Licencia A5 Profesional al día</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-slate-100 dark:border-industrial-800/80">
                  <span className="text-slate-500 dark:text-slate-400">Documentación:</span>
                  <span className="font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" /> Revisiones y seguros al día
                  </span>
                </div>
              </div>

              {/* Equipment features */}
              <div className="space-y-2 pt-1">
                <span className="text-[11px] font-bold text-slate-800 dark:text-slate-200 block uppercase tracking-wider">
                  Equipamiento Estándar
                </span>
                {fleet.features.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-400">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-600 dark:text-amber-accent shrink-0 mt-0.5" />
                    <span className="leading-snug">{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2 space-y-2.5">
                <a
                  href={generateWhatsAppLink({ details: "Consulta por disponibilidad de flota de carga pesada" })}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('click_whatsapp', { location: 'fleet' })}
                  className="w-full py-3.5 rounded-full bg-blue-900 hover:bg-blue-950 text-white font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md hover:scale-[1.01]"
                >
                  <Wrench className="w-4 h-4 text-amber-accent" />
                  <span>Consultar Disponibilidad de Flota</span>
                </a>
                <a
                  href={asset(BROCHURE_URL)}
                  download="Brochure_Transportes_Itineris_SpA.pdf"
                  onClick={() => trackEvent('download_brochure', { location: 'fleet' })}
                  className="w-full py-3 rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-industrial-900 dark:hover:bg-industrial-800 text-slate-800 dark:text-slate-200 font-bold text-xs flex items-center justify-center gap-2 border border-slate-200 dark:border-industrial-700 transition-all"
                >
                  <FileDown className="w-4 h-4 text-orange-600 dark:text-amber-accent" />
                  <span>Descargar Brochure Corporativo (PDF)</span>
                </a>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
