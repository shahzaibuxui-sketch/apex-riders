export const brand = {
  name: "Apex Riders",
  tagline: "Rider gear built for the long haul.",
  description:
    "Leather and textile suits, jackets and gloves made for riders who ask more from their gear.",
  whatsappNumber: "15551234567", // placeholder — replace with real number (no + or spaces)
  email: "hello@apexriders.example",
  address: "Unit 4, Industrial Park Road, Sample City, SC 00000",
  social: {
    instagram: "https://instagram.com/apexriders",
    facebook: "https://facebook.com/apexriders",
  },
} as const;

// Formspree endpoint placeholder
export const FORM_ENDPOINT = "https://formspree.io/f/your-form-id";

// Helper to build a WhatsApp link with a pre-filled message
export function whatsappLink(message: string): string {
  return `https://wa.me/${brand.whatsappNumber}?text=${encodeURIComponent(message)}`;
}