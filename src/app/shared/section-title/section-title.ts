import { ChangeDetectionStrategy, Component, input } from '@angular/core';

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
  readonly index = input<string>();
  readonly title = input.required<string>();
  readonly subtitle = input<string>();
  readonly titleId = input<string>();
}
