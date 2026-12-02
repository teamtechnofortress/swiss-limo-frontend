import type { TripDetailContent } from '@/content/trip-detail';

const tripDetailContent: TripDetailContent = {
  metadata: { notFound: 'Viaje no encontrado', unavailable: 'Viajes privados' },
  hero: { eyebrow: 'Viaje privado', book: 'Reservar este tour', enquire: 'Consultar sobre este tour', explore: 'Explorar el viaje' },
  glance: { label: 'El tour de un vistazo', duration: 'Duración', pickupReturn: 'Recogida / Regreso', stops: 'Paradas', countries: 'Países', privateExperience: 'Experiencia privada', personalisedItinerary: 'Itinerario personalizado', pickupLocations: '{count} lugares de recogida', destinations: '{count} destinos', country: '{count} país', countriesPlural: '{count} países' },
  duration: { minutes: '{count} min', hour: '{count} hora', hours: '{count} horas', hoursWithMinutes: '{hours} {minutes} min' },
  sections: { overview: 'Descripción del tour', countries: 'Países incluidos', stops: 'Las paradas increíbles', stopsCount: 'Las {count} paradas increíbles', gallery: 'Galería del tour', itinerary: 'Tu itinerario', goodToKnow: 'Información útil' },
  sidebar: { title: 'Planifica este viaje', privateJourney: 'Viaje privado', startingFrom: 'Desde', finalPrice: 'El precio final depende de la recogida, la fecha y el vehículo.', routePricing: 'Precio de ruta en tiempo real', routePricingDescription: 'Obtén un presupuesto para tu ruta, fecha y vehículo.', priceOnRequest: 'Precio bajo petición', priceOnRequestDescription: 'Prepararemos una propuesta personalizada para tu viaje.', book: 'Reservar este viaje', enquire: 'Consultar ahora', helpTitle: '¿Necesitas ayuda?', helpText: 'Nuestro equipo está aquí para ayudarte.', contactTeam: 'Contactar con el equipo', pickupLocations: 'Lugares de recogida disponibles', blocked: { enquiry_only: 'Nuestro equipo organiza personalmente esta experiencia.', pickup_configuration_required: 'Nuestro equipo puede ayudarte a organizar la recogida y la experiencia.', destination_configuration_required: 'Nuestro equipo puede ayudarte a organizar esta experiencia.', fixed_pricing_configuration_required: 'Contacta con nuestro equipo para una propuesta personalizada.' } },
  faq: { title: 'Preguntas frecuentes' },
  gallery: { photo: 'foto', photos: 'fotos', openPhoto: 'Abrir la foto {count} de {title} en una pestaña nueva', showFewer: 'Mostrar menos fotos', viewAll: 'Ver todas las fotos ({count})' },
};

export default tripDetailContent;
