import React, { useState } from 'react';
import { MessageSquare, Calculator, Info } from 'lucide-react';
import { QuoteFormData } from '../types';
import { generateWhatsAppLink } from '../utils/whatsapp';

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

  const cargoOptions = [
    'Estructuras Metálicas & Vigas',
    'Transporte de Contenedores',
    'Cargas Generales & Pallets',
    'Materiales de Construcción',
    'Otro tipo de carga pesada'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const link = generateWhatsAppLink(formData);
    window.open(link, '_blank');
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
                  placeholder="Ej: Constructora San Cristóbal / Juan Pérez"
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
                  placeholder="Ej: 15 Toneladas / 2 Contenedores 20ft"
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
                  placeholder="Ej: La Cisterna, Santiago / Puerto San Antonio"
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
                  placeholder="Ej: Rancagua / Faena Minera Copiapó"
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
            <div className="flex items-center gap-6 text-xs dark:text-slate-300 text-slate-700">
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

            {/* Submit CTA */}
            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-whatsapp-green hover:bg-whatsapp-hover text-industrial-950 font-bold text-base flex items-center justify-center gap-3 transition-all duration-200 shadow-xl hover:shadow-whatsapp-green/20 hover:scale-[1.01]"
              >
                <MessageSquare className="w-5 h-5 fill-current" />
                <span>Enviar Cotización a WhatsApp</span>
              </button>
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
