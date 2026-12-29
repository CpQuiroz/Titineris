import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SERVICES } from '../data/companyData';
import { generateWhatsAppLink } from '../utils/whatsapp';
import { trackEvent } from '../utils/analytics';

export const Services: React.FC = () => {
  const capLabels: Record<string, string> = {
    'estructuras-metalicas': 'Hasta 28 ton',
    'contenedores': "20' y 40' pies",
    'cargas-generales': 'Carga completa',
    'logistica-faena': 'RM y regiones',
  };

  return (
    <section id="servicios" className="section">
      <div className="container">
        <div className="section-head">
          <h2>Cuatro servicios en rampla plana</h2>
          <p className="section-lead">
            Traslado directo punto a punto sin transbordos, con documentación al día para ingreso a obra y puerto.
          </p>
        </div>

        <div className="ruled">
          {SERVICES.map((service) => {
            const chipClass =
              service.id === 'estructuras-metalicas'
                ? 'status-chip status-chip--accent'
                : service.id === 'logistica-faena'
                  ? 'status-chip status-chip--green'
                  : 'status-chip status-chip--paper';

            return (
              <div key={service.id} className="service-row">
                <h3 className="service-title">{service.title}</h3>
                <p className="service-desc">{service.shortDesc}</p>
                <div className="service-meta">
                  <span className="num service-cap">{capLabels[service.id] || 'Hasta 28 ton'}</span>
                  <span className={chipClass}>{service.tag}</span>
                  <a
                    href={generateWhatsAppLink({ cargoType: service.title })}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent('click_whatsapp', {
                        location: 'service_card',
                        service: service.id,
                      })
                    }
                    className="inline-link"
                  >
                    <span>Cotizar servicio</span>
                    <ArrowRight size={14} />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
