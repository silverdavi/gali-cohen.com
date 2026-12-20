import { site } from '../content';
import type { Workshop } from '../cms/types';

// Workshop signup opens WhatsApp on Gali's number, with a short pre-filled
// Hebrew note. A workshop can supply its own sentence; otherwise the title
// is named in the same shape.
export function workshopWhatsappHref(workshop: Workshop): string {
  const text = workshop.signupText || `היי גלי, מתעניינים ב${workshop.title} ונשמח לפרטים`;
  return `${site.whatsapp}?text=${encodeURIComponent(text)}`;
}
