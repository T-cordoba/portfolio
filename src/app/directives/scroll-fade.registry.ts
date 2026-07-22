import { DestroyRef, Injectable, inject } from '@angular/core';

/** Viewport fraction at which a departing element starts to fade. */
const FADE_START = 0.55;
/** Viewport fraction at which it reaches its dimmest state. */
const FADE_END = 0.06;
/** Never fade fully out — a blank gap reads as a rendering fault, not depth. */
const MIN_OPACITY = 0.15;
/** How far the element drifts up at full fade, in pixels. */
const DRIFT = 18;

/**
 * Drives every `ScrollFadeDirective` from a *single* rAF-throttled scroll
 * listener.
 *
 * One listener for all sections rather than one observer each: the fade is a
 * continuous function of scroll position, which `IntersectionObserver` cannot
 * express (a section taller than the viewport never leaves ratio 1). Styles are
 * written straight to the element, so this never schedules change detection.
 */
@Injectable({ providedIn: 'root' })
export class ScrollFadeRegistry {
  private readonly elements = new Set<HTMLElement>();
  private readonly destroyRef = inject(DestroyRef);

  private frame = 0;
  private listening = false;
  private disabled = false;

  constructor() {
    this.destroyRef.onDestroy(() => this.stop());
  }

  register(element: HTMLElement): void {
    if (this.disabled) {
      return;
    }

    if (!this.listening) {
      this.disabled = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (this.disabled) {
        return;
      }
      this.start();
    }

    this.elements.add(element);
    this.schedule();
  }

  unregister(element: HTMLElement): void {
    this.elements.delete(element);
    element.style.removeProperty('opacity');
    element.style.removeProperty('transform');
  }

  private start(): void {
    window.addEventListener('scroll', this.schedule, { passive: true });
    window.addEventListener('resize', this.schedule, { passive: true });
    this.listening = true;
  }

  private stop(): void {
    if (!this.listening) {
      return;
    }
    window.removeEventListener('scroll', this.schedule);
    window.removeEventListener('resize', this.schedule);
    cancelAnimationFrame(this.frame);
    this.listening = false;
  }

  private readonly schedule = (): void => {
    if (this.frame) {
      return;
    }
    this.frame = requestAnimationFrame(() => {
      this.frame = 0;
      this.update();
    });
  };

  private update(): void {
    const viewportHeight = window.innerHeight;
    const start = viewportHeight * FADE_START;
    const end = viewportHeight * FADE_END;

    for (const element of this.elements) {
      // `bottom` is what matters: the fade tracks how much of the section is
      // left above the fold, which works for sections of any height.
      const { bottom } = element.getBoundingClientRect();
      const progress = clamp((start - bottom) / (start - end), 0, 1);

      if (progress === 0) {
        element.style.removeProperty('opacity');
        element.style.removeProperty('transform');
        continue;
      }

      element.style.opacity = `${1 - (1 - MIN_OPACITY) * progress}`;
      element.style.transform = `translate3d(0, ${-DRIFT * progress}px, 0)`;
    }
  }
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}
