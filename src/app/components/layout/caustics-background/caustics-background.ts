import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  viewChild,
} from '@angular/core';
import { CausticsDriver, createCausticsDriver } from './caustics-driver';

const REFRESH_SAMPLES = 10;
const REFRESH_ATTEMPTS = 60;
const REFRESH_FALLBACK_HZ = 60;
const POINTER_INTERVAL = 16; // ms; a high-poll mouse fires far faster than a frame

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

  private destroyed = false;

  constructor() {
    afterNextRender(() => this.measureRefresh((hz) => this.initialize(hz)));
    this.destroyRef.onDestroy(() => (this.destroyed = true));
  }

  private measureRefresh(done: (refreshHz: number) => void): void {
    let previous = 0;
    let samples = 0;
    let attempts = 0;
    let total = 0;

    const sample = (now: number) => {
      if (this.destroyed) {
        return;
      }

      const delta = previous === 0 ? 0 : now - previous;
      previous = now;
      // A frame either side of a stall reports a wild delta; only plausible ones count.
      if (delta > 1 && delta < 100) {
        total += delta;
        samples += 1;
      }

      if (samples >= REFRESH_SAMPLES) {
        done(samples / (total / 1000));
      } else if (attempts++ < REFRESH_ATTEMPTS) {
        requestAnimationFrame(sample);
      } else {
        done(REFRESH_FALLBACK_HZ);
      }
    };

    requestAnimationFrame(sample);
  }

  private initialize(refreshHz: number): void {
    if (this.destroyed) {
      return;
    }

    const canvas = this.canvasRef().nativeElement;
    let driver: CausticsDriver;
    try {
      driver = createCausticsDriver(canvas, refreshHz);
    } catch {
      return;
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    let cssWidth = 0;
    let cssHeight = 0;

    const applySize = () => {
      const rect = this.host.nativeElement.getBoundingClientRect();
      cssWidth = rect.width;
      cssHeight = rect.height;
      driver.resize(rect.width, rect.height, window.devicePixelRatio || 1);
    };

    applySize();

    const resizeObserver = new ResizeObserver(() => {
      applySize();
      if (prefersReducedMotion.matches) {
        driver.renderStill();
      }
    });
    resizeObserver.observe(this.host.nativeElement);

    const onVisibilityChange = () => {
      if (document.hidden) {
        driver.pause();
      } else if (!prefersReducedMotion.matches) {
        driver.play();
      }
    };

    const onMotionPreferenceChange = () => {
      if (prefersReducedMotion.matches) {
        driver.renderStill();
      } else {
        driver.play();
      }
    };

    document.addEventListener('visibilitychange', onVisibilityChange);
    prefersReducedMotion.addEventListener('change', onMotionPreferenceChange);

    const finePointer = window.matchMedia('(pointer: fine)').matches;
    let lastPointerPost = 0;
    const onPointerMove = (event: PointerEvent) => {
      if (event.timeStamp - lastPointerPost < POINTER_INTERVAL) {
        return;
      }
      lastPointerPost = event.timeStamp;
      driver.setPointer(event.clientX, event.clientY, cssWidth, cssHeight);
    };
    const onPointerLeave = () => driver.clearPointer();

    if (finePointer) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      document.addEventListener('pointerleave', onPointerLeave);
    }

    onMotionPreferenceChange();

    this.destroyRef.onDestroy(() => {
      resizeObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      prefersReducedMotion.removeEventListener('change', onMotionPreferenceChange);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
      driver.dispose();
    });
  }
}
