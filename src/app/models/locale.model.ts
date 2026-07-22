/** Locales the site ships copy for, in the order the switch presents them. */
export const LOCALES = ['en', 'es'] as const;

export type Locale = (typeof LOCALES)[number];

/** Fallback when nothing is stored and the browser asks for anything else. */
export const DEFAULT_LOCALE: Locale = 'en';

/** One value per locale. Every dictionary in `data/i18n` is shaped like this. */
export type Translated<T> = Readonly<Record<Locale, T>>;

export function isLocale(value: string | null | undefined): value is Locale {
  return value !== null && value !== undefined && LOCALES.includes(value as Locale);
}
