import { computed, effect, Injectable, signal } from '@angular/core';
import { SITE_COPY } from '../data/i18n/site-copy';
import { DEFAULT_LOCALE, isLocale, Locale } from '../models/locale.model';

const STORAGE_KEY = 'portfolio-locale';

/**
 * The active language, and the copy that follows from it.
 *
 * Runtime rather than build-time (`@angular/localize`): switching must not
 * reload the page, which would restart the hero entrance and drop the shader.
 * Because `copy` is a computed signal, a switch re-renders only the bindings
 * that actually read it — no reload, no subscriptions, no `async` pipe.
 */
@Injectable({ providedIn: 'root' })
export class LocaleService {
  private readonly current = signal<Locale>(detectLocale());

  readonly locale = this.current.asReadonly();
  readonly copy = computed(() => SITE_COPY[this.current()]);

  constructor() {
    effect(() => {
      const locale = this.current();
      const { meta } = this.copy();

      // The document itself is translated content: `lang` drives screen-reader
      // pronunciation and hyphenation, and the title/description are what a
      // shared link shows.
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

/** A stored choice wins; otherwise the browser's ranked preferences decide. */
function detectLocale(): Locale {
  const stored = read();
  if (isLocale(stored)) {
    return stored;
  }

  const preferences = navigator.languages?.length
    ? navigator.languages
    : [navigator.language];

  for (const tag of preferences) {
    // Match on the primary subtag, so `es-CO` and `es-419` both resolve to `es`.
    const base = tag.toLowerCase().split('-')[0];
    if (isLocale(base)) {
      return base;
    }
  }

  return DEFAULT_LOCALE;
}

// Storage access is wrapped: it throws outright in Safari's private mode and
// wherever cookies are blocked, and a failed preference must not break boot.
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
    // Preference simply will not survive the session.
  }
}
