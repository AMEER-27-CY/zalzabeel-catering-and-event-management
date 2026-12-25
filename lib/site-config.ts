const DEFAULT_GOOGLE_MAPS_URL = 'https://maps.app.goo.gl/wcq4VjdkzHBkWZhi8';
const DEFAULT_GOOGLE_MAPS_EMBED_URL =
  'https://www.google.com/maps/embed?origin=mfe&pb=!1m3!2m1!1sZalzabeel+Event+Management+%26+Catering+Services+9.3653015,78.8396428!6i17';

function resolveGoogleMapsEmbedUrl(raw?: string): string {
  const value = raw?.trim();
  if (!value) return DEFAULT_GOOGLE_MAPS_EMBED_URL;
  // Short links and standard /maps/place URLs block iframe embedding (X-Frame-Options: SAMEORIGIN).
  if (value.includes('/maps/embed') || value.includes('output=embed')) {
    return value;
  }
  return DEFAULT_GOOGLE_MAPS_EMBED_URL;
}

export const siteConfig = {
  businessName:
    process.env.NEXT_PUBLIC_BUSINESS_NAME?.trim() || 'ZALZABEEL CATERING & EVENTS',
  founderName: process.env.NEXT_PUBLIC_FOUNDER_NAME?.trim() || 'DR.M.NAVAS MOHAMMED',
  founderTitle: process.env.NEXT_PUBLIC_FOUNDER_TITLE?.trim() || 'Founder & CEO',
  tagline: 'Bespoke Catering & Event Atelier',
  subTagline: 'FOOD · PEOPLE · CELEBRATIONS',
  city: process.env.NEXT_PUBLIC_CITY?.trim() || 'Ramanathapuram,Tamil Nadu- 623504',
  address:
    process.env.NEXT_PUBLIC_ADDRESS?.trim() || 'Chinnakkadai St, Vasantha Nagar.',
  phoneDisplay:
    process.env.NEXT_PUBLIC_PHONE_DISPLAY?.trim() || '+91 94866 12076',
  whatsappNumber: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '919486612076').replace(/\D/g, ''),
  email:
    process.env.NEXT_PUBLIC_EMAIL?.trim() || 'navasmohamed49@gmail.com',
  instagramUrl:
    process.env.NEXT_PUBLIC_INSTAGRAM_URL?.trim() || 'https://www.instagram.com/zalzabeel_events',
  instagramHandle:
    process.env.NEXT_PUBLIC_INSTAGRAM_HANDLE?.trim() || '@zalzabeel_events',
  googleMapsUrl:
    process.env.NEXT_PUBLIC_GOOGLE_MAPS_URL?.trim() || DEFAULT_GOOGLE_MAPS_URL,
  googleMapsEmbedUrl: resolveGoogleMapsEmbedUrl(process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL),
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com',
};

export function getWhatsAppHref(customMessage?: string): string | null {
  if (!siteConfig.whatsappNumber) return null;
  const text =
    customMessage ||
    `Hello ${siteConfig.businessName}, I would like to enquire about catering and event services.`;
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export function getPhoneHref(): string | null {
  const cleaned = siteConfig.phoneDisplay.replace(/[^\d+]/g, '');
  const digits = cleaned.replace(/\D/g, '');
  if (digits.length < 8 || /^(91)?0+$/.test(digits)) return null;
  return `tel:${cleaned}`;
}
