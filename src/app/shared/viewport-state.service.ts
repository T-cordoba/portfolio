import { DestroyRef, Injectable, inject, signal } from '@angular/core';

/**
 * Shared observations about what is on screen, so nothing is observed twice.
 * `init()` is called once by the app shell, after the sections have rendered.
 */
@Injectable({ providedIn: 'root' })
export class ViewportStateService {
  /** True while the hero occupies at least half the viewport. */
  readonly heroMostlyVisible = signal(true);
  /** True as soon as any part of the footer is on screen. */
  readonly footerVisible = signal(false);

  private readonly destroyRef = inject(DestroyRef);
  private initialized = false;

  init(): void {
    if (this.initialized || !('IntersectionObserver' in window)) {
      return;
    }
    this.initialized = true;

    this.observeHero();
    this.observeFooter();
  }

  private observeHero(): void {
    const hero = document.getElementById('home');
    if (!hero) {
      return;
    }

    // Dense thresholds: `isIntersecting` ignores them, so the ratio is compared.
    const thresholds = Array.from({ length: 21 }, (_, index) => index / 20);
    const observer = new IntersectionObserver(
      ([entry]) => this.heroMostlyVisible.set(entry.intersectionRatio >= 0.5),
      { threshold: thresholds },
    );

    observer.observe(hero);
    this.destroyRef.onDestroy(() => observer.disconnect());
  }

  private observeFooter(): void {
    const footer = document.getElementById('site-footer');
    if (!footer) {
      return;
    }

    const observer = new IntersectionObserver(([entry]) =>
      this.footerVisible.set(entry.isIntersecting),
    );

    observer.observe(footer);
    this.destroyRef.onDestroy(() => observer.disconnect());
  }
}
