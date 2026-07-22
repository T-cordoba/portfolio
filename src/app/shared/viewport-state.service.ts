import { DestroyRef, Injectable, inject, signal } from '@angular/core';

/**
 * Shared, read-only observations about what is currently on screen.
 *
 * Several unrelated pieces of chrome need the *same* answers — the navbar
 * collapses while the hero is on screen, and the top edge fade must disappear
 * on exactly that boundary — so the observers live here once instead of being
 * duplicated (and drifting) per component.
 *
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

    // `isIntersecting` is true for ANY overlap, so it ignores the threshold —
    // compare `intersectionRatio` instead. Dense thresholds make the callback
    // fire often enough that the 0.5 midpoint flips cleanly.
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
