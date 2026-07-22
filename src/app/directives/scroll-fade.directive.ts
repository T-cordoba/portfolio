import { afterNextRender, DestroyRef, Directive, ElementRef, inject } from '@angular/core';
import { ScrollFadeRegistry } from './scroll-fade.registry';

/**
 * Fades the host out as it scrolls off the top of the viewport, so a section
 * that has been read recedes instead of hard-cutting at the edge.
 *
 * Entrances are handled by `RevealOnScrollDirective`; this only governs the
 * exit. Both effects stay on `opacity`/`transform`.
 */
@Directive({
  selector: '[appScrollFade]',
})
export class ScrollFadeDirective {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly registry = inject(ScrollFadeRegistry);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      const element = this.host.nativeElement;
      this.registry.register(element);
      this.destroyRef.onDestroy(() => this.registry.unregister(element));
    });
  }
}
