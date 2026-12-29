import React, { useState } from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { FAQ_ITEMS } from '../data/companyData';
import { generateWhatsAppLink } from '../utils/whatsapp';
import { trackEvent } from '../utils/analytics';

export const FAQ: React.FC = () => {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0]?.id || '');

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  return (
    <section id="preguntas" className="section section--sheet">
      <div className="container">
        <div className="faq-layout">
          <div>
            <h2>Preguntas frecuentes</h2>
            <p className="faq-intro">
              Respuestas directas sobre grúa, seguros, órdenes de compra y seguimiento antes de coordinar un viaje.
            </p>
            <a
              href={generateWhatsAppLink({
                details: 'Tengo una consulta antes de cotizar un flete',
              })}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('click_whatsapp', { location: 'faq' })}
              className="inline-link"
            >
              <span>Hacer otra consulta por WhatsApp</span>
              <ArrowRight size={15} />
            </a>
          </div>

          <div className="faq-list">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id} className={`faq-item ${isOpen ? 'faq-item--open' : ''}`}>
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.id}`}
                    className="faq-trigger"
                  >
                    <span className="faq-q">{item.question}</span>
                    <ChevronDown
                      size={20}
                      className={`faq-icon ${isOpen ? 'faq-icon--open' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div id={`faq-panel-${item.id}`} className="faq-a">
                      <p>{item.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
