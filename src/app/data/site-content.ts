import { SectionId } from '../models/section.model';
import { SocialLink } from '../models/social-link.model';

export const PERSONAL = {
  name: 'Tomás Córdoba Urquijo',
  email: 'tommy.cormo@gmail.com',
  username: 'T-cordoba',
} as const;

export const RESUME = {
  url: '',
} as const;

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

export const NAVIGATION_ITEMS: readonly SectionId[] = ['home', 'about', 'projects', 'contact'];
