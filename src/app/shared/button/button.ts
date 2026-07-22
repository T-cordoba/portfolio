import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';

export type ButtonVariant = 'neutral' | 'accent' | 'success' | 'danger';
export type ButtonSize = 'md' | 'lg';

/**
 * A physical, skeuomorphic button — convex polymer body with a top highlight,
 * bottom bevel, layered ambient shadow and a tactile pressed state.
 *
 * Renders a native `<a>` when `href` is provided (navigation / external links)
 * and a native `<button>` otherwise (in which case it emits `action`). Content
 * is projected, so callers compose an optional icon and a label inside it.
 */
@Component({
  selector: 'app-button',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgTemplateOutlet],
  templateUrl: './button.html',
  styleUrl: './button.scss',
})
export class Button {
  /** When set, the button renders as an anchor to this destination. */
  readonly href = input<string>();
  readonly variant = input<ButtonVariant>('neutral');
  readonly size = input<ButtonSize>('md');
  readonly type = input<'button' | 'submit'>('button');
  readonly disabled = input(false);
  /** Explicit accessible label (falls back to projected text content). */
  readonly ariaLabel = input<string>();

  readonly action = output<void>();

  /** External http(s) links open in a new, safely-rel'd tab. */
  protected readonly isExternal = computed(() => /^https?:\/\//.test(this.href() ?? ''));
  protected readonly target = computed(() => (this.isExternal() ? '_blank' : null));
  protected readonly rel = computed(() => (this.isExternal() ? 'noopener noreferrer' : null));

  protected onActivate(): void {
    if (!this.disabled()) {
      this.action.emit();
    }
  }
}
