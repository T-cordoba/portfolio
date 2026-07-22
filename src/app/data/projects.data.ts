import { Project } from '../models/project.model';

/** Showcased projects, rendered as alternating full-width cards. */
export const PROJECTS: readonly Project[] = [
  {
    id: 'ledger',
    title: 'Ledger — Personal Finance',
    description:
      'A focused budgeting workspace that turns raw bank exports into clear, ' +
      'actionable insight. Built with a typed Angular front end and a NestJS API, ' +
      'it emphasises fast entry, honest numbers and a calm, distraction-free UI.',
    tags: ['Angular', 'NestJS', 'PostgreSQL'],
    previewUrl: 'ledger.app',
    previewImage: 'images/projects/ledger.svg',
    repository: { label: 'Repository', url: 'https://github.com/' },
    liveDemo: { label: 'Live Demo', url: 'https://github.com/' },
  },
  {
    id: 'atlas',
    title: 'Atlas — Study Planner',
    description:
      'A planning tool for university students that maps courses, deadlines and ' +
      'study sessions onto a single timeline. Designed around real academic ' +
      'workflows, it keeps a full semester legible at a glance.',
    tags: ['Next.js', 'TypeScript', 'Supabase'],
    previewUrl: 'atlas.study',
    previewImage: 'images/projects/atlas.svg',
    repository: { label: 'Repository', url: 'https://github.com/' },
    liveDemo: { label: 'Live Demo', url: 'https://github.com/' },
  },
  {
    id: 'signal',
    title: 'Signal — API Monitor',
    description:
      'A lightweight uptime and latency monitor for small teams. It polls ' +
      'endpoints on a schedule, records response health over time and surfaces ' +
      'incidents through a compact, information-dense dashboard.',
    tags: ['React', 'Node.js', 'MongoDB'],
    previewUrl: 'signal.dev',
    previewImage: 'images/projects/signal.svg',
    repository: { label: 'Repository', url: 'https://github.com/' },
  },
];
