import React, { useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import { COMPANY_DATA } from '../data/companyData';
import { QuoteFormData } from '../types';
import { buildQuoteMessage, generateMailtoLink, generateWhatsAppLink } from '../utils/whatsapp';
import { trackEvent } from '../utils/analytics';

const CARGO_OPTIONS = [
  'Estructuras metálicas y vigas',
  'Contenedores 20\' y 40\'',
  'Cargas generales y pallets',
  'Materiales de obra',
  'Otro tipo de carga pesada',
];

export const QuoteForm: React.FC = () => {
  const [formData, setFormData] = useState<QuoteFormData>({
    name: '',
    cargoType: CARGO_OPTIONS[0],
    origin: `${COMPANY_DATA.operationsBase.sector}, ${COMPANY_DATA.operationsBase.commune}`,
    destination: '',
    estimatedWeight: '',
    urgency: 'normal',
    details: '',
  });
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    trackEvent('submit_quote_whatsapp', {
      cargo_type: formData.cargoType,
      urgency: formData.urgency,
    });
    const link = generateWhatsAppLink(formData);
    window.open(link, '_blank', 'noopener,noreferrer');
  };

  const handleEmailBackup = () => {
    trackEvent('submit_quote_email', {
      cargo_type: formData.cargoType,
      urgency: formData.urgency,
    });
    window.location.href = generateMailtoLink(formData);
  };

  const handleCopySummary = async () => {
    const summary = buildQuoteMessage(formData, false);
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      trackEvent('copy_quote_summary', { cargo_type: formData.cargoType });
      setTimeout(() => setCopied(false), 2500);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = summary;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <section id="cotizador" className="section">
      <div className="container">
        <div className="quote-layout">
          <div className="quote-info">
            <h2>Cotiza tu flete en minutos</h2>
            <p>
              Envía origen, destino y tipo de carga. Respondemos con disponibilidad y tarifa directa por WhatsApp Business o correo.
            </p>

            <ul className="quote-facts">
              <li>
                <span>Razón social</span>
                <strong>{COMPANY_DATA.legalName}</strong>
              </li>
              <li>
                <span>RUT</span>
                <strong className="num">{COMPANY_DATA.rut}</strong>
              </li>
              <li>
                <span>Base de salidas</span>
                <strong>
                  {COMPANY_DATA.operationsBase.sector}, {COMPANY_DATA.operationsBase.commune}
                </strong>
              </li>
              <li>
                <span>Oficina comercial</span>
                <strong>
                  {COMPANY_DATA.address.street}, {COMPANY_DATA.address.commune}
                </strong>
              </li>
              <li>
                <span>Correo</span>
                <strong>{COMPANY_DATA.contact.email}</strong>
              </li>
              <li>
                <span>Lunes a viernes</span>
                <strong className="num">08:00 a 19:00</strong>
              </li>
              <li>
                <span>Sábados</span>
                <strong className="num">08:30 a 14:00</strong>
              </li>
            </ul>
          </div>

          <form className="quote-form" onSubmit={handleSubmit}>
            <div>
              <span className="form-label-block">1. Tipo de carga</span>
              <div className="cargo-options">
                {CARGO_OPTIONS.map((opt) => {
                  const active = formData.cargoType === opt;
                  return (
                    <button
                      type="button"
                      key={opt}
                      aria-pressed={active}
                      onClick={() => setFormData({ ...formData, cargoType: opt })}
                      className={`cargo-opt ${active ? 'cargo-opt--active' : ''}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <span className="form-label-block">2. Ruta y volumen</span>
              <div className="fields-grid">
              <div className="field">
                <label htmlFor="quote-name">Nombre o empresa</label>
                <input
                  id="quote-name"
                  type="text"
                  required
                  placeholder="Ej. Maestranza o constructora"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>

              <div className="field">
                <label htmlFor="quote-weight">Peso o volumen estimado</label>
                <input
                  id="quote-weight"
                  type="text"
                  className="num"
                  placeholder="Ej. 18 ton o 40'"
                  value={formData.estimatedWeight}
                  onChange={(e) => setFormData({ ...formData, estimatedWeight: e.target.value })}
                />
              </div>

              <div className="field">
                <label htmlFor="quote-origin">Origen / retiro</label>
                <input
                  id="quote-origin"
                  type="text"
                  required
                  placeholder="Ej. Catemito, San Bernardo"
                  value={formData.origin}
                  onChange={(e) => setFormData({ ...formData, origin: e.target.value })}
                />
              </div>

              <div className="field">
                <label htmlFor="quote-dest">Destino / entrega</label>
                <input
                  id="quote-dest"
                  type="text"
                  required
                  placeholder="Ej. Rancagua o San Antonio"
                  value={formData.destination}
                  onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                />
              </div>

              <div className="field field--full">
                <label htmlFor="quote-details">Fecha y observaciones de carga o grúa</label>
                <textarea
                  id="quote-details"
                  rows={2}
                  placeholder="Largo de piezas, horario de grúa o requisitos de portería."
                  value={formData.details}
                  onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                />
              </div>
            </div>
            </div>

            <div>
              <span className="form-label-block">3. Prioridad del despacho</span>
              <div className="urgency-row">
              <span>Prioridad:</span>
              <label className="urgency-option">
                <input
                  type="radio"
                  name="urgency"
                  checked={formData.urgency === 'normal'}
                  onChange={() => setFormData({ ...formData, urgency: 'normal' })}
                />
                <span>Programado</span>
              </label>
              <label className="urgency-option">
                <input
                  type="radio"
                  name="urgency"
                  checked={formData.urgency === 'express'}
                  onChange={() => setFormData({ ...formData, urgency: 'express' })}
                />
                <span>Urgente / inmediato</span>
              </label>
              </div>
            </div>

            <button type="submit" className="btn btn--primary btn--full">
              Enviar a WhatsApp
            </button>

            <div className="form-backups">
              <button type="button" onClick={handleEmailBackup} className="btn btn--sm">
                <Mail size={15} aria-hidden="true" />
                <span>Enviar por correo</span>
              </button>
              <button type="button" onClick={handleCopySummary} className="btn btn--sm" style={{ whiteSpace: 'nowrap' }}>
                {copied ? (
                  <>
                    <Check size={15} aria-hidden="true" />
                    <span>Resumen copiado</span>
                  </>
                ) : (
                  <>
                    <Copy size={15} aria-hidden="true" />
                    <span>Copiar resumen</span>
                  </>
                )}
              </button>
            </div>

            <p className="form-notice">
              Respuesta habitual en menos de 30 minutos en horario laboral. Trato directo con {COMPANY_DATA.legalName}.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};
