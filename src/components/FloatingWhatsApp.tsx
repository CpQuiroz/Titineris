import React from 'react';
import { MessageSquare } from 'lucide-react';
import { generateWhatsAppLink } from '../utils/whatsapp';

export const FloatingWhatsApp: React.FC = () => {
  return (
    <aside aria-label="Contacto directo por WhatsApp" className="fixed bottom-6 right-6 z-50 group">
      <a
        href={generateWhatsAppLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Abrir chat de WhatsApp para cotizar transporte"
        className="relative flex items-center justify-center w-14 h-14 rounded-full bg-whatsapp-green text-industrial-950 shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300"
      >
        {/* Pulse ring animation */}
        <span className="absolute -inset-1 rounded-full bg-whatsapp-green/40 animate-ping -z-10 pointer-events-none"></span>

        <MessageSquare className="w-7 h-7 fill-current" />
        
        {/* Tooltip on hover */}
        <span className="absolute right-16 top-1/2 -translate-y-1/2 px-3 py-1.5 bg-industrial-900 border border-industrial-700 text-white text-xs font-semibold rounded-lg shadow-xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          ¿Cotizar un flete? ¡Escríbenos!
        </span>
      </a>
    </aside>
  );
};
