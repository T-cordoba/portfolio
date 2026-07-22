import {
  afterNextRender,
  DestroyRef,
  Directive,
  ElementRef,
  inject,
  input,
} from '@angular/core';

/**
 * Adds a `is-revealed` class the first time the host scrolls into view, driving
 * a subtle CSS entrance transition. Honours `prefers-reduced-motion` by
 * revealing immediately with no animation. Optional stagger via `revealDelay`.
 */
@Directive({
  selector: '[appRevealOnScroll]',
  host: {
    class: 'reveal',
    '[style.--reveal-delay.ms]': 'revealDelay()',
  },
})
export class RevealOnScrollDirective {
  /**
   * Per-element delay (ms) to stagger grouped reveals. Accepts the bare
   * attribute (`appRevealOnScroll`) as a zero delay.
   */
  readonly revealDelay = input(0, {
    alias: 'appRevealOnScroll',
    transform: (value: number | string): number => {
      if (typeof value === 'number') {
        return value;
      }
      const parsed = Number(value);
      return Number.isFinite(parsed) ? parsed : 0;
    },
  });

  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => this.observe());
  }

  private observe(): void {
    const element = this.host.nativeElement;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      element.classList.add('is-revealed');
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            element.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
    );

    observer.observe(element);
    this.destroyRef.onDestroy(() => observer.disconnect());
  }
}
