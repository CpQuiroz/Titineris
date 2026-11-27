import React from 'react';
import { MessageSquare, Phone, MapPin, CheckCircle2 } from 'lucide-react';
import { COMPANY_DATA } from '../data/companyData';
import { generateWhatsAppLink } from '../utils/whatsapp';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-28 pb-16 overflow-hidden bg-white dark:bg-industrial-950 transition-colors duration-200 border-b border-slate-200 dark:border-industrial-800">
      
      {/* Background Graphic Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] dark:bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-40"></div>
      <div className="absolute top-1/4 -left-48 w-96 h-96 bg-blue-500/10 dark:bg-amber-accent/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Immediate Clarity & High Impact */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Rubro Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-50 dark:bg-industrial-800/80 border border-orange-200 dark:border-amber-accent/40 text-orange-700 dark:text-amber-accent text-xs font-bold tracking-wide uppercase">
              <span className="w-2 h-2 rounded-full bg-orange-600 dark:bg-amber-accent animate-pulse"></span>
              <span>EMPRESA DE TRANSPORTE DE CARGA Y FLETES EN CHILE</span>
            </div>

            {/* Big Headline with 1-Second Clarity */}
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 dark:text-white leading-[1.08] tracking-tight">
              Transporte de <span className="text-blue-900 dark:text-amber-accent">Carga Pesada</span>, Estructuras Metálicas y Contenedores
            </h1>

            {/* Clear Description in Chilean Spanish */}
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
              Fletes directos, seguros y puntuales en carretera. Tractocamión <strong>International 9200</strong> con rampla plana de alta resistencia. Salidas diarias desde nuestra base en <strong>La Cisterna, Santiago</strong> hacia obras y faenas en todo Chile. Facturación inmediata con <strong>RUT empresa (77.804.471-4)</strong>.
            </p>

            {/* 3 Visual Service Cards (What We Move) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-industrial-900 border border-slate-200 dark:border-industrial-800 text-center shadow-sm">
                <span className="text-2xl block mb-1">🏗️</span>
                <strong className="text-xs font-bold text-slate-900 dark:text-white block">Estructuras Metálicas</strong>
                <span className="text-[11px] text-slate-500 dark:text-slate-400">Vigas, perfiles y faenas</span>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-industrial-900 border border-slate-200 dark:border-industrial-800 text-center shadow-sm">
                <span className="text-2xl block mb-1">📦</span>
                <strong className="text-xs font-bold text-slate-900 dark:text-white block">Contenedores</strong>
                <span className="text-[11px] text-slate-500 dark:text-slate-400">20' y 40' pies marítimos</span>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-industrial-900 border border-slate-200 dark:border-industrial-800 text-center shadow-sm">
                <span className="text-2xl block mb-1">⚖️</span>
                <strong className="text-xs font-bold text-slate-900 dark:text-white block">Cargas Generales</strong>
                <span className="text-[11px] text-slate-500 dark:text-slate-400">Hasta 28 Toneladas</span>
              </div>
            </div>

            {/* Value bullets */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              <div className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-amber-accent shrink-0" />
                <span>Trato directo con el transportista</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-amber-accent shrink-0" />
                <span>Amarras y cadenas grado 70 certificadas</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-3">
              <a
                href={generateWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 px-7 py-4 rounded-xl bg-whatsapp-green hover:bg-whatsapp-hover text-white dark:text-industrial-950 font-bold text-base transition-all duration-200 shadow-lg hover:shadow-whatsapp-green/20 hover:scale-[1.02]"
              >
                <MessageSquare className="w-5 h-5 fill-current" />
                <span>Cotizar al WhatsApp ({COMPANY_DATA.contact.phoneDisplay})</span>
              </a>

              <a
                href={`tel:${COMPANY_DATA.contact.phoneRaw}`}
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-blue-900 hover:bg-blue-950 text-white font-bold text-base shadow-md transition-all duration-200 hover:scale-[1.02]"
              >
                <Phone className="w-4 h-4 fill-current" />
                <span>Llamar Directo</span>
              </a>
            </div>

            {/* Base address badge */}
            <div className="flex items-center gap-2 pt-1 text-xs text-slate-500 dark:text-slate-400">
              <MapPin className="w-4 h-4 text-orange-600 dark:text-amber-accent shrink-0" />
              <span>Base central: <strong>{COMPANY_DATA.address.street}, {COMPANY_DATA.address.commune}</strong> (Salida inmediata a Ruta 5 y Vespucio Sur)</span>
            </div>
          </div>

          {/* Right Column: Clear Daylight Truck Photo Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden border border-slate-200 dark:border-industrial-700 bg-white dark:bg-industrial-900 shadow-2xl group">
              
              {/* Image banner */}
              <div className="relative aspect-[4/3] overflow-hidden bg-slate-100 dark:bg-industrial-950">
                <img
                  src="/hero-light.jpg"
                  alt="Camión International 9200 Transportes Itineris SpA"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  loading="eager"
                />
                
                {/* Status chip */}
                <div className="absolute top-4 right-4 bg-emerald-600 text-white px-3 py-1.5 rounded-full shadow-lg flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-white animate-ping"></span>
                  <span className="text-xs font-bold">Unidad Operativa</span>
                </div>
              </div>

              {/* Technical summary under image */}
              <div className="p-5 space-y-3 bg-white dark:bg-industrial-900/90">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-industrial-800">
                  <div>
                    <h3 className="font-heading text-lg font-bold text-slate-900 dark:text-white">International 9200 (Año 2011)</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Tractocamión Heavy-Duty con Rampla Plana</p>
                  </div>
                  <div className="text-right">
                    <span className="inline-block px-2.5 py-1 rounded text-xs font-mono font-bold bg-orange-100 dark:bg-amber-accent/20 text-orange-800 dark:text-amber-accent border border-orange-200 dark:border-amber-accent/30">
                      Hasta 28 Ton
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="bg-slate-50 dark:bg-industrial-800/60 p-2.5 rounded-lg border border-slate-200 dark:border-industrial-700/60">
                    <span className="text-slate-500 dark:text-slate-400 block text-[10px] uppercase font-semibold">RUT Empresa</span>
                    <strong className="text-slate-800 dark:text-slate-200 font-mono">77.804.471-4</strong>
                  </div>
                  <div className="bg-slate-50 dark:bg-industrial-800/60 p-2.5 rounded-lg border border-slate-200 dark:border-industrial-700/60">
                    <span className="text-slate-500 dark:text-slate-400 block text-[10px] uppercase font-semibold">Teléfono Comercial</span>
                    <strong className="text-blue-900 dark:text-amber-accent font-bold">+56 9 9141 5495</strong>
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
