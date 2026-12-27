import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ArrowRight } from 'lucide-react';
import { FAQ_ITEMS } from '../data/companyData';
import { generateWhatsAppLink } from '../utils/whatsapp';
import { trackEvent } from '../utils/analytics';

export const FAQ: React.FC = () => {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0]?.id || '');

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  return (
    <section
      id="preguntas"
      className="py-20 bg-white dark:bg-industrial-900 border-t border-slate-200 dark:border-industrial-800 transition-colors duration-200"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-industrial-800 text-blue-900 dark:text-amber-accent text-xs font-bold uppercase tracking-wider border border-blue-100 dark:border-industrial-700">
            <HelpCircle className="w-4 h-4" />
            <span>PREGUNTAS FRECUENTES</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-black text-slate-900 dark:text-white uppercase tracking-tight">
            Dudas Comunes Antes de <span className="text-blue-900 dark:text-amber-accent">Coordinar tu Flete</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Respuestas claras sobre documentación, seguros, facturación y maniobras de carga para empresas y proyectos en Chile.
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-3">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`rounded-2xl border transition-all duration-200 ${
                  isOpen
                    ? 'bg-slate-50 dark:bg-industrial-950 border-blue-900/30 dark:border-amber-accent/60 shadow-md'
                    : 'bg-slate-50/70 dark:bg-industrial-950/60 border-slate-200 dark:border-industrial-800 hover:border-slate-300 dark:hover:border-industrial-700'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  className="w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4"
                >
                  <span className="font-heading text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 text-blue-900 dark:text-amber-accent transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div
                    id={`faq-panel-${item.id}`}
                    className="px-5 sm:px-6 pb-5 pt-0 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-200/70 dark:border-industrial-800/80"
                  >
                    <p className="pt-3.5">{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Soft CTA */}
        <div className="mt-10 text-center flex flex-col sm:flex-row items-center justify-center gap-3 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          <span>¿Tienes un requerimiento especial de carga o faena?</span>
          <div className="flex items-center gap-4">
            <a
              href="#cotizador"
              className="font-bold text-blue-900 dark:text-amber-accent hover:underline inline-flex items-center gap-1"
            >
              <span>Ir al cotizador</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
            <span className="text-slate-300 dark:text-industrial-700">|</span>
            <a
              href={generateWhatsAppLink({ details: 'Tengo una consulta antes de cotizar un flete' })}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('click_whatsapp', { location: 'faq' })}
              className="font-bold text-emerald-700 dark:text-whatsapp-green hover:underline"
            >
              Preguntar por WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
