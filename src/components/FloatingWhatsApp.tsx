import React, { useState, useEffect } from 'react';
import { MessageSquare } from 'lucide-react';
import { generateWhatsAppLink } from '../utils/whatsapp';
import { trackEvent } from '../utils/analytics';

export const FloatingWhatsApp: React.FC = () => {
  const [visibleOnMobile, setVisibleOnMobile] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisibleOnMobile(window.scrollY > 220);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <aside
      aria-label="Contacto directo por WhatsApp"
      className={`fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 group transition-all duration-300 ${
        visibleOnMobile
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-4 pointer-events-none sm:opacity-100 sm:translate-y-0 sm:pointer-events-auto'
      }`}
    >
      <a
        href={generateWhatsAppLink()}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent('click_whatsapp', { location: 'floating_button' })}
        aria-label="Abrir chat de WhatsApp para cotizar transporte"
        className="relative flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-whatsapp-green text-industrial-950 shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300"
      >
        {/* Pulse ring animation */}
        <span className="hidden sm:block absolute -inset-1 rounded-full bg-whatsapp-green/25 animate-ping -z-10 pointer-events-none"></span>

        <MessageSquare className="w-6 h-6 sm:w-7 sm:h-7 fill-current" />
        
        {/* Tooltip on hover */}
        <span className="hidden sm:block absolute right-16 top-1/2 -translate-y-1/2 px-3 py-1.5 bg-industrial-900 border border-industrial-700 text-white text-xs font-semibold rounded-lg shadow-xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          ¿Cotizar un flete? ¡Escríbenos!
        </span>
      </a>
    </aside>
  );
};
