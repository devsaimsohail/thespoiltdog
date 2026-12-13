// Rosette cursor: a 14px claret dot and a 44px ring. Over anything with
// data-cursor="Label" the ring becomes a small rosette (pleats turning) with the label.
// Desktop fine pointers only; off for reduced motion; native cursor over form fields.
import { gsap } from 'gsap';

let teardown: (() => void) | null = null;

export function startCursor() {
  if (teardown) return;
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wide = window.matchMedia('(min-width: 768px)').matches;
  const root = document.querySelector<HTMLElement>('[data-cursor-root]');
  if (!fine || reduced || !wide || !root) return;

  const dot = root.querySelector<HTMLElement>('.cur__dot')!;
  const ring = root.querySelector<HTMLElement>('.cur__ring')!;
  const label = root.querySelector<HTMLElement>('.cur__label')!;
  const html = document.documentElement;
  html.classList.add('has-cursor');

  const dx = gsap.quickTo(dot, 'x', { duration: 0.06, ease: 'power3' });
  const dy = gsap.quickTo(dot, 'y', { duration: 0.06, ease: 'power3' });
  const rx = gsap.quickTo(ring, 'x', { duration: 0.42, ease: 'power3' });
  const ry = gsap.quickTo(ring, 'y', { duration: 0.42, ease: 'power3' });

  let shown = false;
  let current: string | null = null;

  const move = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    if (!shown) {
      shown = true;
      gsap.set([dot, ring], { x: e.clientX, y: e.clientY });
      root.classList.add('is-on');
    }
    dx(e.clientX);
    dy(e.clientY);
    rx(e.clientX);
    ry(e.clientY);

    const t = e.target as Element | null;
    const field = !!t?.closest?.('input, textarea, select, [data-native-cursor]');
    root.classList.toggle('is-field', field);
    root.classList.toggle('is-light', !!t?.closest?.('[data-surface="light"]'));
    const host = field ? null : (t?.closest?.('[data-cursor]') as HTMLElement | null);
    const next = host?.dataset.cursor ?? null;
    if (next !== current) {
      current = next;
      if (next) label.textContent = next;
      root.classList.toggle('is-rosette', !!next);
    }
  };
  const leave = () => {
    shown = false;
    root.classList.remove('is-on');
  };
  const down = () => root.classList.add('is-down');
  const up = () => root.classList.remove('is-down');

  window.addEventListener('pointermove', move, { passive: true });
  html.addEventListener('pointerleave', leave);
  window.addEventListener('pointerdown', down);
  window.addEventListener('pointerup', up);

  teardown = () => {
    window.removeEventListener('pointermove', move);
    html.removeEventListener('pointerleave', leave);
    window.removeEventListener('pointerdown', down);
    window.removeEventListener('pointerup', up);
    html.classList.remove('has-cursor');
    root.classList.remove('is-on', 'is-rosette', 'is-down', 'is-field');
    teardown = null;
  };
}

export function stopCursor() {
  teardown?.();
}
