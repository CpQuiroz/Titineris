import React from 'react';
import { ShieldCheck, Award, FileText, CheckCircle2, Calculator, ArrowRight, UserCheck, FileDown } from 'lucide-react';
import { COMPANY_DATA, BROCHURE_URL } from '../data/companyData';
import { generateWhatsAppLink } from '../utils/whatsapp';
import { trackEvent } from '../utils/analytics';
import { asset } from '../utils/assets';

export const Standards: React.FC = () => {
  const standards = [
    {
      title: "Cadenas Grado 70 Certificadas",
      subtitle: "Amarras y fajas de alta tracción para vigas y estructuras pesadas.",
      icon: Award
    },
    {
      title: "Seguro de Carga Vigente",
      subtitle: "Póliza activa para transporte industrial, faenas y carretera.",
      icon: ShieldCheck
    },
    {
      title: "Conductores Profesionales A5",
      subtitle: "Licencia profesional, exámenes de altura y salud ocupacional al día.",
      icon: UserCheck
    },
    {
      title: "Facturación Formal Inmediata",
      subtitle: `RUT ${COMPANY_DATA.rut} para constructoras, minería y particulares.`,
      icon: FileText
    }
  ];

  const teamPillars = [
    {
      number: "01",
      title: "Conductores Profesionales A5",
      desc: "Conductores con amplia trayectoria en rutas interurbanas de Chile, capacitados en conducción defensiva y respeto estricto de itinerarios de faena.",
      tag: "Experiencia en Ruta",
      image: "/truck-driver-team.webp"
    },
    {
      number: "02",
      title: "Estiba & Trincaje Certificado",
      desc: "Sujeción milimétrica de vigas sobredimensionadas, celosías de maestranza y contenedores mediante piñas twist-lock reglamentarias y cadenas Grado 70.",
      tag: "Seguridad de Carga",
      image: "/real-truck-izaje-faena.webp"
    },
    {
      number: "03",
      title: "Trato Directo & Monitoreo 24/7",
      desc: "Contacto permanente y sin intermediarios entre el mandante y nuestro equipo operativo. Sabes exactamente dónde viaja tu carga en todo momento.",
      tag: "Comunicación Ágil",
      image: "/real-truck-bins-perfil.webp"
    }
  ];

  return (
    <section id="estandares" className="py-20 bg-white dark:bg-industrial-950 border-t border-slate-200 dark:border-industrial-800 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        
        {/* Top: Trust & Standards Bar (Nazar Style: "Estándares que Garantizan Confianza") */}
        <div>
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <span className="text-xs font-mono font-bold text-blue-900 dark:text-amber-accent uppercase tracking-widest block">
              SEGURIDAD & CUMPLIMIENTO REGULATORIO
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-black text-slate-900 dark:text-white uppercase tracking-tight">
              Estándares que <span className="text-blue-900 dark:text-amber-accent">Garantizan Confianza</span>
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Cada viaje se ejecuta bajo protocolos de seguridad industrial que aseguran el cuidado íntegro de su carga e ingreso expedito a faena.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {standards.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-slate-50 dark:bg-industrial-900 border border-slate-200 dark:border-industrial-800 hover:border-amber-accent dark:hover:border-amber-accent/80 transition-all shadow-sm hover:shadow-md space-y-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-900 dark:bg-amber-accent text-white dark:text-industrial-950 flex items-center justify-center font-bold">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-heading text-base font-bold text-slate-900 dark:text-white">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Middle: Nuestra Gente & Pilares Operativos (Nazar Style: 01, 02, 03 cards with photos) */}
        <div>
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <span className="text-xs font-mono font-bold text-blue-900 dark:text-amber-accent uppercase tracking-widest block">
              EQUIPO HUMANO & OPERACIONAL
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-black text-slate-900 dark:text-white uppercase tracking-tight">
              El Respaldo Detrás de <span className="text-blue-900 dark:text-amber-accent">Cada Trayecto</span>
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Operadores y personal comprometidos con la puntualidad, la estiba rigurosa y la atención personalizada a cada cliente.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamPillars.map((pillar, idx) => (
              <div
                key={idx}
                className="group relative rounded-2xl overflow-hidden bg-slate-50 dark:bg-industrial-900 border border-slate-200 dark:border-industrial-800 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between"
              >
                {/* Image Header with Number Tag */}
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-200 dark:bg-industrial-950">
                  <img
                    src={asset(pillar.image)}
                    alt={pillar.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-[1.08] transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                  
                  {/* Big Number (Nazar Style) */}
                  <span className="absolute top-3 left-4 font-heading text-3xl sm:text-4xl font-black text-white/90 drop-shadow">
                    {pillar.number}
                  </span>

                  <span className="absolute bottom-3 left-4 bg-slate-950/80 backdrop-blur-sm text-amber-accent text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded">
                    {pillar.tag}
                  </span>
                </div>

                {/* Content */}
                <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-heading text-xl font-bold text-slate-900 dark:text-white group-hover:text-blue-900 dark:group-hover:text-amber-accent transition-colors">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-200 dark:border-industrial-800 flex items-center gap-2 text-xs font-semibold text-blue-900 dark:text-amber-accent">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>Compromiso de entrega sin contratiempos</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom: Pre-Footer CTA with Full-Width Transport Image Background (Nazar Style: "¿Listo para Mover tu Carga?") */}
        <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-slate-950 text-white border border-slate-800">
          <img
            src={asset('/truck-highway-route.webp')}
            alt="Camión de carga en ruta Transportes Itineris"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover object-center brightness-50"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-slate-950/70" />

          <div className="relative z-10 p-8 sm:p-14 lg:p-16 max-w-4xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-900/60 backdrop-blur-md border border-blue-400/30 text-amber-accent text-xs font-bold uppercase tracking-wider">
              <span>RESPUESTA COMERCIAL DIRECTA</span>
            </div>

            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight uppercase tracking-tight">
              ¿Listo para Mover tu <span className="text-amber-accent">Carga o Estructuras</span>?
            </h2>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              Cotiza directamente con nuestro equipo comercial. Evaluamos cubicación, tipo de amarras y tiempos de ruta para entregarte una propuesta clara y sin sorpresas.
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-4 pt-2">
              <a
                href={generateWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('click_whatsapp', { location: 'standards_cta' })}
                className="group inline-flex items-center justify-between gap-4 px-7 py-4 rounded-full bg-white hover:bg-slate-100 text-slate-950 font-bold text-base transition-all shadow-xl hover:scale-[1.02]"
              >
                <span>Cotizar por WhatsApp</span>
                <div className="w-8 h-8 rounded-full bg-whatsapp-green text-white flex items-center justify-center">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </a>

              <a
                href="#cotizador"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full bg-slate-900/90 hover:bg-slate-800 text-white font-bold text-sm border border-slate-700 backdrop-blur-sm transition-all"
              >
                <Calculator className="w-4 h-4 text-amber-accent" />
                <span>Cotizar en Línea</span>
              </a>

              <a
                href={asset(BROCHURE_URL)}
                download="Brochure_Transportes_Itineris_SpA.pdf"
                onClick={() => trackEvent('download_brochure', { location: 'standards_cta' })}
                className="inline-flex items-center justify-center gap-2 px-5 py-4 rounded-full bg-slate-900/70 hover:bg-slate-800 text-slate-200 font-semibold text-sm border border-slate-700/80 backdrop-blur-sm transition-all"
              >
                <FileDown className="w-4 h-4 text-amber-accent" />
                <span>Brochure PDF</span>
              </a>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-6 text-xs text-slate-400">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                Facturación formal con RUT {COMPANY_DATA.rut}
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                Salidas directas desde La Cisterna
              </span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
