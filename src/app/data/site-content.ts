import { NavigationItem } from '../models/navigation-item.model';
import { SocialLink } from '../models/social-link.model';

/**
 * Central, configurable content for identity, contact and navigation.
 * Sections read from here so personal details are never hardcoded in markup.
 */

export const PERSONAL = {
  name: 'Tomás Córdoba Urquijo',
  role: 'Full Stack Web Developer',
  tagline: 'Building tools people actually use.',
  email: 'tommy.cormo@gmail.com',
  username: 'T-cordoba',
} as const;

/**
 * Phrases cycled by the hero's typing animation. The first one is shown
 * statically under `prefers-reduced-motion`, so keep the strongest line first.
 */
export const TAGLINES: readonly string[] = [
  PERSONAL.tagline,
  'Engineering experiences, not just interfaces.',
  'Always learning. Always building.',
];

/**
 * Résumé download. `url` is intentionally empty until the file exists — the
 * hero renders the button as a placeholder and explains that in a toast.
 */
export const RESUME = {
  label: 'Download CV',
  url: '',
} as const;

/** Professional bio, one entry per rendered paragraph. */
export const ABOUT_PARAGRAPHS: readonly string[] = [
  'I am a fourth year Computer Engineering student at Universidad de Medellín, ' +
    'passionate about software engineering, web technologies and solving ' +
    'real-world problems.',
  'Throughout my degree I have participated in academic, personal and ' +
    'professional software projects. Constantly improving my technical skills ' +
    'and development practices, and caring as much about how something is built ' +
    'as about what it does.',
];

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

export const NAVIGATION_ITEMS: readonly NavigationItem[] = [
  { label: 'Home', sectionId: 'home' },
  { label: 'About Me', sectionId: 'about' },
  { label: 'Projects', sectionId: 'projects' },
  { label: 'Contact', sectionId: 'contact' },
];
