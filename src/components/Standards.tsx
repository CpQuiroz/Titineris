import React from 'react';
import { COMPANY_DATA, BROCHURE_URL } from '../data/companyData';
import { trackEvent } from '../utils/analytics';
import { asset } from '../utils/assets';

export const Standards: React.FC = () => {
  return (
    <section id="estandares" className="section section--light">
      <div className="container">
        <div className="compliance-sheet">
          <div className="compliance-head">
            <h2>Carpeta lista para ingreso a faena</h2>
            <div className="compliance-head-actions">
              <span className="status-chip status-chip--light-green">Documentación al día</span>
              <a
                href={asset(BROCHURE_URL)}
                download="Brochure_Transportes_Itineris_SpA.pdf"
                onClick={() => trackEvent('download_brochure', { location: 'standards' })}
                className="btn btn--sm btn--dark-on-light"
              >
                Descargar brochure PDF
              </a>
            </div>
          </div>

          <div className="compliance-grid">
            <div className="compliance-cell">
              <div className="compliance-title">Cadenas Grado 70</div>
              <p className="compliance-text">
                Amarras y fajas de alta tracción para vigas y estructuras largas de maestranza.
              </p>
              <span className="compliance-foot num">Trincaje normado</span>
            </div>

            <div className="compliance-cell">
              <div className="compliance-title">Seguro de carga</div>
              <p className="compliance-text">
                Póliza activa para transporte industrial, obras civiles y carretera interurbana.
              </p>
              <div className="compliance-foot">
                <span className="status-chip status-chip--light-green">Vigente</span>
              </div>
            </div>

            <div className="compliance-cell">
              <div className="compliance-title">Licencia profesional A5</div>
              <p className="compliance-text">
                Conductores con exámenes ocupacionales de altura y salud al día.
              </p>
              <div className="compliance-foot">
                <span className="status-chip status-chip--light-green">Al día</span>
              </div>
            </div>

            <div className="compliance-cell">
              <div className="compliance-title">Facturación electrónica</div>
              <p className="compliance-text">
                Razón social formal para constructoras, maestranzas y órdenes de compra.
              </p>
              <span className="compliance-foot num">{COMPANY_DATA.rut}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
