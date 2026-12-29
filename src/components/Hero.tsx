import React from 'react';
import { COMPANY_DATA, BROCHURE_URL } from '../data/companyData';
import { generateWhatsAppLink } from '../utils/whatsapp';
import { trackEvent } from '../utils/analytics';
import { asset } from '../utils/assets';

export const Hero: React.FC = () => {
  return (
    <section id="inicio" className="hero">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-copy">
            <h1 className="hero-title">
              Carga pesada directa,{' '}
              <span className="hero-title-accent">sin detener tu faena.</span>
            </h1>
            <p className="hero-lead">
              Ramplas planas de 28 ton desde Catemito a todo Chile.
            </p>

            <div className="hero-actions">
              <a
                href={generateWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('click_whatsapp', { location: 'hero' })}
                className="btn btn--primary"
              >
                Cotizar por WhatsApp
              </a>
              <a
                href={asset(BROCHURE_URL)}
                download="Brochure_Transportes_Itineris_SpA.pdf"
                onClick={() => trackEvent('download_brochure', { location: 'hero' })}
                className="btn"
              >
                Descargar brochure PDF
              </a>
            </div>

            <div className="hero-facts">
              <div>
                <span className="hero-fact-label">Salidas de flota</span>
                <span className="hero-fact-val">
                  {COMPANY_DATA.operationsBase.sector}, {COMPANY_DATA.operationsBase.commune}
                </span>
              </div>
              <div>
                <span className="hero-fact-label">Oficina comercial</span>
                <span className="hero-fact-val">
                  {COMPANY_DATA.address.street}, {COMPANY_DATA.address.commune}
                </span>
              </div>
              <div>
                <span className="hero-fact-label">Facturación empresa</span>
                <span className="hero-fact-val num">RUT {COMPANY_DATA.rut}</span>
              </div>
            </div>
          </div>

          <div className="hero-stage">
            <div className="hero-photo-frame">
              <img
                src={asset('/real-truck-carretes-cable.webp')}
                alt="Tractocamión International 9200i de Transportes Itineris cargando cinco carretes industriales trincados con cadenas"
                fetchPriority="high"
                decoding="async"
              />
            </div>

            <aside className="dispatch-bar" aria-label="Ficha rápida de unidad propia">
              <div className="dispatch-bar-grid">
                <div className="dispatch-bar-cell dispatch-bar-head">
                  <span className="dispatch-cell-label">Flota propia</span>
                  <span className="dispatch-cell-value">International 9200i</span>
                </div>
                <div className="dispatch-bar-cell">
                  <span className="dispatch-cell-label">Capacidad</span>
                  <span className="dispatch-cell-value dispatch-cell-value--accent num">28 ton</span>
                </div>
                <div className="dispatch-bar-cell">
                  <span className="dispatch-cell-label">Trincaje</span>
                  <span className="dispatch-cell-value num">Cadenas G70</span>
                </div>
                <div className="dispatch-bar-cell">
                  <span className="dispatch-cell-label">Contenedores</span>
                  <span className="dispatch-cell-value num">20' y 40'</span>
                </div>
                <div className="dispatch-bar-cell">
                  <span className="status-chip status-chip--green">Seguro vigente</span>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
};
