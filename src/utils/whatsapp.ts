import { COMPANY_DATA } from '../data/companyData';
import { QuoteFormData } from '../types';

/**
 * Generates a prefilled WhatsApp link with a professional Chilean-Spanish inquiry message.
 */
export function generateWhatsAppLink(formData?: Partial<QuoteFormData>): string {
  const phone = COMPANY_DATA.contact.whatsappNumber;

  let message = `Hola Transportes Itineris, me comunico a través de su sitio web para consultar por un servicio de flete.\n\n`;

  if (formData) {
    if (formData.name) message += `👤 *Nombre:* ${formData.name}\n`;
    if (formData.cargoType) message += `📦 *Tipo de Carga:* ${formData.cargoType}\n`;
    if (formData.origin) message += `📍 *Origen:* ${formData.origin}\n`;
    if (formData.destination) message += `🏁 *Destino:* ${formData.destination}\n`;
    if (formData.estimatedWeight) message += `⚖️ *Peso/Volumen estimado:* ${formData.estimatedWeight}\n`;
    if (formData.urgency === 'express') message += `⚡ *Prioridad:* Urgente / Express\n`;
    if (formData.details) message += `📝 *Detalles adicionales:* ${formData.details}\n`;
  } else {
    message += `Quisiera cotizar el transporte de una carga. ¿Podrían indicarme disponibilidad y tarifas? Gracias.`;
  }

  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${phone}?text=${encodedMessage}`;
}

export function formatRut(rut: string): string {
  return rut.replace(/^(\d{1,2})(\d{3})(\d{3})([\dkK])$/, '$1.$2.$3-$4');
}
