import { DestroyRef, Injectable, inject, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ViewportStateService {
  readonly heroMostlyVisible = signal(true);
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
