import type { HourlyChauffeurContent } from '@/content/hourly-chauffeur';

const hourlyChauffeurContent: HourlyChauffeurContent = {
  metadata: { title: 'Servicio de chófer por horas en Suiza | Alquiler Mercedes', description: 'Contrata un chófer privado Mercedes-Benz por horas en Suiza. Clase E desde CHF 80, Clase V desde CHF 90 y Clase S desde CHF 110 por hora. Mínimo cuatro horas.' },
  hero: { eyebrow: 'Chófer a tu disposición', title: 'Servicio de chófer por horas', titleHighlight: 'en Suiza', description: 'Tu chófer privado y tu Mercedes-Benz permanecen disponibles en cada parada, con total libertad para reuniones, compras, eventos e itinerarios personalizados.', viewVehicles: 'Ver vehículos por horas', whatsapp: 'Consultar por WhatsApp', highlights: { minimum: 'Mínimo 4 horas', chauffeur: 'Chófer profesional', fleet: 'Flota Mercedes premium' } },
  listing: { eyebrow: 'Elige tu vehículo', title: 'Servicio de chófer premium por horas', description: 'Precios por hora claros con una reserva mínima de cuatro horas. Contáctanos por WhatsApp para consultar disponibilidad y organizar tu horario.' },
  card: { badge: 'Servicio por horas', imageAlt: '{vehicle} para servicio de chófer por horas', passengers: 'Hasta {count}', luggage: '{count} maletas', minimum: 'Reserva mínima: 4 horas', rate: 'Tarifa por hora', perHour: '/ hora', minimumTotal: 'Desde CHF {total} por la reserva mínima de 4 horas', whatsapp: 'Consultar por WhatsApp', whatsappAria: 'Consultar por {vehicle} en WhatsApp' },
  whatsapp: { generalMessage: 'Hola, me gustaría recibir información sobre el servicio de chófer por horas. Por favor, confirmen la disponibilidad.', vehicleMessage: 'Hola, me gustaría reservar el servicio de chófer con el {vehicle} desde CHF {price} por hora (mínimo 4 horas). Por favor, confirmen la disponibilidad.' },
};

export default hourlyChauffeurContent;
