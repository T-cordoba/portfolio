import { computed, effect, Injectable, signal } from '@angular/core';
import { SITE_COPY } from '../data/i18n/site-copy';
import { DEFAULT_LOCALE, isLocale, Locale } from '../models/locale.model';

const STORAGE_KEY = 'portfolio-locale';

@Injectable({ providedIn: 'root' })
export class LocaleService {
  private readonly current = signal<Locale>(detectLocale());

  readonly locale = this.current.asReadonly();
  readonly copy = computed(() => SITE_COPY[this.current()]);

  constructor() {
    effect(() => {
      const locale = this.current();
      const { meta } = this.copy();

      document.documentElement.lang = locale;
      document.title = meta.title;
      document
        .querySelector('meta[name="description"]')
        ?.setAttribute('content', meta.description);

      persist(locale);
    });
  }

  set(locale: Locale): void {
    this.current.set(locale);
  }
}

function detectLocale(): Locale {
  const stored = read();
  if (isLocale(stored)) {
    return stored;
  }

  const preferences = navigator.languages?.length
    ? navigator.languages
    : [navigator.language];

  for (const tag of preferences) {
    const base = tag.toLowerCase().split('-')[0];
    if (isLocale(base)) {
      return base;
    }
  }

  return DEFAULT_LOCALE;
}

// Wrapped: storage throws outright in Safari private mode and with cookies blocked.
function read(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function persist(locale: Locale): void {
  try {
    localStorage.setItem(STORAGE_KEY, locale);
  } catch {
  }
}
