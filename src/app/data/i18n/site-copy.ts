import { Translated } from '../../models/locale.model';
import { EN } from './en';
import { ES } from './es';
import { SiteCopy } from './site-copy.model';

/** Every locale's copy. `Translated` forces one entry per `Locale`. */
export const SITE_COPY: Translated<SiteCopy> = {
  en: EN,
  es: ES,
};

export type { SiteCopy };
