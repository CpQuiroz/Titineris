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
            <h1 className="hero-title">Carga pesada directa, sin detener tu faena.</h1>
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

            <aside className="dispatch-card" aria-label="Ficha rápida de unidad propia">
              <div className="dispatch-head">
                <div>
                  <span className="dispatch-kind">Flota propia en terreno</span>
                  <div className="dispatch-unit">International 9200i</div>
                </div>
                <span className="dispatch-cap">28 ton</span>
              </div>

              <div className="dispatch-grid">
                <div className="dispatch-cell">
                  <span className="dispatch-cell-label">Semirremolque</span>
                  <span className="dispatch-cell-value">Rampla plana</span>
                </div>
                <div className="dispatch-cell">
                  <span className="dispatch-cell-label">Trincaje</span>
                  <span className="dispatch-cell-value num">Cadenas G70</span>
                </div>
                <div className="dispatch-cell">
                  <span className="dispatch-cell-label">Contenedores</span>
                  <span className="dispatch-cell-value num">20' y 40'</span>
                </div>
                <div className="dispatch-cell">
                  <span className="dispatch-cell-label">Conductores</span>
                  <span className="dispatch-cell-value num">Licencia A5</span>
                </div>
              </div>

              <div className="dispatch-foot">
                <span className="dispatch-note">Salida directa desde Catemito a Ruta 5 Sur</span>
                <span className="status-chip status-chip--green">Seguro vigente</span>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
};
