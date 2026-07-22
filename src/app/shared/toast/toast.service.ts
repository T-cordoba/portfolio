import { Injectable, signal } from '@angular/core';

export type ToastVariant = 'info' | 'success';

export interface Toast {
  readonly id: number;
  readonly message: string;
  readonly variant: ToastVariant;
  /** Lifetime in ms; drives both the dismiss timer and the progress bar. */
  readonly timeout: number;
  /**
   * Incremented whenever an identical toast is re-triggered. Used only to
   * restart the progress animation, which CSS cannot replay on its own.
   */
  readonly cycle: number;
  /** True while the exit transition plays, just before removal. */
  readonly leaving: boolean;
}

const DEFAULT_TIMEOUT = 2500;
/** Must match the exit transition in `toast-host.scss`. */
const EXIT_DURATION = 220;

/**
 * Minimal toast queue built on signals.
 *
 * Duplicates are never stacked: re-showing a message that is already on screen
 * restarts its timer and progress bar instead of adding a second card.
 */
@Injectable({ providedIn: 'root' })
export class ToastService {
  readonly toasts = signal<readonly Toast[]>([]);

  private nextId = 0;
  private readonly timers = new Map<number, ReturnType<typeof setTimeout>>();

  show(message: string, variant: ToastVariant = 'info', timeout = DEFAULT_TIMEOUT): void {
    const existing = this.toasts().find(
      (toast) => toast.message === message && toast.variant === variant && !toast.leaving,
    );

    if (existing) {
      // Prevent duplicates: bump the cycle (restarting the progress bar) and
      // give the toast a fresh lifetime.
      this.patch(existing.id, { cycle: existing.cycle + 1 });
      this.scheduleDismiss(existing.id, timeout);
      return;
    }

    const toast: Toast = {
      id: this.nextId++,
      message,
      variant,
      timeout,
      cycle: 0,
      leaving: false,
    };

    this.toasts.update((toasts) => [...toasts, toast]);
    this.scheduleDismiss(toast.id, timeout);
  }

  /** Start the exit transition, then remove the toast from the queue. */
  dismiss(id: number): void {
    const toast = this.toasts().find((candidate) => candidate.id === id);
    if (!toast || toast.leaving) {
      return;
    }

    this.clearTimer(id);
    this.patch(id, { leaving: true });
    this.timers.set(
      id,
      setTimeout(() => {
        this.clearTimer(id);
        this.toasts.update((toasts) => toasts.filter((candidate) => candidate.id !== id));
      }, EXIT_DURATION),
    );
  }

  private scheduleDismiss(id: number, timeout: number): void {
    this.clearTimer(id);
    this.timers.set(
      id,
      setTimeout(() => this.dismiss(id), timeout),
    );
  }

  private clearTimer(id: number): void {
    const timer = this.timers.get(id);
    if (timer !== undefined) {
      clearTimeout(timer);
      this.timers.delete(id);
    }
  }

  private patch(id: number, changes: Partial<Toast>): void {
    this.toasts.update((toasts) =>
      toasts.map((toast) => (toast.id === id ? { ...toast, ...changes } : toast)),
    );
  }
}
