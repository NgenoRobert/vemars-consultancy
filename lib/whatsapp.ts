export const WHATSAPP_NUMBER = "254788888496";
export const WHATSAPP_DISPLAY_NUMBER = "+254 788 888 496";

export function getWhatsAppUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
