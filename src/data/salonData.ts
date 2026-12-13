export type ServiceCategory = 'All' | 'Haircuts' | 'Beard & Shave' | 'Skin & Packages';

export interface ServiceItem {
  id: string;
  number: string;
  name: string;
  category: Exclude<ServiceCategory, 'All'>;
  durationMin: number;
  priceInr: number;
  description: string;
}

export interface Barber {
  id: string;
  name: string;
  role: string;
  experience: string;
  specialty: string;
  bio: string;
  monogram: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  spanClass: string;
}

export const SHOP_INFO = {
  name: 'Cut Zone',
  fullTitle: 'Cut Zone Unisex Salon',
  founder: 'Md. Shakeel',
  addressLine1: 'Shop No. D-105, First Floor',
  addressLine2: 'Behind-Looks Neo, Expo Plaza Mall',
  city: 'Greater Noida, Uttar Pradesh',
  hoursShort: 'Open Daily · 10:00 AM – 9:30 PM',
  phones: ['+91 97592 86747', '+91 99992 86747'],
  whatsappNumber: '919759286747',
  email: 'shakeelrais.sr@gmail.com',
  directionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Expo+Plaza+Mall+Greater+Noida',
};

export interface WhatsAppBookingParams {
  serviceName?: string;
  barberName?: string;
  dateLabel?: string;
  time?: string;
  priceInr?: number;
  clientName?: string;
  clientPhone?: string;
  reference?: string;
}

