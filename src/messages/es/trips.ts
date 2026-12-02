import type { TripsContent } from '@/content/trips';

const tripsContent: TripsContent = {
  metadata: { title: 'Excursiones y tours', description: 'Excursiones privadas con chófer, tours y viajes personalizados por Europa.' },
  hero: { eyebrow: 'Excursiones y tours privados', title: 'Tu viaje,', titleHighlight: 'a tu manera.', description: 'Descubre los lugares que te interesan, desde ciudades emblemáticas hasta paisajes alpinos y escapadas internacionales. Tu chófer privado se ocupa de la carretera mientras disfrutas del día a tu manera.', explore: 'Explorar nuestros viajes', customDay: 'Planificar un día a medida', highlights: { chauffeur: 'Chófer privado', itinerary: 'Itinerario flexible', planning: 'Planificación personalizada' } },
  listing: { eyebrow: 'Viajes seleccionados', title: 'Encuentra el viaje perfecto para tu día.', description: 'Descubre nuestras experiencias privadas y personaliza la ruta y los detalles con nuestro equipo.', count: { singular: '{count} viaje disponible', plural: '{count} viajes disponibles' } },
  unavailable: { title: 'Los viajes no están disponibles en este momento.', description: 'Nuestro equipo puede ayudarte a organizar un día privado según tus planes.', action: 'Planificar un viaje personalizado' },
  empty: { title: 'Pronto habrá más viajes.', description: 'Dinos adónde te gustaría ir y crearemos un viaje privado según tus planes.', action: 'Solicitar un viaje personalizado' },
  pagination: { label: 'Páginas de viajes', previous: 'Anterior', next: 'Siguiente', status: 'Página {page} de {lastPage}' },
  cta: { eyebrow: 'Un día diseñado para ti', title: '¿Tienes otro destino en mente?', description: 'Comparte tus planes y te ayudaremos a organizar un viaje privado adaptado a tus horarios, intereses y grupo.', action: 'Empezar a planificar' },
  card: { pricingLabels: { fixed: 'Viaje con precio fijo', distance: 'Precio según la ruta', enquiry: 'A medida bajo petición' }, from: 'Desde', pricing: 'Precio', onRequest: 'Bajo petición', routeQuote: 'Presupuesto para tu ruta' },
};

export default tripsContent;
