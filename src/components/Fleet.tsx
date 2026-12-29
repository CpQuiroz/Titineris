import React, { useState } from 'react';
import { COMPANY_DATA, BROCHURE_URL } from '../data/companyData';
import { generateWhatsAppLink } from '../utils/whatsapp';
import { trackEvent } from '../utils/analytics';
import { asset } from '../utils/assets';

const FLEET_PHOTOS = [
  {
    src: '/real-truck-anden-der.webp',
    title: 'Unidad propia en andén logístico',
    subtitle: 'Tractocamión International 9200i y rampla plana roja posicionados en centro de distribución.',
    alt: 'Tractocamión International 9200i de perfil derecho en andenes logísticos',
  },
  {
    src: '/real-truck-carretes-cable.webp',
    title: 'Carretes industriales con cadenas',
    subtitle: 'Cinco bobinas de cable pesado aseguradas con cadenas y fajas de alta tracción.',
    alt: 'Rampla plana cargada con cinco carretes de cable industrial trincados con cadenas',
  },
  {
    src: '/real-truck-izaje-faena.webp',
    title: 'Izaje y trincaje en terreno',
    subtitle: 'Maniobra de carga con grúa y sujeción con fajas sobre rampla plana propia.',
    alt: 'Maniobra de izaje y trincaje en terreno sobre rampla plana International 9200i',
  },
  {
    src: '/real-truck-ferroviario-grua.webp',
    title: 'Faena ferroviaria con grúa',
    subtitle: 'Carguío de durmientes de hormigón coordinado directamente con grúa articulada.',
    alt: 'Carguío con grúa articulada en faena ferroviaria',
  },
  {
    src: '/real-truck-fardos-campo.webp',
    title: 'Carga encarpada en campo abierto',
    subtitle: 'Retiro directo desde predio con carga completa protegida con carpa impermeable.',
    alt: 'Tractocamión International 9200i con carga completa de fardos y carpa azul en campo',
  },
  {
    src: '/real-truck-bins-campo.webp',
    title: 'Carga agroindustrial y bins',
    subtitle: 'Rampla plana cargada a capacidad completa con retiro directo en campo.',
    alt: 'Rampla plana cargada con bins en predio agrícola',
  },
  {
    src: '/real-truck-anden-izq.webp',
    title: 'Rampla plana en andén de carga',
    subtitle: 'Listo para despacho rápido desde parques logísticos y bodegas.',
    alt: 'Tractocamión International 9200i perfil izquierdo frente a andenes 7, 8 y 9',
  },
  {
    src: '/real-truck-bins-perfil.webp',
    title: 'International 9200i en ruta',
    subtitle: 'Tractocamión propio operando en caminos rurales e interurbanos.',
    alt: 'Tractocamión International 9200i de perfil en ruta rural',
  },
];

export const Fleet: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = FLEET_PHOTOS[activeIndex];

  return (
    <section id="flota" className="section section--sheet">
      <div className="container">
        <div className="section-head--stack">
          <div className="section-accent-rule" aria-hidden="true" />
          <h2>Flota propia en terreno</h2>
          <p className="section-lead">
            Fotografías reales de nuestras unidades operando en andenes logísticos, carretes industriales, faena ferroviaria y campo.
          </p>
        </div>

        <div className="fleet-grid">
          <div className="fleet-gallery">
            <div className="fleet-lead-photo">
              <div className="fleet-lead-img-wrap">
                <img
                  src={asset(current.src)}
                  alt={current.alt}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="fleet-lead-caption">
                <div>
                  <div className="fleet-lead-title">{current.title}</div>
                  <div className="fleet-lead-sub">{current.subtitle}</div>
                </div>
                <span className="num corridor-dist">
                  Foto {activeIndex + 1} / {FLEET_PHOTOS.length}
                </span>
              </div>
            </div>

            {FLEET_PHOTOS.map((photo, idx) => (
              <button
                key={photo.src}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Ver foto: ${photo.title}`}
                aria-pressed={activeIndex === idx}
                className={`fleet-thumb-btn ${
                  activeIndex === idx ? 'fleet-thumb-btn--active' : ''
                }`}
              >
                <img src={asset(photo.src)} alt={photo.title} loading="lazy" decoding="async" />
              </button>
            ))}
          </div>

          <aside className="spec-sheet">
            <h3>Ficha técnica de flota</h3>
            <table className="spec-table">
              <tbody>
                <tr>
                  <th>Tractocamión</th>
                  <td>
                    {COMPANY_DATA.fleet.brand} {COMPANY_DATA.fleet.model}
                  </td>
                </tr>
                <tr>
                  <th>Motorización</th>
                  <td>{COMPANY_DATA.fleet.engine}</td>
                </tr>
                <tr>
                  <th>Capacidad útil</th>
                  <td className="num spec-highlight">Hasta 28 ton</td>
                </tr>
                <tr>
                  <th>Semirremolque</th>
                  <td>Rampla plana multipropósito</td>
                </tr>
                <tr>
                  <th>Trincaje</th>
                  <td>Cadenas G70 y fajas certificadas</td>
                </tr>
                <tr>
                  <th>Contenedores</th>
                  <td className="num">Twist-lock 20' / 40'</td>
                </tr>
                <tr>
                  <th>Conductores</th>
                  <td>Licencia profesional A5 al día</td>
                </tr>
                <tr>
                  <th>Documentación</th>
                  <td>
                    <span className="status-chip status-chip--green">Seguros y PRT vigentes</span>
                  </td>
                </tr>
              </tbody>
            </table>

            <div className="spec-actions">
              <a
                href={generateWhatsAppLink({
                  details: 'Consulta por disponibilidad de flota de carga pesada desde Catemito',
                })}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('click_whatsapp', { location: 'fleet' })}
                className="btn btn--primary btn--full"
              >
                Consultar disponibilidad
              </a>
              <a
                href={asset(BROCHURE_URL)}
                download="Brochure_Transportes_Itineris_SpA.pdf"
                onClick={() => trackEvent('download_brochure', { location: 'fleet' })}
                className="btn btn--full"
              >
                Descargar brochure PDF
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};
