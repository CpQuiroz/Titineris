import React, { useState } from 'react';
import { MapPin, ArrowRight, ShieldCheck, Truck, Calculator } from 'lucide-react';
import { COMPANY_DATA } from '../data/companyData';
import { generateWhatsAppLink } from '../utils/whatsapp';
import { trackEvent } from '../utils/analytics';
import { asset } from '../utils/assets';

export const Hero: React.FC = () => {
  const heroScenes = [
    {
      id: 'faena-ferroviaria',
      image: '/real-truck-ferroviario-grua.webp',
      isReal: true,
      label: 'Operación Real en Faena',
      subtitle: 'Tractocamión International con rampla plana en carga pesada de infraestructura con grúa'
    },
    {
      id: 'agro-bins',
      image: '/real-truck-bins-campo.webp',
      isReal: true,
      label: 'Carga Agroindustrial & Bins',
      subtitle: 'Traslado de alto volumen en rampla plana directo desde predios y centros productivos'
    },
    {
      id: 'maestranza',
      image: '/truck-steel-maestranza.webp',
      isReal: false,
      label: 'Carga en Maestranza',
      subtitle: 'Vigas estructurales y perfiles pesados amarrados con cadenas G70'
    },
    {
      id: 'container',
      image: '/truck-container-highway.webp',
      isReal: false,
      label: 'Contenedor Marítimo',
      subtitle: 'Módulos de 20 y 40 pies con piñas twist-lock reglamentarias'
    }
  ];

  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [loadedScenes, setLoadedScenes] = useState<number[]>([0]);
  const activeScene = heroScenes[activeSceneIndex];

  const handleSelectScene = (idx: number) => {
    setActiveSceneIndex(idx);
    setLoadedScenes((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
  };

  return (
    <section className="relative min-h-[92vh] flex items-center pt-28 pb-20 overflow-hidden bg-slate-950 text-white transition-colors duration-200">
      
      {/* Dynamic Background Image with On-Demand Loading */}
      {heroScenes.map((scene, idx) =>
        loadedScenes.includes(idx) ? (
          <div
            key={scene.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              idx === activeSceneIndex ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
            }`}
            style={{ transitionProperty: 'opacity, transform' }}
          >
            <img
              src={asset(scene.image)}
              alt={scene.label}
              decoding="async"
              fetchPriority={idx === 0 ? 'high' : 'auto'}
              className="w-full h-full object-cover object-center"
            />
          </div>
        ) : null
      )}

      {/* Cinematic Dark Gradient Overlays (Nazar Style: heavy on the left for contrast, open on the right) */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-950/65 to-slate-950/90 lg:bg-gradient-to-r lg:from-slate-950/90 lg:via-slate-950/60 lg:to-slate-950/20 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent pointer-events-none" />
      
      {/* Subtle blueprint grid overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:32px_32px] opacity-10 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Authoritative High-Contrast Typography */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Top pill badge */}
            <div className="inline-flex flex-wrap items-center gap-x-2 gap-y-0.5 px-3.5 py-1.5 rounded-2xl sm:rounded-full bg-blue-900/60 backdrop-blur-md border border-blue-400/30 text-blue-200 text-[11px] sm:text-xs font-bold tracking-wider uppercase">
              <span className="w-2 h-2 rounded-full bg-amber-accent animate-pulse shrink-0" />
              <span>TRANSPORTES ITINERIS SpA • CHILE</span>
              <span className="text-slate-400">•</span>
              <span className="text-amber-accent font-mono">RUT 77.804.471-4</span>
            </div>

            {/* Big Uppercase Headline */}
            <h1 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.08] tracking-tight uppercase">
              Transporte de <span className="text-amber-accent">Carga Pesada</span>, Estructuras y Contenedores
            </h1>

            {/* Clear Chilean Spanish Subtitle */}
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl font-normal">
              Fletes directos, seguros y puntuales en carretera. <strong>Flota propia de tractocamiones Heavy-Duty</strong> con ramplas planas reforzadas, amarras grado 70 y piñas portacontenedor. Salidas diarias desde nuestra base en <strong>La Cisterna, Santiago</strong> hacia obras, minería y maestranzas en todo Chile.
            </p>

            {/* Quick Specs / Capabilities Row */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 max-w-xl">
              <div className="p-3 rounded-xl bg-slate-900/70 backdrop-blur-md border border-slate-700/60">
                <span className="text-xs text-slate-400 uppercase font-semibold block">Capacidad</span>
                <strong className="text-sm font-bold text-white font-heading">Hasta 28 Ton / Unidad</strong>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/70 backdrop-blur-md border border-slate-700/60">
                <span className="text-xs text-slate-400 uppercase font-semibold block">Seguridad</span>
                <strong className="text-sm font-bold text-amber-accent font-heading">Cadenas Grado 70</strong>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/70 backdrop-blur-md border border-slate-700/60 col-span-2 sm:col-span-1">
                <span className="text-xs text-slate-400 uppercase font-semibold block">Cobertura</span>
                <strong className="text-sm font-bold text-white font-heading">Nacional & Regiones</strong>
              </div>
            </div>

            {/* Action Buttons (Nazar Style: White pill with colored circular arrow) */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
              <a
                href={generateWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('click_whatsapp', { location: 'hero' })}
                className="group inline-flex items-center justify-between gap-4 px-6 py-4 rounded-full bg-white hover:bg-slate-100 text-slate-950 font-bold text-base transition-all duration-300 shadow-2xl hover:shadow-white/20 hover:scale-[1.02]"
              >
                <span>Cotizar Servicio al WhatsApp</span>
                <div className="w-8 h-8 rounded-full bg-blue-900 group-hover:bg-whatsapp-green text-white flex items-center justify-center transition-colors">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </a>

              <a
                href="#cotizador"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full bg-slate-900/80 hover:bg-slate-800 text-white font-bold text-sm border border-slate-700 backdrop-blur-md transition-all duration-200 hover:scale-[1.02]"
              >
                <Calculator className="w-4 h-4 text-amber-accent" />
                <span>Cotizar en Línea</span>
              </a>
            </div>

            {/* Base address / immediate access info */}
            <div className="flex items-center gap-2 pt-2 text-xs text-slate-300">
              <MapPin className="w-4 h-4 text-amber-accent shrink-0" />
              <span>Base Central: <strong>{COMPANY_DATA.address.street}, {COMPANY_DATA.address.commune}</strong> (Salida inmediata a Ruta 5 y Vespucio Sur)</span>
            </div>

          </div>

          {/* Right Column: Transport Photo Showcase & Active Scene Selector */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Active Scene Showcase Card */}
            <div className="rounded-2xl bg-slate-900/85 backdrop-blur-xl border border-slate-700/70 overflow-hidden shadow-2xl">
              {/* Crisp Daylight Truck Photo Window */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-950">
                <img
                  src={asset(activeScene.image)}
                  alt={activeScene.label}
                  decoding="async"
                  fetchPriority="high"
                  className="w-full h-full object-cover object-center transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent pointer-events-none" />

                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-slate-950/75 backdrop-blur-md border border-slate-700/70 text-[10px] font-mono font-bold text-amber-accent uppercase tracking-wider inline-flex items-center gap-1.5">
                  <Truck className="w-3.5 h-3.5" />
                  {activeScene.isReal ? 'Foto Real en Terreno' : 'Fotografía Operativa'}
                </span>
                <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-600/90 text-white shadow">
                  Flota Operativa
                </span>

                <div className="absolute bottom-3 left-4 right-4 text-white">
                  <h3 className="font-heading text-base sm:text-lg font-bold leading-tight">
                    {activeScene.label}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-slate-200 mt-0.5 leading-snug line-clamp-2">
                    {activeScene.subtitle}
                  </p>
                </div>
              </div>

              <div className="p-4 space-y-3">
                {/* Thumbnail Selector (Explore all 4 transport photos directly from Hero) */}
                <div>
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider block mb-2 font-semibold">
                    Explorar equipos y operaciones:
                  </span>
                  <div className="grid grid-cols-4 gap-2">
                    {heroScenes.map((scene, idx) => (
                      <button
                        key={scene.id}
                        type="button"
                        onClick={() => handleSelectScene(idx)}
                        className={`relative aspect-[4/3] rounded-lg overflow-hidden border-2 transition-all ${
                          idx === activeSceneIndex
                            ? 'border-amber-accent ring-2 ring-amber-accent/40 scale-105'
                            : 'border-slate-700 opacity-60 hover:opacity-100 hover:border-slate-500'
                        }`}
                      >
                        <img
                          src={asset(scene.image)}
                          alt={scene.label}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Operational quick trust chips */}
                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-800 text-[11px] text-slate-300 font-medium">
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-amber-accent shrink-0" />
                    <span>Seguro de carga</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-amber-accent shrink-0" />
                    <span>Chofer A5 al día</span>
                  </div>
                </div>
              </div>

            </div>

          </div>

        </div>
      </div>

    </section>
  );
};
