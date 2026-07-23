import { CausticsRenderer } from './caustics-renderer';
import type { CausticsCommand } from './caustics-protocol';

const MIN_FPS = 30;
const MAX_FPS = 60;

/** Half the display's refresh, clamped: a refresh measured under load reads low. */
function targetFps(refreshHz: number): number {
  return Math.min(MAX_FPS, Math.max(MIN_FPS, refreshHz / 2));
}

export function createCausticsDriver(canvas: HTMLCanvasElement, refreshHz: number): CausticsDriver {
  if (typeof Worker !== 'undefined' && typeof canvas.transferControlToOffscreen === 'function') {
    try {
      return new WorkerCausticsDriver(canvas, refreshHz);
    } catch {
      // Only reachable before the transfer; afterwards the canvas is spent.
    }
  }
  return new MainThreadCausticsDriver(canvas, refreshHz);
}

export interface CausticsDriver {
  resize(cssWidth: number, cssHeight: number, devicePixelRatio: number): void;
  setPointer(x: number, y: number, cssWidth: number, cssHeight: number): void;
  clearPointer(): void;
  play(): void;
  pause(): void;
  renderStill(): void;
  dispose(): void;
}

/**
 * Runs the shader on a worker thread, where scroll, layout and change detection
 * cannot delay it. Requires `transferControlToOffscreen`.
 */
export class WorkerCausticsDriver implements CausticsDriver {
  private readonly worker: Worker;

  constructor(canvas: HTMLCanvasElement, refreshHz: number) {
    this.worker = new Worker(new URL('./caustics.worker', import.meta.url), { type: 'module' });

    const offscreen = canvas.transferControlToOffscreen();
    this.worker.postMessage(
      { type: 'init', canvas: offscreen, frameInterval: 1000 / targetFps(refreshHz) },
      [offscreen],
    );
  }

  resize(cssWidth: number, cssHeight: number, devicePixelRatio: number): void {
    this.post({ type: 'resize', cssWidth, cssHeight, devicePixelRatio });
  }

  setPointer(x: number, y: number, cssWidth: number, cssHeight: number): void {
    this.post({ type: 'pointer', x, y, cssWidth, cssHeight });
  }

  clearPointer(): void {
    this.post({ type: 'pointerLeave' });
  }

  play(): void {
    this.post({ type: 'play' });
  }

  pause(): void {
    this.post({ type: 'pause' });
  }

  renderStill(): void {
    this.post({ type: 'still' });
  }

  dispose(): void {
    this.worker.terminate();
  }

  private post(command: CausticsCommand): void {
    this.worker.postMessage(command);
  }
}

/** Fallback for browsers without OffscreenCanvas: the shader shares the main thread. */
export class MainThreadCausticsDriver implements CausticsDriver {
  private readonly renderer: CausticsRenderer;
  private readonly divisor: number;

  private handle = 0;
  private elapsed = 0;
  private resumedAt = 0;

  constructor(canvas: HTMLCanvasElement, refreshHz: number) {
    this.renderer = new CausticsRenderer(canvas);
    // Counting frames rather than comparing timestamps: a time comparison drifts
    // against rAF's own quantisation and skips to the frame after next.
    this.divisor = Math.max(2, Math.ceil(refreshHz / MAX_FPS));
  }

  resize(cssWidth: number, cssHeight: number, devicePixelRatio: number): void {
    this.renderer.resize(cssWidth, cssHeight, devicePixelRatio);
  }

  setPointer(x: number, y: number, cssWidth: number, cssHeight: number): void {
    this.renderer.setPointer(x, y, cssWidth, cssHeight);
  }

  clearPointer(): void {
    this.renderer.clearPointer();
  }

  play(): void {
    if (this.handle) {
      return;
    }
    this.resumedAt = performance.now();

    let frame = 0;
    const tick = () => {
      this.handle = requestAnimationFrame(tick);
      if (frame++ % this.divisor === 0) {
        this.draw();
      }
    };
    this.handle = requestAnimationFrame(tick);
  }

  pause(): void {
    if (!this.handle) {
      return;
    }
    this.elapsed += performance.now() - this.resumedAt;
    cancelAnimationFrame(this.handle);
    this.handle = 0;
  }

  renderStill(): void {
    this.pause();
    this.draw();
  }

  dispose(): void {
    this.pause();
    this.renderer.dispose();
  }

  private draw(): void {
    const time = this.handle ? this.elapsed + performance.now() - this.resumedAt : this.elapsed;
    this.renderer.render(time / 1000);
  }
}
