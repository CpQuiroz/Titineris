import React from 'react';
import { ShieldAlert, Clock, FileCheck2, Radio } from 'lucide-react';
import { COMPANY_DATA } from '../data/companyData';

export const TrustBar: React.FC = () => {
  const highlights = [
    {
      icon: Clock,
      title: "Puntualidad en Faena",
      desc: "Cumplimiento estricto de horarios de carguío y descarga programada."
    },
    {
      icon: FileCheck2,
      title: "Facturación Formal",
      desc: `RUT ${COMPANY_DATA.rut} para empresas, contratistas y particulares.`
    },
    {
      icon: Radio,
      title: "Comunicación Directa",
      desc: "Contacto telefónico y WhatsApp permanente con el conductor en ruta."
    },
    {
      icon: ShieldAlert,
      title: "Carga Protegida",
      desc: "Amarres normados, cadenas de alta tracción y encarpado seguro."
    }
  ];

  return (
    <section className="border-y border-industrial-800 bg-industrial-900/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="flex items-start gap-4 p-3 rounded-xl bg-industrial-950/40 border border-industrial-800/60 hover:border-amber-accent/40 transition-colors">
                <div className="p-2.5 rounded-lg bg-industrial-800 text-amber-accent shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-heading text-base font-semibold text-white tracking-wide">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
