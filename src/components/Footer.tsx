import React from 'react';
import { COMPANY_DATA, BROCHURE_URL } from '../data/companyData';
import { trackEvent } from '../utils/analytics';
import { asset } from '../utils/assets';
import { BrandMark } from './BrandMark';

export const Footer: React.FC = () => {
  return (
    <footer id="contacto" className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-brand">
              <BrandMark />
              <span className="footer-brand-word">Itineris</span>
            </div>
            <p className="footer-copy">
              Transporte de carga pesada por carretera con salidas desde {COMPANY_DATA.operationsBase.sector}, {COMPANY_DATA.operationsBase.commune} hacia todo Chile. Oficina comercial en {COMPANY_DATA.address.commune}.
            </p>
          </div>

          <div>
            <div className="footer-head">Servicios</div>
            <ul className="footer-list">
              <li><a href="#servicios">Estructuras metálicas y vigas</a></li>
              <li><a href="#servicios">Contenedores 20' y 40'</a></li>
              <li><a href="#servicios">Cargas generales y bins</a></li>
              <li><a href="#flota">Flota propia 28 ton</a></li>
            </ul>
          </div>

          <div>
            <div className="footer-head">Contacto</div>
            <ul className="footer-list">
              <li>Salidas: {COMPANY_DATA.operationsBase.sector}, {COMPANY_DATA.operationsBase.commune}</li>
              <li>Oficina: {COMPANY_DATA.address.street}, {COMPANY_DATA.address.commune}</li>
              <li>
                <a href={`mailto:${COMPANY_DATA.contact.email}`}>
                  {COMPANY_DATA.contact.email}
                </a>
              </li>
              <li className="num">RUT {COMPANY_DATA.rut}</li>
            </ul>
          </div>

          <div>
            <div className="footer-head">Recursos</div>
            <ul className="footer-list">
              <li><a href="#cotizador">Cotizador directo</a></li>
              <li>
                <a
                  href={asset(BROCHURE_URL)}
                  download="Brochure_Transportes_Itineris_SpA.pdf"
                  onClick={() => trackEvent('download_brochure', { location: 'footer' })}
                >
                  Brochure corporativo PDF
                </a>
              </li>
              <li>
                <a
                  href={COMPANY_DATA.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href={COMPANY_DATA.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Facebook
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {COMPANY_DATA.legalName}. Todos los derechos reservados.</span>
          <span>Desarrollo web por EstratosTech</span>
        </div>
      </div>
    </footer>
  );
};
