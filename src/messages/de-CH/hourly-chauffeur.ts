import type { HourlyChauffeurContent } from '@/content/hourly-chauffeur';

const hourlyChauffeurContent: HourlyChauffeurContent = {
  metadata: {
    title: 'Chauffeurservice nach Stunden Schweiz | Mercedes mieten',
    description: 'Mieten Sie einen privaten Mercedes-Benz Chauffeur in der Schweiz: E-Klasse ab CHF 80, V-Klasse ab CHF 90 und S-Klasse ab CHF 110 pro Stunde. Mindestbuchung vier Stunden.',
  },
  hero: {
    eyebrow: 'Ihr Chauffeur zu Ihrer Verfügung',
    title: 'Chauffeurservice nach Stunden',
    titleHighlight: 'in der Schweiz',
    description: 'Ihr privater Chauffeur und Mercedes-Benz stehen bei jedem Halt für Sie bereit – für maximale Freiheit bei Meetings, Shopping, Veranstaltungen und individuellen Reiseplänen.',
    viewVehicles: 'Stundenfahrzeuge ansehen',
    whatsapp: 'Auf WhatsApp anfragen',
    highlights: { minimum: 'Mindestens 4 Stunden', chauffeur: 'Professioneller Chauffeur', fleet: 'Premium-Mercedes-Flotte' },
  },
  listing: {
    eyebrow: 'Fahrzeug wählen',
    title: 'Premium-Chauffeurservice nach Stunden',
    description: 'Klare Stundenpreise bei einer Mindestbuchung von vier Stunden. Fragen Sie die Verfügbarkeit auf WhatsApp an und teilen Sie uns Ihren Zeitplan mit.',
  },
  card: {
    badge: 'Stundenbuchung', imageAlt: '{vehicle} für Chauffeurservice nach Stunden', passengers: 'Bis zu {count}', luggage: '{count} Gepäckstücke', minimum: 'Mindestbuchung: 4 Stunden', rate: 'Stundentarif', perHour: '/ Stunde', minimumTotal: 'Ab CHF {total} für die Mindestbuchung von 4 Stunden', whatsapp: 'Auf WhatsApp anfragen', whatsappAria: '{vehicle} auf WhatsApp anfragen',
  },
  whatsapp: {
    generalMessage: 'Guten Tag, ich interessiere mich für Ihren Chauffeurservice nach Stunden. Bitte bestätigen Sie die Verfügbarkeit.',
    vehicleMessage: 'Guten Tag, ich möchte den Chauffeurservice mit dem {vehicle} ab CHF {price} pro Stunde buchen (mindestens 4 Stunden). Bitte bestätigen Sie die Verfügbarkeit.',
  },
};

export default hourlyChauffeurContent;
