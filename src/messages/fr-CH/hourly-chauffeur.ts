import type { HourlyChauffeurContent } from '@/content/hourly-chauffeur';

const hourlyChauffeurContent: HourlyChauffeurContent = {
  metadata: {
    title: 'Chauffeur à l’heure en Suisse | Location Mercedes',
    description: 'Réservez un chauffeur privé Mercedes-Benz à l’heure en Suisse : Classe E dès CHF 80, Classe V dès CHF 90 et Classe S dès CHF 110 par heure. Minimum quatre heures.',
  },
  hero: {
    eyebrow: 'Votre chauffeur à disposition',
    title: 'Service de chauffeur à l’heure',
    titleHighlight: 'en Suisse',
    description: 'Votre chauffeur privé et votre Mercedes-Benz restent à votre disposition à chaque étape, pour une liberté totale lors de réunions, achats, événements et itinéraires sur mesure.',
    viewVehicles: 'Voir les véhicules',
    whatsapp: 'Demander sur WhatsApp',
    highlights: { minimum: 'Minimum 4 heures', chauffeur: 'Chauffeur professionnel', fleet: 'Flotte Mercedes premium' },
  },
  listing: {
    eyebrow: 'Choisissez votre véhicule',
    title: 'Chauffeur premium à l’heure',
    description: 'Une tarification horaire claire avec une réservation minimale de quatre heures. Contactez-nous sur WhatsApp pour vérifier les disponibilités et organiser votre programme.',
  },
  card: {
    badge: 'Service à l’heure', imageAlt: '{vehicle} pour service de chauffeur à l’heure', passengers: 'Jusqu’à {count}', luggage: '{count} bagages', minimum: 'Réservation minimale : 4 heures', rate: 'Tarif horaire', perHour: '/ heure', minimumTotal: 'Dès CHF {total} pour la réservation minimale de 4 heures', whatsapp: 'Demander sur WhatsApp', whatsappAria: 'Demander le {vehicle} sur WhatsApp',
  },
  whatsapp: {
    generalMessage: 'Bonjour, je souhaite obtenir des informations sur votre service de chauffeur à l’heure. Merci de confirmer vos disponibilités.',
    vehicleMessage: 'Bonjour, je souhaite réserver le service de chauffeur avec le {vehicle} dès CHF {price} par heure (minimum 4 heures). Merci de confirmer vos disponibilités.',
  },
};

export default hourlyChauffeurContent;
