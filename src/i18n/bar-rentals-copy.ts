// Copy for the Bar Rentals service page (EN + ES).
//
// Bar rentals became a core service line at the Oct 15 2026 alignment, with a
// published starting price. Every figure comes from src/i18n/pricing.ts, so the
// cross-references in the FAQ (bartending, the full mobile bar) can never fall
// out of step with the pricing page.
//
import type { Lang } from './ui';
import { MIAMI_RENTAL, priceFrom } from './pricing';

export interface BrItem { n: string; h: string; p: string }
export interface BrStep { n: string; t: string; d: string }
export interface BrShot { alt: string; cap: string }

export interface BarRentalsCopy {
  meta: { title: string; description: string };
  hero: {
    bgAlt: string;
    eyebrow: string;
    title1: string;
    titleEm: string;
    lede: string;
    aside: string;
    priceLabel: string;
    metaLeft: string;
    metaRight: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  get: { ix: string; title: string; titleIt: string; items: BrItem[] };
  ideal: { ix: string; title: string; titleIt: string; chips: string[]; note: string };
  how: { ix: string; title: string; titleIt: string; steps: BrStep[] };
  gallery: { ix: string; title: string; titleIt: string; shots: BrShot[] };
  faq: { ix: string; eyebrow: string; title: string; titleIt: string; items: { q: string; a: string }[] };
  cta: { eyebrow: string; title: string; titleIt: string; body: string; primary: string; secondary: string };
}

export function barRentalsCopy(lang: Lang): BarRentalsCopy {
  const rental = MIAMI_RENTAL[lang];
  const bartending = priceFrom('bartending', lang);
  const mobileBar = priceFrom('mobilebar', lang);

  if (lang === 'es') {
    return {
      meta: {
        title: `${rental.starting} en Miami | WOA Cocktails`,
        description: `${rental.starting} en Miami y el sur de Florida. ${rental.included}`,
      },
      hero: {
        bgAlt: 'Barra blanca de WOA con el medallón dorado, montada y lista para servir en una inauguración',
        eyebrow: 'Servicio 05 · Solo la barra',
        title1: 'Rente la barra.',
        titleEm: 'Usted manda.',
        lede: rental.tagline,
        aside: rental.included,
        priceLabel: 'Renta de barras de lujo desde',
        metaLeft: 'Miami · Miami Beach · Brickell',
        metaRight: 'Entrega · Montaje · Desmontaje · Recogida',
        ctaPrimary: 'Solicite una renta de barra',
        ctaSecondary: 'Ver todos los precios',
      },
      get: {
        ix: '[ 01 / Qué incluye ]',
        title: 'La barra, lista. ',
        titleIt: 'El resto, suyo.',
        items: [
          { n: '01', h: 'La barra, entregada', p: 'La barra de WOA que prefiera, desde el carrito compacto hasta la barra frontal completa, llevada a su venue y colocada en su lugar.' },
          { n: '02', h: 'Estilizada y lista para servir', p: 'Llega terminada y presentable, con su frente y su superficie listos para recibir invitados.' },
          { n: '03', h: 'Montaje y recogida', p: rental.included },
          { n: '04', h: 'Suya para manejarla', p: 'Usted abastece los licores, pone a su gente detrás de la barra y sirve a su manera.' },
          { n: '05', h: 'Servicio que puede agregar', p: `Puede sumar bartenders de WOA (${bartending}) o pasar a la experiencia completa de barra móvil (${mobileBar}) en cualquier momento.` },
          { n: '06', h: 'Su cotización', p: 'El precio final depende del modelo de barra, la fecha y el lugar.' },
        ],
      },
      ideal: {
        ix: '[ 02 / Ideal para ]',
        title: 'Para cuando ya tiene ',
        titleIt: 'todo lo demás.',
        chips: ['Bodas', 'Eventos corporativos', 'Activaciones de marca', 'Fiestas privadas', 'Pop-ups', 'Sesiones de foto y contenido'],
        note: 'Si su venue ya tiene personal, o si usted solo necesita que la barra se vea impecable, la renta es el camino más directo.',
      },
      how: {
        ix: '[ 03 / Cómo funciona ]',
        title: 'Cuatro pasos, ',
        titleIt: 'sin vueltas.',
        steps: [
          { n: '01', t: 'Cuéntenos la fecha', d: 'Fecha, venue y horario. Confirmamos disponibilidad y acceso el mismo día.' },
          { n: '02', t: 'Elija la barra', d: 'Le mostramos los modelos disponibles para su espacio y le confirmamos el precio.' },
          { n: '03', t: 'Entregamos y montamos', d: 'Llegamos antes del evento, colocamos la barra y la dejamos lista para servir.' },
          { n: '04', t: 'Desmontamos y recogemos', d: 'Volvemos al final según lo acordado y nos encargamos de retirar la barra.' },
        ],
      },
      gallery: {
        ix: '[ 04 / Las barras ]',
        title: 'Las barras ',
        titleIt: 'en servicio.',
        shots: [
          { alt: 'Dos bartenders de WOA preparando cócteles detrás de una barra blanca con frente de caña en un evento al aire libre', cap: '[ barra con frente de caña · evento al aire libre ]' },
          { alt: 'Equipo de WOA detrás de una barra blanca acanalada en un patio con palmeras', cap: '[ barra acanalada · patio ]' },
          { alt: 'Invitada con un cóctel junto a una barra blanca de WOA en una activación al aire libre', cap: '[ activación · Brickell ]' },
        ],
      },
      faq: {
        ix: '[ PREGUNTAS ]',
        eyebrow: 'Sobre la renta',
        title: 'Antes de ',
        titleIt: 'reservar.',
        items: [
          { q: '¿Qué incluye la renta de una barra en Miami?', a: `${rental.starting}. ${rental.included}` },
          { q: '¿Puedo agregar bartenders a una renta?', a: `Sí, en cualquier momento. Los servicios de bartender están disponibles ${bartending} y se cotizan junto con la renta en una sola propuesta.` },
          { q: '¿Entregan en Miami Beach y Brickell?', a: 'Sí. Entregamos en todo Miami, incluidos Miami Beach, Brickell, Downtown, Wynwood y Coral Gables, y en el resto del Gran Sur de Florida. El viaje fuera de esos mercados se cotiza por separado.' },
          { q: '¿Ustedes abastecen la barra?', a: 'En una renta sola, no: usted compra y abastece. Aun así le damos guía de cantidades y una lista de compras para que no se quede corto.' },
          { q: '¿Y si prefiero que WOA maneje todo?', a: `Esa es la experiencia completa de barra móvil, ${mobileBar}, con bartender, menú personalizado, mixers, garnishes y hielo incluidos.` },
        ],
      },
      cta: {
        eyebrow: 'Siguiente paso',
        title: 'Reserve ',
        titleIt: 'su barra.',
        body: 'Díganos la fecha y el venue. Le confirmamos disponibilidad y el precio de su renta.',
        primary: 'Solicite una renta de barra',
        secondary: 'Ver todos los precios',
      },
    };
  }

  return {
    meta: {
      title: `${rental.starting} in Miami | WOA Cocktails`,
      description: `${rental.starting} in Miami and South Florida. ${rental.included}`,
    },
    hero: {
      bgAlt: 'A white WOA bar with the gold medallion front, set up and ready to serve at a grand opening',
      eyebrow: 'Service 05 · Bar only',
      title1: 'Rent the bar.',
      titleEm: 'Run the night.',
      lede: rental.tagline,
      aside: rental.included,
      priceLabel: 'Luxury Bar Rentals Starting at',
      metaLeft: 'Miami · Miami Beach · Brickell',
      metaRight: 'Delivery · Setup · Breakdown · Pickup',
      ctaPrimary: 'Inquire for a bar rental',
      ctaSecondary: 'See all pricing',
    },
    get: {
      ix: '[ 01 / What you get ]',
      title: 'The bar, handled. ',
      titleIt: 'The night, yours.',
      items: [
        { n: '01', h: 'The bar, delivered', p: 'Your pick of the WOA bar builds, from the compact cart to the full front bar, brought to your venue and set in place.' },
        { n: '02', h: 'Styled and service ready', p: 'It arrives finished and presentable, front and surface ready for guests.' },
        { n: '03', h: 'Setup and pickup', p: rental.included },
        { n: '04', h: 'Yours to run', p: 'Stock your own spirits, put your own people behind it and pour on your own terms.' },
        { n: '05', h: 'Service you can add', p: `Add WOA bartenders (${bartending}) or step up to the full mobile bar experience (${mobileBar}) at any point.` },
        { n: '06', h: 'Your rental quote', p: 'The final price depends on the bar you choose, the date and the venue.' },
      ],
    },
    ideal: {
      ix: '[ 02 / Ideal for ]',
      title: 'For when you already have ',
      titleIt: 'everything else.',
      chips: ['Weddings', 'Corporate events', 'Brand activations', 'Private parties', 'Pop-ups', 'Photo and content shoots'],
      note: 'If your venue already has staff, or you simply need the bar itself to look right, a rental is the shortest path there.',
    },
    how: {
      ix: '[ 03 / How it works ]',
      title: 'Four steps, ',
      titleIt: 'no fuss.',
      steps: [
        { n: '01', t: 'Tell us the date', d: 'Date, venue and window. We confirm availability and access the same day.' },
        { n: '02', t: 'Pick the build', d: 'We show you the builds that suit your space and confirm your price.' },
        { n: '03', t: 'We deliver and set up', d: 'We arrive ahead of the event, place the bar and leave it service ready.' },
        { n: '04', t: 'We break down and collect', d: 'We return at the agreed time and take care of removing the bar.' },
      ],
    },
    gallery: {
      ix: '[ 04 / The builds ]',
      title: 'The bars ',
      titleIt: 'in service.',
      shots: [
        { alt: 'Two WOA bartenders shaking cocktails behind a white cane-front bar at an outdoor event', cap: '[ cane-front bar · outdoor event ]' },
        { alt: 'The WOA team behind a white fluted bar in a palm-lined courtyard', cap: '[ fluted bar · courtyard ]' },
        { alt: 'A guest with a cocktail beside a white WOA bar at an outdoor activation', cap: '[ activation · Brickell ]' },
      ],
    },
    faq: {
      ix: '[ FAQ ]',
      eyebrow: 'About renting',
      title: 'Before you ',
      titleIt: 'book.',
      items: [
        { q: 'What does a Miami bar rental include?', a: `${rental.starting}. ${rental.included}` },
        { q: 'Can I add bartenders to a rental?', a: `Yes, at any point. Bartending services are available ${bartending} and are quoted alongside the rental as a single proposal.` },
        { q: 'Do you deliver to Miami Beach and Brickell?', a: 'Yes. We deliver across Miami, including Miami Beach, Brickell, Downtown, Wynwood and Coral Gables, and throughout Greater South Florida. Travel beyond those markets is quoted separately.' },
        { q: 'Do you stock the bar?', a: 'On a rental-only booking, no: you buy and stock it. We still send quantity guidance and a shopping list so you do not come up short.' },
        { q: 'What if I would rather WOA ran it all?', a: `That is the full mobile bar experience, ${mobileBar}, with a bartender, a custom menu, mixers, garnishes and ice included.` },
      ],
    },
    cta: {
      eyebrow: 'Next step',
      title: 'Reserve ',
      titleIt: 'your bar.',
      body: 'Tell us the date and the venue. We will confirm availability and your rental price.',
      primary: 'Inquire for a bar rental',
      secondary: 'See all pricing',
    },
  };
}
