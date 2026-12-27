
export const WHATSAPP_NUMBER = "27604127195";

const DEFAULT_MESSAGE =
  "Hi Inkify Digital Solutions! I'd like to get a quote for custom printing.";

export function getWhatsAppUrl(customMessage?: string): string {
  const message = customMessage || DEFAULT_MESSAGE;

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
