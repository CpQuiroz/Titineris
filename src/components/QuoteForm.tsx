import React, { useState } from 'react';
import { MessageSquare, Calculator, Info, Mail, Copy, Check } from 'lucide-react';
import { QuoteFormData } from '../types';
import { buildQuoteMessage, generateMailtoLink, generateWhatsAppLink } from '../utils/whatsapp';
import { trackEvent } from '../utils/analytics';

export const QuoteForm: React.FC = () => {
  const [formData, setFormData] = useState<QuoteFormData>({
    name: '',
    cargoType: 'Estructuras Metálicas & Vigas',
    origin: 'La Cisterna / Santiago',
    destination: '',
    estimatedWeight: '',
    urgency: 'normal',
    details: ''
  });
  const [copied, setCopied] = useState(false);

  const cargoOptions = [
    'Estructuras Metálicas & Vigas',
    'Transporte de Contenedores',
    'Cargas Generales & Pallets',
    'Materiales de Construcción',
    'Otro tipo de carga pesada'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    trackEvent('submit_quote_whatsapp', { cargo_type: formData.cargoType, urgency: formData.urgency });
    const link = generateWhatsAppLink(formData);
    window.open(link, '_blank', 'noopener,noreferrer');
  };

  const handleEmailBackup = () => {
    trackEvent('submit_quote_email', { cargo_type: formData.cargoType, urgency: formData.urgency });
    window.location.href = generateMailtoLink(formData);
  };

  const handleCopySummary = async () => {
    const summary = buildQuoteMessage(formData, false);
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      trackEvent('copy_quote_summary', { cargo_type: formData.cargoType });
      setTimeout(() => setCopied(false), 2500);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = summary;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <section id="cotizador" className="py-24 dark:bg-industrial-950 bg-slate-50 relative border-t dark:border-industrial-800 border-slate-200 transition-colors duration-200">
      
      {/* Decorative ambient gradient */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-96 bg-amber-accent/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full dark:bg-industrial-800 bg-amber-500/10 text-amber-600 dark:text-amber-accent text-xs font-semibold">
            <Calculator className="w-4 h-4" />
            <span>COTIZACIÓN INMEDIATA</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold dark:text-white text-slate-900">
            Cotiza tu Transporte en Minutos
          </h2>
          <p className="text-sm sm:text-base dark:text-slate-300 text-slate-600">
            Ingresa los datos básicos de tu traslado. Al presionar cotizar, se generará el mensaje listo para enviar directamente a nuestro <strong>WhatsApp Business</strong>.
          </p>
        </div>

        {/* Card Form */}
        <div className="rounded-3xl dark:bg-industrial-900 bg-white border dark:border-industrial-800 border-slate-200 shadow-2xl p-6 sm:p-10 relative">
          
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Cargo Type Selection Pills */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider dark:text-slate-300 text-slate-700 mb-2">
                1. ¿Qué tipo de carga necesitas transportar?
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {cargoOptions.map((opt) => (
                  <button
                    type="button"
                    key={opt}
                    onClick={() => setFormData({ ...formData, cargoType: opt })}
                    className={`px-3.5 py-2.5 rounded-xl text-xs font-medium text-left border transition-all ${
                      formData.cargoType === opt
                        ? 'bg-amber-accent/20 border-amber-accent text-amber-dark dark:text-white font-semibold'
                        : 'dark:bg-industrial-950 bg-slate-50 dark:border-industrial-800 border-slate-200 dark:text-slate-300 text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            {/* Name and Origin / Destination */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider dark:text-slate-300 text-slate-700 mb-1.5">
                  Tu Nombre o Empresa
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ej: Maestranza / Juan Pérez"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl dark:bg-industrial-950 bg-slate-50 border dark:border-industrial-800 border-slate-300 dark:text-white text-slate-900 placeholder-slate-400 dark:placeholder-slate-500 text-sm focus:outline-none focus:border-amber-accent transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider dark:text-slate-300 text-slate-700 mb-1.5">
                  Peso o Volumen Estimado
                </label>
                <input
                  type="text"
                  placeholder="Ej: 15 Ton / Contenedor 20ft"
                  value={formData.estimatedWeight}
                  onChange={(e) => setFormData({ ...formData, estimatedWeight: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl dark:bg-industrial-950 bg-slate-50 border dark:border-industrial-800 border-slate-300 dark:text-white text-slate-900 placeholder-slate-400 dark:placeholder-slate-500 text-sm focus:outline-none focus:border-amber-accent transition-colors"
                />
              </div>
            </div>

            {/* Route Points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider dark:text-slate-300 text-slate-700 mb-1.5">
                  Punto de Retiro / Origen
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ej: La Cisterna / San Antonio"
                  value={formData.origin}
                  onChange={(e) => setFormData({ ...formData, origin: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl dark:bg-industrial-950 bg-slate-50 border dark:border-industrial-800 border-slate-300 dark:text-white text-slate-900 placeholder-slate-400 dark:placeholder-slate-500 text-sm focus:outline-none focus:border-amber-accent transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider dark:text-slate-300 text-slate-700 mb-1.5">
                  Punto de Entrega / Destino
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ej: Rancagua / Copiapó"
                  value={formData.destination}
                  onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl dark:bg-industrial-950 bg-slate-50 border dark:border-industrial-800 border-slate-300 dark:text-white text-slate-900 placeholder-slate-400 dark:placeholder-slate-500 text-sm focus:outline-none focus:border-amber-accent transition-colors"
                />
              </div>
            </div>

            {/* Additional details */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider dark:text-slate-300 text-slate-700 mb-1.5">
                Detalles Adicionales (Fecha deseada, si requiere grúa en faena, dimensiones especiales)
              </label>
              <textarea
                rows={2}
                placeholder="Indícanos fechas estimadas de retiro, si es viga de más de 12 metros, etc."
                value={formData.details}
                onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                className="w-full px-4 py-3 rounded-xl dark:bg-industrial-950 bg-slate-50 border dark:border-industrial-800 border-slate-300 dark:text-white text-slate-900 placeholder-slate-400 dark:placeholder-slate-500 text-sm focus:outline-none focus:border-amber-accent transition-colors resize-none"
              ></textarea>
            </div>

            {/* Urgency option */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs dark:text-slate-300 text-slate-700">
              <span className="font-semibold uppercase tracking-wider">Urgencia:</span>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="urgency"
                  checked={formData.urgency === 'normal'}
                  onChange={() => setFormData({ ...formData, urgency: 'normal' })}
                  className="accent-amber-accent"
                />
                <span>Normal (Programado)</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="urgency"
                  checked={formData.urgency === 'express'}
                  onChange={() => setFormData({ ...formData, urgency: 'express' })}
                  className="accent-amber-accent"
                />
                <span className="text-amber-dark dark:text-amber-accent font-semibold">Urgente / Despacho Inmediato</span>
              </label>
            </div>

            {/* Submit CTA + Corporate Backup Options */}
            <div className="pt-2 space-y-3">
              <button
                type="submit"
                className="w-full py-4 px-4 rounded-xl bg-whatsapp-green hover:bg-whatsapp-hover text-industrial-950 font-bold text-sm sm:text-base flex items-center justify-center gap-3 transition-all duration-200 shadow-xl hover:shadow-whatsapp-green/20 hover:scale-[1.01]"
              >
                <MessageSquare className="w-5 h-5 fill-current" />
                <span>Enviar Cotización a WhatsApp</span>
              </button>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={handleEmailBackup}
                  className="py-2.5 px-4 rounded-xl dark:bg-industrial-950 bg-slate-100 hover:bg-slate-200 dark:hover:bg-industrial-800 border dark:border-industrial-700 border-slate-300 dark:text-slate-200 text-slate-800 font-semibold text-xs flex items-center justify-center gap-2 transition-colors"
                >
                  <Mail className="w-4 h-4 text-orange-600 dark:text-amber-accent" />
                  <span>Enviar por Correo</span>
                </button>
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="py-2.5 px-4 rounded-xl dark:bg-industrial-950 bg-slate-100 hover:bg-slate-200 dark:hover:bg-industrial-800 border dark:border-industrial-700 border-slate-300 dark:text-slate-200 text-slate-800 font-semibold text-xs flex items-center justify-center gap-2 transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                      <span className="text-emerald-700 dark:text-emerald-400">¡Resumen copiado!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-blue-900 dark:text-amber-accent" />
                      <span>Copiar Resumen</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Notice */}
            <div className="flex items-center justify-center gap-2 text-xs dark:text-slate-400 text-slate-500 text-center">
              <Info className="w-4 h-4 text-slate-400 shrink-0" />
              <span>Respuesta habitual en menos de 30 minutos en horario laboral. Trato directo con Transportes Itineris SpA.</span>
            </div>

          </form>

        </div>

      </div>
    </section>
  );
};