export function buildWhatsAppBookingUrl(params: WhatsAppBookingParams = {}): string {
  const lines: string[] = [
    'Hello Cut Zone! I would like to book an appointment slot:',
  ];

  if (params.reference) lines.push(`• Ref: ${params.reference}`);
  if (params.serviceName) {
    lines.push(
      `• Service: ${params.serviceName}${params.priceInr ? ` (₹${params.priceInr})` : ''}`,
    );
  }
  if (params.barberName) lines.push(`• Stylist: ${params.barberName}`);
  if (params.dateLabel) lines.push(`• Date: ${params.dateLabel}`);
  if (params.time) lines.push(`• Time: ${params.time}`);
  if (params.clientName) lines.push(`• Name: ${params.clientName}`);
  if (params.clientPhone) lines.push(`• Phone: ${params.clientPhone}`);

  if (!params.serviceName && !params.dateLabel) {
    lines.push('Please share available slots for today.');
  }

  const encoded = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${SHOP_INFO.whatsappNumber}?text=${encoded}`;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'classic-haircut',
    number: '01',
    name: 'Classic Scissor Haircut',
    category: 'Haircuts',
    durationMin: 35,
    priceInr: 350,
    description:
      'Tailored consultation, precision scissor work, neck razor finish, and blow-dry styling suited to your head shape.',
  },
  {
    id: 'skin-fade',
    number: '02',
    name: 'Signature Skin Fade',
    category: 'Haircuts',
    durationMin: 45,
    priceInr: 450,
    description:
      'Seamless zero-to-crown foil fade with crisp temple geometry, texture detailing, and matte clay finish.',
  },
  {
    id: 'beard-hot-towel',
    number: '03',
    name: 'Beard Trim & Hot Towel Shave',
    category: 'Beard & Shave',
    durationMin: 30,
    priceInr: 300,
    description:
      'Sculpted beard line-up, eucalyptus steam towel compress, straight-razor cheek detailing, and cedar beard balm.',
  },
  {
    id: 'royal-shave',
    number: '04',
    name: 'Traditional Straight-Razor Shave',
    category: 'Beard & Shave',
    durationMin: 30,
    priceInr: 320,
    description:
      'Three-step hot lather ritual with soothing pre-shave oil, double-pass blade work, and chilled alum stone finish.',
  },
  {
    id: 'full-grooming',
    number: '05',
    name: 'Full Grooming Package',
    category: 'Skin & Packages',
    durationMin: 75,
    priceInr: 999,
    description:
      'Signature haircut or skin fade paired with hot towel beard sculpting, charcoal detox scrub, and scalp massage.',
  },
  {
    id: 'hydra-led-facial',
    number: '06',
    name: 'Hydra-Glow Facial & LED Therapy',
    category: 'Skin & Packages',
    durationMin: 60,
    priceInr: 1499,
    description:
      'Deep pore hydro-dermabrasion extraction followed by calming multi-wavelength LED light mask rejuvenation.',
  },
  {
    id: 'executive-restyle',
    number: '07',
    name: 'Executive Restyle & Wash',
    category: 'Haircuts',
    durationMin: 50,
    priceInr: 550,
    description:
      'Complete silhouette transformation for medium to long hair with invigorating wash, conditioning, and editorial finish.',
  },
  {
    id: 'bridal-event-prep',
    number: '08',
    name: 'Occasion & Groom Styling',
    category: 'Skin & Packages',
    durationMin: 90,
    priceInr: 1799,
    description:
      'Event-ready haircut, precision beard line-up, brightening facial prep, and humidity-proof camera finish.',
  },
];

export const BARBERS: Barber[] = [
  {
    id: 'shakeel',
    name: 'Md. Shakeel',
    role: 'Founder & Master Stylist',
    experience: '14 yrs experience',
    specialty: 'Scissor Architecture & Executive Grooming',
    bio: 'Founder of Cut Zone with over a decade shaping Greater Noida’s sharpest silhouettes, classic tapers, and full occasion prep.',
    monogram: 'MS',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'main-stations',
    src: '/assets/aistudio/WhatsApp_Image_2026-09-12_at_1.49.56_PM_d22149de.jpeg',
    alt: 'Cut Zone salon interior featuring twin hydraulic black chairs, walnut paneling, and arched LED mirrors',
    title: 'Main Grooming Floor',
    caption: 'Walnut paneling, backlit arched mirrors, and hydraulic reclining stations.',
    spanClass: 'md:col-span-7',
  },
  {
    id: 'studio-signage',
    src: '/assets/aistudio/WhatsApp_Image_2026-09-12_at_1.49.57_PM_d8520ade.jpeg',
    alt: 'Illuminated Cut Zone Unisex Salon sign above stone textured wall and styling stations',
    title: 'Cut Zone Studio',
    caption: 'Hair, beauty, and precision barbering under one roof at Expo Plaza Mall.',
    spanClass: 'md:col-span-5',
  },
  {
    id: 'skin-suite',
    src: '/assets/aistudio/WhatsApp_Image_2026-09-12_at_1.49.58_PM_55edc0ae.jpeg',
    alt: 'Dedicated facial treatment chair with hydro-dermabrasion console and LED light therapy mask',
    title: 'Skin & Hydra-Therapy Suite',
    caption: 'Clinical hydro-dermabrasion and LED light therapy room.',
    spanClass: 'md:col-span-6',
  },
  {
    id: 'founder-card',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_9.39.31_PM_5f0ed6c4.jpeg',
    alt: 'Cut Zone Founder Md. Shakeel official studio contact card with Greater Noida address',
    title: 'Founder’s Desk · Md. Shakeel',
    caption: 'Shop No. D-105, First Floor, Behind-Looks Neo, Expo Plaza Mall.',
    spanClass: 'md:col-span-6',
  },
];

export const TIME_SLOTS = [
  '10:00 AM',
  '10:45 AM',
  '11:30 AM',
  '12:15 PM',
  '01:30 PM',
  '02:15 PM',
  '03:00 PM',
  '03:45 PM',
  '04:30 PM',
  '05:15 PM',
  '06:00 PM',
  '06:45 PM',
  '07:30 PM',
  '08:15 PM',
];

export interface DayOption {
  iso: string;
  weekday: string;
  dayNumber: string;
  monthShort: string;
  label: string;
}

export function getNextDays(count = 14): DayOption[] {
  const days: DayOption[] = [];
  const base = new Date();
  base.setHours(0, 0, 0, 0);

  for (let i = 0; i < count; i++) {
    const d = new Date(base);
    d.setDate(base.getDate() + i);
    const iso = d.toISOString().split('T')[0];
    const weekday = d.toLocaleDateString('en-US', { weekday: 'short' });
    const dayNumber = String(d.getDate()).padStart(2, '0');
    const monthShort = d.toLocaleDateString('en-US', { month: 'short' });
    const label =
      i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : `${weekday}, ${dayNumber} ${monthShort}`;
    days.push({ iso, weekday, dayNumber, monthShort, label });
  }
  return days;
}

export function buildSlotKey(barberId: string, dateIso: string, time: string): string {
  return `${barberId}__${dateIso}__${time}`;
}

/**
 * Generates realistic pre-existing bookings across the upcoming days so the slot
 * picker visibly demonstrates available vs. already-booked states out of the box.
 */
export function getInitialBookedSlots(days: DayOption[]): Record<string, boolean> {
  const initial: Record<string, boolean> = {};
  const patterns: Array<{ dayIdx: number; barberId: string; times: string[] }> = [
    { dayIdx: 0, barberId: 'shakeel', times: ['10:45 AM', '01:30 PM', '05:15 PM', '06:45 PM'] },
    { dayIdx: 1, barberId: 'shakeel', times: ['10:00 AM', '02:15 PM', '06:00 PM'] },
  ];

  for (const p of patterns) {
    const day = days[p.dayIdx];
    if (!day) continue;
    for (const time of p.times) {
      initial[buildSlotKey(p.barberId, day.iso, time)] = true;
    }
  }
  return initial;
}
