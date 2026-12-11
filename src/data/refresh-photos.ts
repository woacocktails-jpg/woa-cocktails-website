import type { ImageMetadata } from 'astro';
import type { Lang } from '../i18n/ui';

type RefreshSlot =
  | 'home-hero'
  | 'home-mixology-classes'
  | 'home-bartending-staffing'
  | 'mixology-classes'
  | 'miami-hero'
  | 'miami-staffing'
  | 'miami-gallery-welcome-service'
  | 'miami-full-service-mobile-bar'
  | 'miami-mojito-cart'
  | 'bartending-staffing'
  | 'full-service-mobile-bar'
  | 'brand-experiences-hero'
  | 'bar-consulting-hero'
  | 'bar-consulting';

const images = import.meta.glob<ImageMetadata>('../assets/img/refresh/*.webp', {
  eager: true,
  import: 'default',
});

const descriptions: Partial<Record<RefreshSlot, Record<Lang, string>>> = {
  'home-hero': {
    en: 'Two cocktails on a dark stone bar, one with fresh mint and one ruby red',
    es: 'Dos cócteles sobre una barra de piedra oscura, uno con menta fresca y otro de color rojo rubí',
  },
  'home-mixology-classes': {
    en: 'Corporate mixology workshop participants gather around a long table set with shakers, mixers, ice, and garnishes',
    es: 'Participantes de un taller corporativo de coctelería alrededor de una mesa con cocteleras, mezcladores, hielo y decoraciones',
  },
  'home-bartending-staffing': {
    en: 'Bartender in a black vest pours a red cocktail between two shaker tins in front of guests',
    es: 'Un bartender con chaleco negro vierte un cóctel rojo entre dos vasos de coctelera frente a los invitados',
  },
  'mixology-classes': {
    en: 'A WOA mixologist pours a cocktail from a stainless-steel shaker through a fine-mesh strainer',
    es: 'Un mixólogo de WOA vierte un cóctel de una coctelera de acero inoxidable a través de un colador fino',
  },
  'miami-hero': {
    en: 'A WOA bartender behind a curved cream bar set with glassware and a brass ice bucket',
    es: 'Un bartender de WOA detrás de una barra curva color crema, con copas y una cubeta de hielo de latón',
  },
  'miami-gallery-welcome-service': {
    en: 'A WOA bartender hands a tall citrus cocktail to a guest across the bar',
    es: 'Un bartender de WOA entrega un cóctel alto de cítricos a una persona al otro lado de la barra',
  },
  'miami-staffing': {
    en: 'A WOA bartender pours sparkling wine into a flute beside a chilled bottle service station',
    es: 'Un bartender de WOA sirve vino espumoso en una copa flauta junto a una cubeta con botellas frías',
  },
  'miami-mojito-cart': {
    en: 'A bartender grates fresh lime zest over an iced highball with a green leaf garnish',
    es: 'Un bartender ralla cáscara de lima fresca sobre un cóctel en vaso alto con hielo y una hoja verde',
  },
  'bartending-staffing': {
    en: 'Two WOA bartenders at a station set with glassware, fresh citrus, and bar tools',
    es: 'Dos bartenders de WOA en una estación preparada con cristalería, cítricos frescos y utensilios de bar',
  },
  'full-service-mobile-bar': {
    en: 'Four WOA staff behind a white mobile bar with a gold lattice, menu, and fully stocked bar station',
    es: 'Cuatro integrantes del equipo de WOA detrás de una barra móvil blanca con entramado dorado, menú y estación equipada',
  },
  'brand-experiences-hero': {
    en: 'A bartender sets an orange cocktail in a stemmed glass on a dark stone bar',
    es: 'Un bartender coloca un cóctel naranja en una copa de tallo sobre una barra de piedra oscura',
  },
  'bar-consulting-hero': {
    en: 'A clear highball over ice with a single green leaf garnish',
    es: 'Un cóctel transparente en vaso alto con hielo y una hoja verde',
  },
  'bar-consulting': {
    en: 'A bartender sprays a fine aromatic mist over a foamy cocktail in a stemmed glass',
    es: 'Un bartender rocía una bruma aromática sobre un cóctel espumoso en una copa de tallo',
  },
};

export function refreshPhoto(slot: RefreshSlot, fallback: ImageMetadata) {
  return images[`../assets/img/refresh/${slot}.webp`] ?? fallback;
}

export function refreshPhotoAlt(slot: RefreshSlot, fallbackAlt: string, lang: Lang) {
  return images[`../assets/img/refresh/${slot}.webp`]
    ? descriptions[slot]?.[lang] ?? ''
    : fallbackAlt;
}
