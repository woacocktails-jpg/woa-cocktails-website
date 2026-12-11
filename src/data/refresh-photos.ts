import type { ImageMetadata } from 'astro';
import type { Lang } from '../i18n/ui';

type RefreshSlot =
  | 'home-hero'
  | 'mixology-classes'
  | 'miami-hero'
  | 'miami-staffing'
  | 'miami-full-service-mobile-bar'
  | 'miami-mojito-cart'
  | 'bartending-staffing'
  | 'full-service-mobile-bar'
  | 'bar-consulting';

const images = import.meta.glob<ImageMetadata>('../assets/img/refresh/*.webp', {
  eager: true,
  import: 'default',
});

// Describe the actual supplied photos when the files are added.
const descriptions: Partial<Record<RefreshSlot, Record<Lang, string>>> = {};

export function refreshPhoto(slot: RefreshSlot, fallback: ImageMetadata) {
  return images[`../assets/img/refresh/${slot}.webp`] ?? fallback;
}

export function refreshPhotoAlt(slot: RefreshSlot, fallbackAlt: string, lang: Lang) {
  return images[`../assets/img/refresh/${slot}.webp`]
    ? descriptions[slot]?.[lang] ?? ''
    : fallbackAlt;
}
