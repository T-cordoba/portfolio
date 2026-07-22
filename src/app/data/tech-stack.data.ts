import { TechnologyGroup } from '../models/tech-stack.model';

/** Grouped technology stacks shown in the About section. Titles come from the copy. */
export const TECH_STACK_GROUPS: readonly TechnologyGroup[] = [
  {
    id: 'languages',
    technologies: [
      { icon: 'typescript', name: 'TypeScript' },
      { icon: 'javascript', name: 'JavaScript' },
      { icon: 'python', name: 'Python' },
      { icon: 'html5', name: 'HTML5' },
      { icon: 'css3', name: 'CSS3' },
    ],
  },
  {
    id: 'frameworks',
    technologies: [
      { icon: 'nextdotjs', name: 'Next.js' },
      { icon: 'angular', name: 'Angular' },
      { icon: 'react', name: 'React' },
      { icon: 'nestjs', name: 'NestJS' },
      { icon: 'tailwindcss', name: 'Tailwind CSS' },
    ],
  },
  {
    id: 'tools',
    technologies: [
      { icon: 'vscode', name: 'VS Code' },
      { icon: 'git', name: 'Git' },
      { icon: 'nodedotjs', name: 'Node.js' },
      { icon: 'npm', name: 'npm' },
      { icon: 'pnpm', name: 'pnpm' },
      { icon: 'vite', name: 'Vite' },
      { icon: 'mysql', name: 'MySQL' },
      { icon: 'supabase', name: 'Supabase' },
      { icon: 'mongodb', name: 'MongoDB' },
      { icon: 'vercel', name: 'Vercel' },
      { icon: 'figma', name: 'Figma' },
    ],
  },
];
