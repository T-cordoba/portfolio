export const LOCALES = ['en', 'es'] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'en';

export type Translated<T> = Readonly<Record<Locale, T>>;

export function isLocale(value: string | null | undefined): value is Locale {
  return value !== null && value !== undefined && LOCALES.includes(value as Locale);
}
