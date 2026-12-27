import { COMPANY_DATA } from '../data/companyData';
import { QuoteFormData } from '../types';

/**
 * Builds a structured Chilean-Spanish quote summary message reusable across WhatsApp, email, and clipboard.
 */
export function buildQuoteMessage(formData?: Partial<QuoteFormData>, useMarkdown = true): string {
  const b = (text: string) => (useMarkdown ? `*${text}*` : text);
  let message = `Hola Transportes Itineris, me comunico a través de su sitio web para consultar por un servicio de flete.\n\n`;

  if (formData && Object.values(formData).some(Boolean)) {
    if (formData.name) message += `• ${b('Nombre / Empresa:')} ${formData.name}\n`;
    if (formData.cargoType) message += `• ${b('Tipo de Carga:')} ${formData.cargoType}\n`;
    if (formData.origin) message += `• ${b('Origen:')} ${formData.origin}\n`;
    if (formData.destination) message += `• ${b('Destino:')} ${formData.destination}\n`;
    if (formData.estimatedWeight) message += `• ${b('Peso/Volumen estimado:')} ${formData.estimatedWeight}\n`;
    if (formData.urgency === 'express') message += `• ${b('Prioridad:')} Urgente / Despacho inmediato\n`;
    if (formData.details) message += `• ${b('Detalles adicionales:')} ${formData.details}\n`;
  } else {
    message += `Quisiera cotizar el transporte de una carga. ¿Podrían indicarme disponibilidad y tarifas? Gracias.`;
  }

  return message.trim();
}

/**
 * Generates a prefilled WhatsApp link with a professional Chilean-Spanish inquiry message.
 */
export function generateWhatsAppLink(formData?: Partial<QuoteFormData>): string {
  const phone = COMPANY_DATA.contact.whatsappNumber;
  const encodedMessage = encodeURIComponent(buildQuoteMessage(formData, true));
  return `https://wa.me/${phone}?text=${encodedMessage}`;
}

/**
 * Generates a prefilled mailto link as corporate backup when WhatsApp Web is unavailable.
 */
export function generateMailtoLink(formData?: Partial<QuoteFormData>): string {
  const email = COMPANY_DATA.contact.email;
  const cargo = formData?.cargoType ? ` - ${formData.cargoType}` : '';
  const route =
    formData?.origin && formData?.destination
      ? ` (${formData.origin} a ${formData.destination})`
      : '';
  const subject = `Cotización de Flete${cargo}${route}`;
  const body = buildQuoteMessage(formData, false);
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function formatRut(rut: string): string {
  return rut.replace(/^(\d{1,2})(\d{3})(\d{3})([\dkK])$/, '$1.$2.$3-$4');
}
