import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * Section heading with a monospaced accent "kicker" above the title.
 * Used consistently at the top of every content section.
 */
@Component({
  selector: 'app-section-title',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (kicker(); as kickerText) {
      <p class="kicker">
        @if (index(); as indexLabel) {
          <span class="kicker__index">{{ indexLabel }}</span>
        }
        {{ kickerText }}
      </p>
    }
    <h2 class="title" [id]="titleId() ?? null">{{ title() }}</h2>
    @if (subtitle(); as subtitleText) {
      <p class="subtitle">{{ subtitleText }}</p>
    }
  `,
  styleUrl: './section-title.scss',
})
export class SectionTitle {
  readonly kicker = input<string>();
  /** Optional two-digit section index shown before the kicker (e.g. "01"). */
  readonly index = input<string>();
  readonly title = input.required<string>();
  readonly subtitle = input<string>();
  /** Optional id applied to the heading (useful for aria-labelledby). */
  readonly titleId = input<string>();
}
