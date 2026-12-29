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
        <div className="section-head--stack">
          <div className="section-accent-rule" aria-hidden="true" />
          <h2>Cuatro servicios en rampla plana</h2>
          <p className="section-lead">
            Traslado directo punto a punto sin transbordos, con documentación al día para ingreso a obra y puerto.
          </p>
        </div>

        <ol className="ruled services-ol">
          {SERVICES.map((service, idx) => {
            const chipClass =
              service.id === 'estructuras-metalicas'
                ? 'status-chip status-chip--accent'
                : service.id === 'logistica-faena'
                  ? 'status-chip status-chip--green'
                  : 'status-chip status-chip--paper';

            return (
              <li key={service.id} className="service-row">
                <span className="service-num">0{idx + 1}</span>
                <div className="service-title-group">
                  <h3 className="service-title">{service.title}</h3>
                  <span className={chipClass} style={{ width: 'fit-content' }}>
                    {service.tag}
                  </span>
                </div>
                <p className="service-desc">{service.shortDesc}</p>
                <div className="service-meta">
                  <span className="num service-cap">{capLabels[service.id] || 'Hasta 28 ton'}</span>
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
                    className="btn btn--sm"
                  >
                    <span>Cotizar</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </a>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};
