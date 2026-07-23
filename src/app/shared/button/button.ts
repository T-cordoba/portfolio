import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';

export type ButtonVariant = 'neutral' | 'accent' | 'success' | 'danger';
export type ButtonSize = 'md' | 'lg';

@Component({
  selector: 'app-button',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgTemplateOutlet],
  templateUrl: './button.html',
  styleUrl: './button.scss',
})
export class Button {
  readonly href = input<string>();
  readonly variant = input<ButtonVariant>('neutral');
  readonly size = input<ButtonSize>('md');
  readonly type = input<'button' | 'submit'>('button');
  readonly disabled = input(false);
  readonly ariaLabel = input<string>();

  readonly action = output<void>();

  protected readonly isExternal = computed(() => /^https?:\/\//.test(this.href() ?? ''));
  protected readonly target = computed(() => (this.isExternal() ? '_blank' : null));
  protected readonly rel = computed(() => (this.isExternal() ? 'noopener noreferrer' : null));

  protected onActivate(): void {
    if (!this.disabled()) {
      this.action.emit();
    }
  }
}
