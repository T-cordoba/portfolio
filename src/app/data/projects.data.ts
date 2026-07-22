import { Project } from '../models/project.model';

/** The locale-independent half; titles and descriptions come from `i18n`, keyed by `id`. */
export const PROJECTS: readonly Project[] = [
  {
    id: 'lymon',
    tags: ['Angular', 'TypeScript', 'Clean Architecture'],
    previewImage: 'images/projects/lymon.png',
    privateSource: true,
  },
  {
    id: 'beverage-ledger',
    tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'Tailwind CSS'],
    previewUrl: 'beverage-ledger.vercel.app',
    previewImage: 'images/projects/beverage-ledger.png',
    liveDemo: 'https://beverage-ledger.vercel.app/',
    privateSource: true,
  },
  {
    id: 'notarias-sabado',
    tags: ['Next.js', 'TypeScript', 'Web Scraping', 'SEO'],
    previewUrl: 'notarias-sabado.vercel.app',
    previewImage: 'images/projects/notarias-sabado.png',
    repository: 'https://github.com/T-cordoba/notarias-sabado',
    liveDemo: 'https://notarias-sabado.vercel.app/',
  },
];
