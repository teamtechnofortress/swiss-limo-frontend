import type { HourlyChauffeurContent } from '@/content/hourly-chauffeur';

const hourlyChauffeurContent: HourlyChauffeurContent = {
  metadata: {
    title: 'Autista a ore in Svizzera | Noleggio Mercedes',
    description: 'Prenota un autista privato Mercedes-Benz a ore in Svizzera: Classe E da CHF 80, Classe V da CHF 90 e Classe S da CHF 110 all’ora. Minimo quattro ore.',
  },
  hero: {
    eyebrow: 'Il tuo autista a disposizione',
    title: 'Servizio con autista a ore',
    titleHighlight: 'in Svizzera',
    description: 'Il tuo autista privato e la tua Mercedes-Benz restano a disposizione a ogni tappa, offrendoti massima libertà per riunioni, shopping, eventi e itinerari personalizzati.',
    viewVehicles: 'Vedi i veicoli disponibili',
    whatsapp: 'Chiedi su WhatsApp',
    highlights: { minimum: 'Minimo 4 ore', chauffeur: 'Autista professionale', fleet: 'Flotta Mercedes premium' },
  },
  listing: {
    eyebrow: 'Scegli il tuo veicolo',
    title: 'Servizio premium con autista a ore',
    description: 'Tariffe orarie chiare con una prenotazione minima di quattro ore. Contattaci su WhatsApp per verificare la disponibilità e organizzare il tuo programma.',
  },
  card: {
    badge: 'Noleggio a ore', imageAlt: '{vehicle} per servizio con autista a ore', passengers: 'Fino a {count}', luggage: '{count} bagagli', minimum: 'Prenotazione minima: 4 ore', rate: 'Tariffa oraria', perHour: '/ ora', minimumTotal: 'Da CHF {total} per la prenotazione minima di 4 ore', whatsapp: 'Chiedi su WhatsApp', whatsappAria: 'Richiedi {vehicle} su WhatsApp',
  },
  whatsapp: {
    generalMessage: 'Buongiorno, vorrei ricevere informazioni sul vostro servizio con autista a ore. Potete confermare la disponibilità?',
    vehicleMessage: 'Buongiorno, vorrei prenotare il servizio con autista e {vehicle} da CHF {price} all’ora (minimo 4 ore). Potete confermare la disponibilità?',
  },
};

export default hourlyChauffeurContent;
