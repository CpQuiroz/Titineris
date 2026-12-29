import React from 'react';
import { ArrowRight } from 'lucide-react';
import { CLIENTS, COMPANY_DATA } from '../data/companyData';
import { generateWhatsAppLink } from '../utils/whatsapp';
import { trackEvent } from '../utils/analytics';
import { asset } from '../utils/assets';

export const Clients: React.FC = () => {
  const featuredClient = CLIENTS.find((c) => c.featured);
  const otherClients = CLIENTS.filter((c) => !c.featured);

  return (
    <section id="caso" className="section section--light">
      <div className="container" id="clientes">
        <div className="section-head">
          <h2>Operación real en terreno</h2>
          <p className="section-lead">
            Coordinación directa con maestranzas, contratistas y equipos de grúa para no detener cuadrillas de montaje.
          </p>
        </div>

        {featuredClient && (
          <div className="case-split">
            <div className="case-photo">
              <img
                src={asset('/real-truck-ferroviario-grua.webp')}
                alt="Tractocamión International 9200i operando con grúa articulada en faena ferroviaria"
                loading="lazy"
                decoding="async"
              />
            </div>

            <article className="sheet-record">
              <div className="sheet-record-head">
                <div>
                  <h3>{featuredClient.name}</h3>
                  <p className="sheet-record-place">{featuredClient.location}</p>
                </div>
                <span className="status-chip status-chip--light-accent">{featuredClient.tag}</span>
              </div>

              <p className="sheet-record-body">{featuredClient.description}</p>

              {featuredClient.testimonial && (
                <blockquote className="case-quote">“{featuredClient.testimonial}”</blockquote>
              )}

              <ul className="check-list">
                <li>
                  <span>Amarre técnico de vigas y perfiles</span>
                  <span className="num">G70</span>
                </li>
                <li>
                  <span>Coordinación con grúa de carga</span>
                  <span className="status-chip status-chip--light-paper">Directa</span>
                </li>
                <li>
                  <span>Cumplimiento de horario en obra</span>
                  <span className="status-chip status-chip--light-green">Verificado</span>
                </li>
                <li>
                  <span>Facturación electrónica empresa</span>
                  <span className="num">{COMPANY_DATA.rut}</span>
                </li>
              </ul>

              <a
                href={generateWhatsAppLink({ cargoType: 'Estructuras metálicas para maestranza' })}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('click_whatsapp', { location: 'clients' })}
                className="inline-link inline-link--dark"
              >
                <span>Cotizar traslado para maestranza</span>
                <ArrowRight size={15} />
              </a>
            </article>
          </div>
        )}

        <div className="other-clients-grid">
          {otherClients.map((client) => (
            <div key={client.id} className="sector-row">
              <div className="sector-row-top">
                <h3>{client.name}</h3>
                <span className="status-chip status-chip--light-paper">{client.tag}</span>
              </div>
              <p>{client.description}</p>
              <span className="sheet-record-place">{client.location}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
