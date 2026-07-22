import { Project } from '../models/project.model';

/**
 * Showcased projects, rendered as alternating full-width cards.
 *
 * Only the locale-independent half lives here; each project's title and
 * description come from `data/i18n`, keyed by `id`.
 */
export const PROJECTS: readonly Project[] = [
  {
    id: 'ledger',
    tags: ['Angular', 'NestJS', 'PostgreSQL'],
    previewUrl: 'ledger.app',
    previewImage: 'images/projects/ledger.svg',
    repository: 'https://github.com/',
    liveDemo: 'https://github.com/',
  },
  {
    id: 'atlas',
    tags: ['Next.js', 'TypeScript', 'Supabase'],
    previewUrl: 'atlas.study',
    previewImage: 'images/projects/atlas.svg',
    repository: 'https://github.com/',
    liveDemo: 'https://github.com/',
  },
  {
    id: 'signal',
    tags: ['React', 'Node.js', 'MongoDB'],
    previewUrl: 'signal.dev',
    previewImage: 'images/projects/signal.svg',
    repository: 'https://github.com/',
  },
];
