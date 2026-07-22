import { afterNextRender, DestroyRef, Directive, ElementRef, inject } from '@angular/core';
import { ScrollFadeRegistry } from './scroll-fade.registry';

/** Fades the host out as it scrolls off the top. Entrances live in `RevealOnScrollDirective`. */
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
