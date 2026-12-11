import type { ImageMetadata } from 'astro';
import type { Lang } from '../i18n/ui';
import { refreshPhotoAlt } from './refresh-photos';
import workshop from '../assets/img/refresh/home-mixology-classes.webp';
import blackVest from '../assets/img/refresh/home-bartending-staffing.webp';
import mixologist from '../assets/img/refresh/mixology-classes.webp';
import creamBar from '../assets/img/refresh/miami-hero.webp';
import goldBar from '../assets/img/refresh/full-service-mobile-bar.webp';
import sparklingPour from '../assets/img/refresh/miami-staffing.webp';
import welcomeService from '../assets/img/refresh/miami-gallery-welcome-service.webp';
import staffedStation from '../assets/img/refresh/bartending-staffing.webp';
import cocktailPair from '../assets/img/refresh/home-hero.webp';
import clearHighball from '../assets/img/refresh/bar-consulting-hero.webp';
import limeZest from '../assets/img/refresh/miami-mojito-cart.webp';
import orangeCoupe from '../assets/img/refresh/brand-experiences-hero.webp';
import aromaticFinish from '../assets/img/refresh/bar-consulting.webp';
import outdoorBar from '../assets/img/miami/full-service.webp';
import coconutGuest from '../assets/img/miami/coconut.webp';
import coconutService from '../assets/img/miami/coconut-service.webp';
import goldenService from '../assets/img/miami-sunset.jpg';
import rooftopService from '../assets/img/gal-rooftop-bartender.jpg';

type AreaPhoto = {
  src: ImageMetadata;
  alt: (lang: Lang) => string;
  position: string;
};

type RefreshSlot = Parameters<typeof refreshPhotoAlt>[0];

function fromRefresh(src: ImageMetadata, slot: RefreshSlot, position = 'center'): AreaPhoto {
  return { src, alt: (lang) => refreshPhotoAlt(slot, '', lang), position };
}

function fromGallery(src: ImageMetadata, en: string, es: string, position = 'center'): AreaPhoto {
  return { src, alt: (lang) => lang === 'es' ? es : en, position };
}

// WOA's supplied refresh files plus selected photographs from the refreshed public galleries.
const photography = {
  workshop: fromRefresh(workshop, 'home-mixology-classes'),
  blackVest: fromRefresh(blackVest, 'home-bartending-staffing', '63% center'),
  mixologist: fromRefresh(mixologist, 'mixology-classes', 'center 43%'),
  creamBar: fromRefresh(creamBar, 'miami-hero'),
  goldBar: fromRefresh(goldBar, 'full-service-mobile-bar', 'center 49%'),
  sparklingPour: fromRefresh(sparklingPour, 'miami-staffing', 'center 38%'),
  welcomeService: fromRefresh(welcomeService, 'miami-gallery-welcome-service', '46% 45%'),
  staffedStation: fromRefresh(staffedStation, 'bartending-staffing', '68% 52%'),
  cocktailPair: fromGallery(cocktailPair,
    'A mint-garnished cocktail and a ruby-red cocktail on a dark stone bar',
    'Un cóctel con menta y un cóctel rojo rubí sobre una barra de piedra oscura',
    '45% center'),
  clearHighball: fromRefresh(clearHighball, 'bar-consulting-hero', 'center 72%'),
  limeZest: fromRefresh(limeZest, 'miami-mojito-cart', 'center 48%'),
  orangeCoupe: fromRefresh(orangeCoupe, 'brand-experiences-hero', 'center 69%'),
  aromaticFinish: fromRefresh(aromaticFinish, 'bar-consulting', '58% 65%'),
  outdoorBar: fromGallery(outdoorBar,
    'WOA hospitality team beside a white mobile bar at an outdoor reception',
    'El equipo de hospitalidad de WOA junto a una barra móvil blanca en una recepción al aire libre'),
  coconutGuest: fromGallery(coconutGuest,
    'Guest holding a coconut cocktail branded with the WOA logo',
    'Invitada con un cóctel servido en un coco con el logotipo de WOA',
    'center 38%'),
  coconutService: fromGallery(coconutService,
    'A bartender hands a coconut cocktail to guests gathered around an outdoor bar',
    'Un bartender entrega un cóctel servido en un coco a los invitados de una barra al aire libre'),
  goldenService: fromGallery(goldenService,
    'Bartenders serving guests at an outdoor bar at sunset',
    'Bartenders atendiendo a invitados en una barra al aire libre al atardecer',
    'center 58%'),
  rooftopService: fromGallery(rooftopService,
    'WOA bartenders preparing drinks at a rooftop bar with a skyline in the background',
    'Bartenders de WOA preparando bebidas en una barra en la azotea con el perfil de la ciudad al fondo'),
} satisfies Record<string, AreaPhoto>;

export type AreaPhotoKey = keyof typeof photography;
export type AreaPhotoPair = [hero: AreaPhotoKey, detail: AreaPhotoKey];

// The area layouts stack at 760px. On desktop only the third hero layout uses a 60% column.
const mobileSizes = '(max-width: 720px) calc(100vw - 48px), (max-width: 760px) calc(100vw - 96px)';
const desktopSizes = '(max-width: 1440px) calc(47vw - 48px), 630px';
const wideDesktopSizes = '(max-width: 1440px) calc(56.4vw - 58px), 755px';

export function areaPhoto(key: AreaPhotoKey, lang: Lang, wide = false) {
  const { src, alt, position } = photography[key];
  const sizes = `${mobileSizes}, ${wide ? wideDesktopSizes : desktopSizes}`;
  return { src, alt: alt(lang), sizes, style: `object-position:${position}` };
}
