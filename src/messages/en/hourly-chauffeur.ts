import type { HourlyChauffeurContent } from '@/content/hourly-chauffeur';

const hourlyChauffeurContent: HourlyChauffeurContent = {
  metadata: {
    title: 'Hourly Chauffeur Service Switzerland | Mercedes Hire',
    description: 'Hire a private Mercedes-Benz chauffeur by the hour in Switzerland. E-Class from CHF 80, V-Class from CHF 90 and S-Class from CHF 110 per hour. Four-hour minimum.',
  },
  hero: {
    eyebrow: 'Chauffeur at your disposal',
    title: 'Hourly Chauffeur Service',
    titleHighlight: 'in Switzerland',
    description: 'Your private chauffeur and Mercedes-Benz remain ready for every stop—giving you complete freedom for meetings, shopping, events and tailored itineraries.',
    viewVehicles: 'View Hourly Vehicles',
    whatsapp: 'Ask on WhatsApp',
    highlights: { minimum: '4-hour minimum', chauffeur: 'Professional chauffeur', fleet: 'Premium Mercedes fleet' },
  },
  listing: {
    eyebrow: 'Choose your vehicle',
    title: 'Premium chauffeur hire by the hour',
    description: 'Simple hourly pricing with a four-hour minimum booking. Contact us on WhatsApp to check availability and arrange your schedule.',
  },
  card: {
    badge: 'Hourly hire', imageAlt: '{vehicle} hourly chauffeur vehicle', passengers: 'Up to {count}', luggage: '{count} bags', minimum: 'Minimum booking: 4 hours', rate: 'Hourly rate', perHour: '/ hour', minimumTotal: 'From CHF {total} for the minimum 4-hour booking', whatsapp: 'Enquire on WhatsApp', whatsappAria: 'Enquire about {vehicle} on WhatsApp',
  },
  whatsapp: {
    generalMessage: 'Hello, I would like to enquire about your hourly chauffeur service. Please confirm availability.',
    vehicleMessage: 'Hello, I would like to book the {vehicle} hourly chauffeur service from CHF {price}/hour (minimum 4 hours). Please confirm availability.',
  },
};

export default hourlyChauffeurContent;
