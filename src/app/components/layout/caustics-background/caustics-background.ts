import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  viewChild,
} from '@angular/core';
import { CausticsRenderer } from './caustics-renderer';

/**
 * Full-viewport procedural caustics background. Sits behind all content at a
 * very low opacity (composited with `screen` blending) so it reads as faint
 * reflected light drifting across the dark polymer, never as decoration.
 *
 * The animation is deliberately imperceptible: reduced resolution, ~30fps, and
 * fully disabled for users who prefer reduced motion or lack WebGL.
 */
@Component({
  selector: 'app-caustics-background',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<canvas #canvas class="caustics" aria-hidden="true"></canvas>`,
  styleUrl: './caustics-background.scss',
})
export class CausticsBackground {
  private readonly canvasRef = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly destroyRef = inject(DestroyRef);

  private renderer?: CausticsRenderer;
  private animationHandle = 0;
  private startTime = 0;
  private lastFrameTime = 0;
  private readonly frameInterval = 1000 / 30; // throttle to ~30fps

  constructor() {
    afterNextRender(() => this.initialize());
  }

  private initialize(): void {
    const canvas = this.canvasRef().nativeElement;

    try {
      this.renderer = new CausticsRenderer(canvas);
    } catch {
      // WebGL unavailable — leave the static polymer background in place.
      return;
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    // Cached so the pointer handler never has to measure (and force layout).
    let cssWidth = 0;
    let cssHeight = 0;

    const applySize = () => {
      const rect = this.host.nativeElement.getBoundingClientRect();
      cssWidth = rect.width;
      cssHeight = rect.height;
      this.renderer?.resize(rect.width, rect.height, window.devicePixelRatio || 1);
    };

    applySize();

    const resizeObserver = new ResizeObserver(() => {
      applySize();
      // Re-render immediately so a resize never leaves a stale/blank frame.
      if (prefersReducedMotion.matches) {
        this.renderer?.render(0);
      }
    });
    resizeObserver.observe(this.host.nativeElement);

    const onVisibilityChange = () => {
      if (document.hidden) {
        this.stopLoop();
      } else if (!prefersReducedMotion.matches) {
        this.startLoop();
      }
    };

    const onMotionPreferenceChange = () => {
      this.stopLoop();
      if (prefersReducedMotion.matches) {
        this.renderer?.render(0); // one static frame
      } else {
        this.startLoop();
      }
    };

    document.addEventListener('visibilitychange', onVisibilityChange);
    prefersReducedMotion.addEventListener('change', onMotionPreferenceChange);

    // Pointer light. Mouse-driven only: on touch there is no hover position to
    // follow, and the light would just flash wherever the user last tapped.
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const onPointerMove = (event: PointerEvent) =>
      this.renderer?.setPointer(event.clientX, event.clientY, cssWidth, cssHeight);
    const onPointerLeave = () => this.renderer?.clearPointer();

    if (finePointer) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      document.addEventListener('pointerleave', onPointerLeave);
    }

    // Kick off in the correct mode.
    onMotionPreferenceChange();

    this.destroyRef.onDestroy(() => {
      this.stopLoop();
      resizeObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      prefersReducedMotion.removeEventListener('change', onMotionPreferenceChange);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
      this.renderer?.dispose();
    });
  }

  private startLoop(): void {
    if (this.animationHandle) {
      return;
    }
    this.startTime = performance.now();
    this.lastFrameTime = 0;
    const tick = (now: number) => {
      this.animationHandle = requestAnimationFrame(tick);
      const elapsed = now - this.startTime;
      if (elapsed - this.lastFrameTime < this.frameInterval) {
        return;
      }
      this.lastFrameTime = elapsed;
      this.renderer?.render(elapsed / 1000);
    };
    this.animationHandle = requestAnimationFrame(tick);
  }

  private stopLoop(): void {
    if (this.animationHandle) {
      cancelAnimationFrame(this.animationHandle);
      this.animationHandle = 0;
    }
  }
}
