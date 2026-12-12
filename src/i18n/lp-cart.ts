import { bookingMinimum } from './house';
import { MIAMI_RENTAL, PRICING } from './pricing';
import type { Lang } from './ui';

const full = PRICING.mobilebar.amount;
const rental = PRICING.rentals.amount;
const enAlcohol = 'For Florida events, alcohol is provided by the client or arranged through an appropriately licensed provider, as applicable. WOA can help plan quantities.';
const esAlcohol = 'Para eventos en Florida, el cliente proporciona el alcohol o lo contrata a través de un proveedor con la licencia correspondiente, según el caso. WOA puede ayudarle a calcular las cantidades.';
const enOfferTerms = 'Valid for qualifying bookings, subject to availability and package terms.';
const esOfferTerms = 'Válida para reservas que cumplan los requisitos, sujeta a disponibilidad y a las condiciones del paquete.';

export const lpCartContent = {
  en: {
    meta: {
      title: 'Luxury Mobile Bar & Cocktail Experiences in Miami | WOA Cocktails',
      description: `Full-service mobile bars in Miami from ${full}. Book three hours and enjoy a complimentary fourth hour on qualifying bookings. Request a quote from WOA Cocktails.`,
    },
    brand: 'WOA Cocktails',
    cta: 'Get a Quote',
    hero: {
      title: 'Luxury Mobile Bar & Cocktail Experiences in Miami',
      intro: 'Elevate your corporate events, private celebrations, weddings and holiday gatherings with handcrafted cocktails, luxury mobile bars and exceptional hospitality.',
      explore: 'Explore Our Experience',
      alt: 'A WOA bartender pours sparkling wine into a flute beside a chilled bottle station.',
    },
    offer: {
      title: 'Get a Full Hour of Open Bar Service — On Us.',
      intro: 'Book three hours of our full mobile bar experience and enjoy a complimentary fourth hour.',
      cta: 'Claim Your Complimentary Hour',
      terms: enOfferTerms,
    },
    experience: {
      title: 'The Full Mobile Bar Experience',
      intro: 'A bar designed for your event, a personalized cocktail menu and a team that looks after your guests from the first pour to the last.',
      included: 'What’s included',
      items: [
        'Professional WOA mixologists and bartenders',
        'Handcrafted signature cocktails and premium zero-proof options',
        'Personalized cocktail menus and beverage planning',
        'Premium mixers, fresh garnishes, ice, bar tools and standard glassware',
        'Luxury mobile bar, professional setup and breakdown',
      ],
      upgrades: 'Optional upgrades',
      upgradeDetails: 'Premium glassware, custom ice, additional staffing and personalized event enhancements.',
      price: `Full Mobile Bar Experiences Starting at ${full}`,
      quote: 'Your proposal reflects your guest count, service duration, location and event requirements.',
      photoAlt: 'Four WOA staff behind a white mobile bar with a gold front and a fully stocked station.',
    },
    events: {
      title: 'Events We Serve',
      intro: 'From client receptions and team celebrations to weddings and evenings at home, our team makes it easy to welcome guests and enjoy the event.',
      types: ['Corporate events', 'Private celebrations', 'Weddings', 'Holiday gatherings', 'Luxury residential events', 'Brand activations'],
      photoAlt: 'Corporate guests gather over cocktails around a long table at a WOA mixology workshop.',
      photos: [
        'Two signature cocktails on a dark stone bar, one with fresh mint and one ruby red.',
        'A WOA bartender behind a curved cream mobile bar with glassware and a brass ice bucket.',
      ],
    },
    brands: 'Brands We’ve Worked With',
    how: {
      title: 'How to Book',
      steps: [
        ['Tell Us About Your Event', 'Share your event date, location, guest count and service requirements.'],
        ['Receive Your Personalized Proposal', 'Our team creates a tailored experience based on your event.'],
        ['Enjoy the Experience', 'We take care of the details so you can focus on your guests.'],
      ],
    },
    book: {
      intro: 'Tell us what you’re planning and we’ll put together a proposal for your event.',
      tallyTitle: 'WOA Cocktails Miami inquiry form',
      contact: 'Prefer to talk through the details?',
      call: 'Call Fabio',
      schedule: 'Schedule a Call',
      email: 'Email Us',
      calendarTitle: 'Schedule a call with WOA Cocktails',
    },
    area: {
      title: 'Serving Miami & South Florida',
      intro: 'Our team brings the bar to your event across Miami-Dade, Broward and Palm Beach counties.',
      counties: ['Miami-Dade County', 'Broward County', 'Palm Beach County'],
      maps: 'Find WOA Cocktails Miami on Google Maps',
    },
    services: {
      title: 'More Ways to Work with WOA',
      names: ['Professional Bartending', 'Luxury Bar Rentals', 'Cocktail Demonstrations & Mixology'],
      rates: [`Starting at ${PRICING.bartending.amount}`, `Starting at ${rental}`, `Starting at ${PRICING.classes.amount} per guest`],
      notes: ['Professional bartenders for your event.', `${MIAMI_RENTAL.en.included} ${MIAMI_RENTAL.en.tagline}`, PRICING.classes.condition.en],
    },
    faqTitle: 'Frequently Asked Questions',
    faq: [
      { q: 'How much does a full mobile bar experience cost?', a: `Full mobile bar experiences start at ${full}. We tailor your quote to your guest count, service duration, location and event requirements.` },
      { q: 'What’s included in the full mobile bar package?', a: 'A luxury mobile bar, professional bartenders, a personalized cocktail menu with zero-proof options, premium mixers, fresh garnishes, ice, bar tools, standard glassware, setup and breakdown. Ask about premium glassware, custom ice and additional staffing.' },
      { q: 'Who provides the alcohol?', a: enAlcohol },
      { q: 'How does the complimentary fourth hour work?', a: `Book three hours of the full mobile bar experience and enjoy a complimentary fourth hour. ${enOfferTerms} ${enAlcohol}` },
      { q: 'What events and guest counts can you accommodate?', a: `We serve corporate events, private celebrations, weddings, holiday gatherings, luxury residential events and brand activations. ${bookingMinimum.en}` },
      { q: 'How much does a luxury bar rental cost?', a: `Luxury bar rentals start at ${rental}. The model, date and venue help determine your quote. Staffing and beverage service can be added separately.` },
      { q: 'Is delivery included in a Miami bar rental?', a: MIAMI_RENTAL.en.included },
      { q: 'Where in South Florida do you serve?', a: 'We serve Miami-Dade, Broward and Palm Beach counties, including Miami Beach, Brickell, Coral Gables, Key Biscayne, Fort Lauderdale and Boca Raton.' },
      { q: 'How do I book and check availability?', a: 'Request a quote with your event date, location, guest count and service needs. We’ll confirm availability and prepare a personalized proposal.' },
    ],
    alcohol: enAlcohol,
  },
  es: {
    meta: {
      title: 'Barra móvil de lujo y coctelería en Miami | WOA Cocktails',
      description: `Barra móvil con servicio completo en Miami desde ${full}. Reserve tres horas y disfrute una cuarta de cortesía en reservas que cumplan los requisitos.`,
    },
    brand: 'WOA Cocktails',
    cta: 'Solicitar cotización',
    hero: {
      title: 'Barra móvil de lujo y experiencias de coctelería en Miami',
      intro: 'Eleve sus eventos corporativos, celebraciones privadas, bodas y fiestas de fin de año con cócteles artesanales, barras móviles de lujo y un servicio atento a cada detalle.',
      explore: 'Conocer la experiencia',
      alt: 'Un bartender de WOA sirve vino espumoso en una copa flauta junto a una cubeta con botellas frías.',
    },
    offer: {
      title: 'Una hora completa de barra libre, cortesía de la casa.',
      intro: 'Reserve tres horas de nuestro servicio completo de barra móvil y disfrute la cuarta hora de cortesía.',
      cta: 'Solicitar la hora de cortesía',
      terms: esOfferTerms,
    },
    experience: {
      title: 'La experiencia completa de barra móvil',
      intro: 'Una barra pensada para su evento, una carta de cócteles a medida y un equipo que cuida de sus invitados desde la primera copa hasta la última.',
      included: 'Qué incluye',
      items: [
        'Mixólogos y bartenders profesionales de WOA',
        'Cócteles artesanales de autor y opciones premium sin alcohol',
        'Carta de cócteles personalizada y planificación de bebidas',
        'Mezcladores premium, guarniciones frescas, hielo, utensilios de bar y cristalería estándar',
        'Barra móvil de lujo, montaje profesional y desmontaje',
      ],
      upgrades: 'Servicios opcionales',
      upgradeDetails: 'Cristalería premium, hielo personalizado, personal adicional y detalles a medida para su evento.',
      price: `Experiencias completas de barra móvil desde ${full}`,
      quote: 'Su propuesta se ajusta al número de invitados, la duración del servicio, la ubicación y los detalles de su evento.',
      photoAlt: 'Cuatro integrantes de WOA detrás de una barra móvil blanca con frente dorado y una estación bien equipada.',
    },
    events: {
      title: 'Eventos que atendemos',
      intro: 'Desde recepciones para clientes y celebraciones de equipo hasta bodas y veladas en casa, nos ocupamos del servicio para que usted disfrute del evento con sus invitados.',
      types: ['Eventos corporativos', 'Celebraciones privadas', 'Bodas', 'Fiestas de fin de año', 'Eventos en residencias de lujo', 'Activaciones de marca'],
      photoAlt: 'Invitados de un evento corporativo se reúnen alrededor de una mesa con cócteles en un taller de WOA.',
      photos: [
        'Dos cócteles de autor sobre una barra de piedra oscura, uno con menta fresca y otro de color rubí.',
        'Un bartender de WOA detrás de una barra móvil curva color crema con copas y una cubeta de latón.',
      ],
    },
    brands: 'Marcas con las que hemos trabajado',
    how: {
      title: 'Cómo reservar',
      steps: [
        ['Cuéntenos sobre su evento', 'Comparta la fecha, la ubicación, el número de invitados y los servicios que necesita.'],
        ['Reciba una propuesta personalizada', 'Nuestro equipo prepara una experiencia a la medida de su evento.'],
        ['Disfrute la experiencia', 'Nos encargamos de los detalles para que pueda dedicarse a sus invitados.'],
      ],
    },
    book: {
      intro: 'Cuéntenos qué está organizando y prepararemos una propuesta para su evento.',
      tallyTitle: 'Formulario de cotización de WOA Cocktails Miami',
      contact: '¿Prefiere conversar sobre los detalles?',
      call: 'Llamar a Fabio',
      schedule: 'Agendar una llamada',
      email: 'Enviar un correo',
      calendarTitle: 'Agendar una llamada con WOA Cocktails',
    },
    area: {
      title: 'Servicio en Miami y el sur de Florida',
      intro: 'Llevamos la barra a su evento en los condados de Miami-Dade, Broward y Palm Beach.',
      counties: ['Condado de Miami-Dade', 'Condado de Broward', 'Condado de Palm Beach'],
      maps: 'Buscar WOA Cocktails Miami en Google Maps',
    },
    services: {
      title: 'Otros servicios de WOA',
      names: ['Bartenders profesionales', 'Renta de barras de lujo', 'Demostraciones y talleres de coctelería'],
      rates: [`Desde ${PRICING.bartending.amount}`, `Desde ${rental}`, `Desde ${PRICING.classes.amount} por persona`],
      notes: ['Bartenders profesionales para su evento.', `${MIAMI_RENTAL.es.included} ${MIAMI_RENTAL.es.tagline}`, PRICING.classes.condition.es],
    },
    faqTitle: 'Preguntas frecuentes',
    faq: [
      { q: '¿Cuánto cuesta el servicio completo de barra móvil?', a: `Las experiencias completas de barra móvil comienzan en ${full}. La cotización se ajusta al número de invitados, la duración del servicio, la ubicación y los detalles de su evento.` },
      { q: '¿Qué incluye el servicio completo de barra móvil?', a: 'Una barra móvil de lujo, bartenders profesionales, una carta personalizada con opciones sin alcohol, mezcladores premium, guarniciones frescas, hielo, utensilios, cristalería estándar, montaje y desmontaje. Consulte por cristalería premium, hielo personalizado y personal adicional.' },
      { q: '¿Quién proporciona el alcohol?', a: esAlcohol },
      { q: '¿Cómo funciona la cuarta hora de cortesía?', a: `Reserve tres horas del servicio completo de barra móvil y disfrute la cuarta de cortesía. ${esOfferTerms} ${esAlcohol}` },
      { q: '¿Qué tipo de eventos atienden y cuántos invitados pueden recibir?', a: `Atendemos eventos corporativos, celebraciones privadas, bodas, fiestas de fin de año, eventos en residencias de lujo y activaciones de marca. ${bookingMinimum.es}` },
      { q: '¿Cuánto cuesta rentar una barra de lujo?', a: `La renta de barras de lujo comienza en ${rental}. Cotizamos según el modelo, la fecha y el lugar. Puede añadir personal y servicio de bebidas por separado.` },
      { q: '¿La renta de una barra en Miami incluye la entrega?', a: MIAMI_RENTAL.es.included },
      { q: '¿En qué zonas del sur de Florida ofrecen servicio?', a: 'Atendemos los condados de Miami-Dade, Broward y Palm Beach, incluidos Miami Beach, Brickell, Coral Gables, Key Biscayne, Fort Lauderdale y Boca Raton.' },
      { q: '¿Cómo consulto la disponibilidad y hago una reserva?', a: 'Solicite una cotización con la fecha, la ubicación, el número de invitados y los servicios que necesita. Confirmaremos la disponibilidad y prepararemos una propuesta personalizada.' },
    ],
    alcohol: esAlcohol,
  },
} satisfies Record<Lang, object>;
