import React from 'react';
import { COMPANY_DATA } from '../data/companyData';

export const TrustBar: React.FC = () => {
  const metrics = [
    {
      value: "28",
      unit: "Ton",
      prefix: "Hasta",
      title: "Capacidad por Viaje",
      description: "Plataforma plana heavy-duty reforzada para estructuras largas y pesadas.",
      pattern: "grid"
    },
    {
      value: "100",
      unit: "%",
      prefix: "",
      title: "Amarras Certificadas",
      description: "Cadenas Grado 70, fajas de alta tracción y piñas twist-lock normadas.",
      pattern: "rings"
    },
    {
      value: "24/7",
      unit: "",
      prefix: "Monitoreo",
      title: "Trato Directo y Puntual",
      description: "Comunicación directa por WhatsApp con nuestra coordinación operativa en ruta.",
      pattern: "dots"
    },
    {
      value: "77.8M",
      unit: "",
      prefix: "RUT",
      title: "Facturación Formal",
      description: `RUT ${COMPANY_DATA.rut} para constructoras, maestranzas y faenas.`,
      pattern: "orbit"
    }
  ];

  return (
    <section className="relative -mt-10 sm:-mt-14 z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {metrics.map((metric, idx) => (
          <div
            key={idx}
            className="group relative rounded-2xl bg-white dark:bg-industrial-900 border border-slate-200/80 dark:border-industrial-700/80 p-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 overflow-hidden"
          >
            {/* Background Blueprint/Geometric Artwork (Like Nazar's Cards) */}
            <div className="absolute top-0 right-0 w-36 h-36 opacity-10 dark:opacity-20 pointer-events-none group-hover:scale-110 transition-transform duration-500">
              {metric.pattern === 'grid' && (
                <svg viewBox="0 0 100 100" className="w-full h-full stroke-blue-900 dark:stroke-amber-accent" fill="none">
                  <path d="M10 10 H90 V90 H10 Z M10 30 H90 M10 50 H90 M10 70 H90 M30 10 V90 M50 10 V90 M70 10 V90" strokeWidth="1" />
                </svg>
              )}
              {metric.pattern === 'rings' && (
                <svg viewBox="0 0 100 100" className="w-full h-full stroke-blue-900 dark:stroke-amber-accent" fill="none">
                  <circle cx="50" cy="50" r="40" strokeWidth="1" />
                  <circle cx="50" cy="50" r="28" strokeWidth="1" strokeDasharray="3 3" />
                  <circle cx="50" cy="50" r="16" strokeWidth="1" />
                </svg>
              )}
              {metric.pattern === 'dots' && (
                <svg viewBox="0 0 100 100" className="w-full h-full fill-blue-900 dark:fill-amber-accent">
                  {[20, 40, 60, 80].map((x) =>
                    [20, 40, 60, 80].map((y) => (
                      <circle key={`${x}-${y}`} cx={x} cy={y} r="2.5" />
                    ))
                  )}
                </svg>
              )}
              {metric.pattern === 'orbit' && (
                <svg viewBox="0 0 100 100" className="w-full h-full stroke-blue-900 dark:stroke-amber-accent" fill="none">
                  <ellipse cx="50" cy="50" rx="42" ry="18" strokeWidth="1" transform="rotate(-30 50 50)" />
                  <ellipse cx="50" cy="50" rx="42" ry="18" strokeWidth="1" transform="rotate(30 50 50)" />
                </svg>
              )}
            </div>

            {/* Metric Content */}
            <div className="relative z-10 space-y-2">
              {metric.prefix && (
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-orange-600 dark:text-amber-accent block">
                  {metric.prefix}
                </span>
              )}

              <div className="flex items-baseline gap-1">
                <span className="font-heading text-4xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
                  {metric.value}
                </span>
                {metric.unit && (
                  <span className="font-heading text-2xl font-bold text-blue-900 dark:text-amber-accent">
                    {metric.unit}
                  </span>
                )}
              </div>

              <h3 className="font-heading text-base font-bold text-slate-900 dark:text-slate-100 pt-1">
                {metric.title}
              </h3>

              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {metric.description}
              </p>
            </div>

            {/* Bottom accent border line on hover */}
            <div className="absolute bottom-0 inset-x-0 h-1 bg-gradient-to-r from-blue-900 via-amber-accent to-orange-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
        ))}
      </div>
    </section>
  );
};
