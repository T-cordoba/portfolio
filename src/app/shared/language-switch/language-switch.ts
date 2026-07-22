import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SITE_COPY } from '../../data/i18n/site-copy';
import { Locale, LOCALES } from '../../models/locale.model';
import { LocaleService } from '../locale.service';

interface LanguageOption {
  readonly locale: Locale;
  /** Two-letter code shown on the segment. */
  readonly code: string;
  /** Endonym, used for the accessible label — always in its own language. */
  readonly name: string;
}

/**
 * Two-segment language selector: a recessed track with the active locale raised
 * out of it, so the current choice reads as a physically depressed key.
 *
 * Both options are always rendered as real buttons — a single toggle would have
 * to name the language it switches *to*, which is unreadable to anyone who does
 * not already speak it.
 */
@Component({
  selector: 'app-language-switch',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="switch" role="group" [attr.aria-label]="copy().nav.language">
      @for (option of options; track option.locale) {
        <button
          class="switch__option"
          type="button"
          [class.is-active]="locale() === option.locale"
          [attr.aria-pressed]="locale() === option.locale"
          [attr.aria-label]="copy().nav.switchTo(option.name)"
          (click)="select(option.locale)"
        >
          {{ option.code }}
        </button>
      }
    </div>
  `,
  styleUrl: './language-switch.scss',
})
export class LanguageSwitch {
  private readonly locales = inject(LocaleService);

  protected readonly locale = this.locales.locale;
  protected readonly copy = this.locales.copy;

  protected readonly options: readonly LanguageOption[] = LOCALES.map((locale) => ({
    locale,
    code: locale.toUpperCase(),
    name: SITE_COPY[locale].localeName,
  }));

  protected select(locale: Locale): void {
    this.locales.set(locale);
  }
}
