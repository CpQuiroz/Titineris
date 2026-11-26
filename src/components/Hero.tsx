import React from 'react';
import { MessageSquare, ArrowRight, MapPin, CheckCircle2 } from 'lucide-react';
import { generateWhatsAppLink } from '../utils/whatsapp';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[92vh] flex items-center pt-24 pb-16 overflow-hidden dark:bg-industrial-950 bg-slate-50 transition-colors duration-200">
      
      {/* Background Graphic Grid & Gradients */}
      <div className="absolute inset-0 dark:bg-[radial-gradient(#1e293b_1px,transparent_1px)] bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px] opacity-30"></div>
      <div className="absolute top-1/4 -left-48 w-96 h-96 bg-amber-accent/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 right-0 w-[500px] h-[500px] bg-cargo-orange/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Headings & Conversion */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Chilean Industrial Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full dark:bg-industrial-800/80 bg-amber-500/10 border border-amber-accent/40 text-amber-600 dark:text-amber-accent text-xs font-semibold tracking-wide">
              <span className="w-2 h-2 rounded-full bg-amber-accent animate-pulse"></span>
              <span>TRANSPORTE DE CARGA PESADA EN CHILE</span>
            </div>

            {/* Main Headline in Chilean Spanish */}
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold dark:text-white text-slate-900 leading-[1.08] tracking-tight">
              Movemos tu carga con <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-dark dark:from-amber-accent to-cargo-orange">seguridad, puntualidad</span> y trato directo
            </h1>

            {/* Subheading */}
            <p className="text-base sm:text-lg dark:text-slate-300 text-slate-600 leading-relaxed max-w-2xl">
              Especialistas en el transporte de <strong>estructuras metálicas, contenedores y cargas generales</strong> por carretera. Base en La Cisterna, Santiago, con cobertura a faenas y proyectos en todo Chile. Sin intermediarios, facturación formal y seguimiento constante de tu carga.
            </p>

            {/* Value bullets */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="flex items-center gap-2.5 text-sm dark:text-slate-200 text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-amber-accent shrink-0" />
                <span>Puntualidad en retiro y entrega a faena</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm dark:text-slate-200 text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-amber-accent shrink-0" />
                <span>Factura inmediata (RUT 77.804.471-4)</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm dark:text-slate-200 text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-amber-accent shrink-0" />
                <span>Camión International 9200 con rampla</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm dark:text-slate-200 text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-amber-accent shrink-0" />
                <span>Amarras y cadenas grado 70 certificadas</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
              <a
                href={generateWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 px-7 py-3.5 rounded-xl bg-whatsapp-green hover:bg-whatsapp-hover text-industrial-950 font-bold text-base transition-all duration-200 shadow-lg hover:shadow-whatsapp-green/20 hover:scale-[1.02]"
              >
                <MessageSquare className="w-5 h-5 fill-current" />
                <span>Cotiza tu Flete por WhatsApp</span>
              </a>

              <a
                href="#cotizador"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl dark:bg-industrial-800/90 dark:hover:bg-industrial-700 bg-white hover:bg-slate-100 dark:text-white text-slate-800 font-medium text-base border dark:border-industrial-700 border-slate-300 shadow-sm transition-all duration-200 hover:border-amber-accent/50"
              >
                <span>Formulario de cotización</span>
                <ArrowRight className="w-4 h-4 text-amber-accent" />
              </a>
            </div>

            {/* Trust note */}
            <div className="flex items-center gap-3 pt-2 text-xs dark:text-slate-400 text-slate-500">
              <MapPin className="w-4 h-4 text-amber-accent shrink-0" />
              <span>Base operativa en <strong>Perú 0926, La Cisterna</strong> (Conexión directa Ruta 5 y Vespucio)</span>
            </div>
          </div>

          {/* Right Column: Hero Visual Card with Mockup / Image */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden border dark:border-industrial-700 border-slate-200 dark:bg-industrial-900 bg-white shadow-2xl group">
              
              {/* Image banner */}
              <div className="relative aspect-[4/3] overflow-hidden bg-industrial-950">
                <img
                  src="/hero-dark.jpg"
                  alt="Camión International 9200 Transportes Itineris SpA"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 opacity-90"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t dark:from-industrial-900 from-white/20 via-transparent to-transparent"></div>
                
                {/* Status chip */}
                <div className="absolute top-4 right-4 bg-industrial-950/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-amber-accent/40 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
                  <span className="text-xs font-semibold text-white">Flota Disponible</span>
                </div>
              </div>

              {/* Technical summary under image */}
              <div className="p-5 space-y-3 dark:bg-industrial-900/90 bg-white">
                <div className="flex items-center justify-between pb-3 border-b dark:border-industrial-800 border-slate-200">
                  <div>
                    <h3 className="font-heading text-lg font-bold dark:text-white text-slate-900">International 9200</h3>
                    <p className="text-xs dark:text-slate-400 text-slate-500">Tractocamión con Rampla Plana & Piñas</p>
                  </div>
                  <div className="text-right">
                    <span className="inline-block px-2 py-0.5 rounded text-xs font-mono font-bold bg-amber-accent/20 text-amber-dark dark:text-amber-accent border border-amber-accent/30">
                      Año 2011
                    </span>
                    <p className="text-[10px] dark:text-slate-400 text-slate-500 mt-0.5">Hasta 28 Toneladas</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="dark:bg-industrial-800/60 bg-slate-100 p-2.5 rounded-lg border dark:border-industrial-700/60 border-slate-200">
                    <span className="dark:text-slate-400 text-slate-500 block text-[10px] uppercase">RUT Empresa</span>
                    <strong className="dark:text-slate-200 text-slate-800 font-mono">77.804.471-4</strong>
                  </div>
                  <div className="dark:bg-industrial-800/60 bg-slate-100 p-2.5 rounded-lg border dark:border-industrial-700/60 border-slate-200">
                    <span className="dark:text-slate-400 text-slate-500 block text-[10px] uppercase">Comuna Base</span>
                    <strong className="dark:text-slate-200 text-slate-800">La Cisterna, RM</strong>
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
