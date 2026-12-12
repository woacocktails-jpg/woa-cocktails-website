const ROTATION_INTERVAL_MS = 4_000;
const SCROLL_SETTLE_MS = 160;

export function initReviewCarousel(carousel: HTMLElement) {
  const track = carousel.querySelector<HTMLElement>('.lp-review-track');
  const controls = carousel.querySelector<HTMLElement>('.lp-review-controls');
  const status = carousel.querySelector<HTMLElement>('[data-review-status]');
  const toggle = controls?.querySelector<HTMLButtonElement>('[data-review-toggle]');
  if (!track || !controls || !status || !toggle) return;

  const cards = [...track.querySelectorAll<HTMLElement>('.testi-card')];
  if (cards.length < 2) return;

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const copy = (card: HTMLElement) => {
    const duplicate = card.cloneNode(true) as HTMLElement;
    duplicate.setAttribute('aria-hidden', 'true');
    return duplicate;
  };
  // Supply a full desktop pair at each end so wrapping never exposes an empty slot.
  const leading = copy(cards[cards.length - 1]);
  const trailing = cards.slice(0, 2).map(copy);
  const slides = [leading, ...cards, ...trailing];
  track.prepend(leading);
  track.append(...trailing);

  let active = 1;
  let target = active;
  let autoplay = 0;
  let nextAdvanceAt = 0;
  let settle = 0;
  let pointer: number | undefined;
  let inView = false;
  let hovered = false;
  let paused = false;
  let announce = false;

  const position = (index: number) => slides[index].offsetLeft - slides[0].offsetLeft;
  const normalize = (index: number) => (index + cards.length - 1) % cards.length + 1;

  const restart = () => {
    window.clearTimeout(autoplay);
    if (paused || hovered || pointer !== undefined || reducedMotion.matches || !inView || document.hidden) {
      nextAdvanceAt = 0;
      return;
    }
    const now = performance.now();
    if (!nextAdvanceAt) nextAdvanceAt = now + ROTATION_INTERVAL_MS;
    autoplay = window.setTimeout(() => move(1), Math.max(0, nextAdvanceAt - now));
  };

  const finishScroll = () => {
    if (pointer !== undefined) return;
    const offset = track.scrollLeft;
    const nearest = slides.reduce((closest, _, index) =>
      Math.abs(position(index) - offset) < Math.abs(position(closest) - offset) ? index : closest, active);
    const next = normalize(nearest);
    if (nearest !== next) track.scrollTo({ left: position(next), behavior: 'instant' });
    if (active !== next) {
      slides[active].classList.remove('is-current');
      slides[next].classList.add('is-current');
      if (announce) status.textContent = slides[next].querySelector('figcaption')?.textContent ?? '';
    }
    active = target = next;
    announce = false;
    restart();
  };

  const move = (step: number, manual = false) => {
    window.clearTimeout(autoplay);
    // An automatic slide counts toward the four-second cadence. Manual navigation gets a fresh interval.
    nextAdvanceAt = manual ? 0 : performance.now() + ROTATION_INTERVAL_MS;
    target = Math.max(0, Math.min(cards.length + 1, target + step));
    announce = manual;
    track.scrollTo({ left: position(target), behavior: reducedMotion.matches ? 'instant' : 'smooth' });
    window.clearTimeout(settle);
    settle = window.setTimeout(finishScroll, SCROLL_SETTLE_MS);
  };

  slides[active].classList.add('is-current');
  track.scrollTo({ left: position(active), behavior: 'instant' });
  controls.hidden = false;
  controls.querySelector('[data-review-prev]')?.addEventListener('click', () => move(-1, true));
  controls.querySelector('[data-review-next]')?.addEventListener('click', () => move(1, true));
  track.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    move(event.key === 'ArrowLeft' ? -1 : 1, true);
  });
  track.addEventListener('scroll', () => {
    window.clearTimeout(autoplay);
    window.clearTimeout(settle);
    settle = window.setTimeout(finishScroll, SCROLL_SETTLE_MS);
  }, { passive: true });
  track.addEventListener('pointerdown', event => {
    pointer = event.pointerId;
    announce = true;
    restart();
  });
  function release(event: PointerEvent) {
    if (pointer !== event.pointerId) return;
    pointer = undefined;
    window.clearTimeout(settle);
    settle = window.setTimeout(finishScroll, SCROLL_SETTLE_MS);
  }
  window.addEventListener('pointerup', release);
  window.addEventListener('pointercancel', release);

  toggle.addEventListener('click', () => {
    paused = !paused;
    toggle.textContent = paused ? toggle.dataset.play! : toggle.dataset.pause!;
    restart();
  });
  track.addEventListener('pointerenter', event => {
    hovered = event.pointerType === 'mouse';
    restart();
  });
  track.addEventListener('pointerleave', () => {
    hovered = false;
    restart();
  });
  carousel.addEventListener('focusin', () => {
    nextAdvanceAt = 0;
    restart();
  });
  track.addEventListener('wheel', () => {
    nextAdvanceAt = 0;
    restart();
  }, { passive: true });
  document.addEventListener('visibilitychange', restart);
  reducedMotion.addEventListener('change', restart);

  new IntersectionObserver(([entry]) => {
    inView = entry.intersectionRatio >= 0.4;
    restart();
  }, { threshold: 0.4 }).observe(track);
  new ResizeObserver(() => {
    track.scrollTo({ left: position(active), behavior: 'instant' });
  }).observe(track);
}
