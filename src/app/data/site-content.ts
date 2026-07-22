import { SectionId } from '../models/section.model';
import { SocialLink } from '../models/social-link.model';

/**
 * Locale-independent identity, contact and navigation data.
 *
 * Anything with words in it — the role, taglines, bio, section titles, button
 * labels — lives in `data/i18n/` instead, so nothing is duplicated per language.
 */

export const PERSONAL = {
  name: 'Tomás Córdoba Urquijo',
  email: 'tommy.cormo@gmail.com',
  username: 'T-cordoba',
} as const;

/**
 * Résumé download. `url` is intentionally empty until the file exists — the
 * hero renders the button as a placeholder and explains that in a toast.
 */
export const RESUME = {
  url: '',
} as const;

/** Network names are proper nouns, so the labels are the same in every locale. */
export const SOCIAL_LINKS = {
  github: {
    label: 'GitHub',
    url: 'https://github.com/T-cordoba',
    icon: 'github',
  },
  linkedin: {
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/tomas-c%C3%B3rdoba/',
    icon: 'linkedin',
  },
} as const satisfies Record<string, SocialLink>;

/** Navigation order. Labels are resolved from the active locale's copy. */
export const NAVIGATION_ITEMS: readonly SectionId[] = ['home', 'about', 'projects', 'contact'];
