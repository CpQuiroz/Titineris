import React, { useState, useEffect } from 'react';
import { MessageSquare } from 'lucide-react';
import { generateWhatsAppLink } from '../utils/whatsapp';
import { trackEvent } from '../utils/analytics';

export const FloatingWhatsApp: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 240);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <aside
      aria-label="Contacto directo por WhatsApp"
      className={`floating-wa-wrap ${visible ? '' : 'floating-wa-wrap--hidden'}`}
    >
      <a
        href={generateWhatsAppLink()}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent('click_whatsapp', { location: 'floating_button' })}
        aria-label="Abrir chat de WhatsApp para cotizar transporte"
        className="floating-wa"
      >
        <MessageSquare size={24} aria-hidden="true" />
      </a>
    </aside>
  );
};
