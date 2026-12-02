export type HourlyChauffeurContent = {
  metadata: { title: string; description: string };
  hero: {
    eyebrow: string;
    title: string;
    titleHighlight: string;
    description: string;
    viewVehicles: string;
    whatsapp: string;
    highlights: { minimum: string; chauffeur: string; fleet: string };
  };
  listing: { eyebrow: string; title: string; description: string };
  card: {
    badge: string;
    imageAlt: string;
    passengers: string;
    luggage: string;
    minimum: string;
    rate: string;
    perHour: string;
    minimumTotal: string;
    whatsapp: string;
    whatsappAria: string;
  };
  whatsapp: { generalMessage: string; vehicleMessage: string };
};
