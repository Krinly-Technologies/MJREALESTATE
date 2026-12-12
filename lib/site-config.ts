// Central place for values that must come from the owner, not be invented.
// Fill these via environment variables (see .env.local.example) before launch.

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.mjrealestates.example";

// WhatsApp business number in international format, no symbols, e.g. "9198XXXXXXXX".
// Leave the env var unset during development — the WhatsApp button hides itself
// rather than invent a number.
export const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "";

// Tally.so form URL for the enquiry form, e.g. "https://tally.so/r/xxxxxx".
// Leave unset to render the documented placeholder instead of an invented form id.
export const TALLY_FORM_URL = process.env.NEXT_PUBLIC_TALLY_FORM_URL ?? "";

export function buildWhatsAppLink(message: string) {
  const text = encodeURIComponent(message);
  if (!WHATSAPP_NUMBER) return null;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}
