import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { SITE_COPY } from '../../data/i18n/site-copy';
import { Locale, LOCALES } from '../../models/locale.model';
import { LocaleService } from '../locale.service';

interface LanguageOption {
  readonly locale: Locale;
  /** Two-letter code shown on the segment. */
  readonly code: string;
  /** Endonym - always written in its own language. */
  readonly name: string;
}

/** Two-segment language selector; the active locale sits raised out of the track. */
@Component({
  selector: 'app-language-switch',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="switch"
      role="group"
      [attr.aria-label]="copy().nav.language"
      [style.--switch-count]="options.length"
      [style.--switch-active]="activeIndex()"
    >
      <span class="switch__thumb" aria-hidden="true"></span>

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

  /** Which segment the sliding thumb sits on. */
  protected readonly activeIndex = computed(() =>
    this.options.findIndex((option) => option.locale === this.locale()),
  );

  protected select(locale: Locale): void {
    this.locales.set(locale);
  }
}
