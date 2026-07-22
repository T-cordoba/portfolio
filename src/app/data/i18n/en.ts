import { SiteCopy } from './site-copy.model';

export const EN: SiteCopy = {
  localeName: 'English',
  role: 'Full Stack Web Developer',

  meta: {
    title: 'Tomás Córdoba Urquijo — Full Stack Web Developer',
    description:
      'Tomás Córdoba Urquijo — Full Stack Web Developer and Computer Engineering ' +
      'student building tools people actually use.',
  },

  skipLink: 'Skip to content',

  nav: {
    landmark: 'Primary',
    items: {
      home: 'Home',
      about: 'About Me',
      projects: 'Projects',
      contact: 'Contact',
    },
    backToTop: 'back to top',
    toggleMenu: 'Toggle navigation menu',
    language: 'Language',
    switchTo: (language) => `Switch to ${language}`,
  },

  hero: {
    taglines: [
      'Building tools people actually use.',
      'Engineering experiences, not just interfaces.',
      'Always learning. Always building.',
    ],
    resumeLabel: 'Download CV',
    resumePending: 'CV coming soon — it is not published yet.',
    scrollHint: 'See more',
    scrollHintAria: 'Scroll to the next section',
    profileAria: (network) => `${network} profile`,
  },

  about: {
    kicker: 'About Me',
    title: 'Engineering with intent',
    paragraphs: [
      'I am a fourth year Computer Engineering student at Universidad de Medellín, ' +
        'passionate about software engineering, web technologies and solving ' +
        'real-world problems.',
      'Throughout my degree I have participated in academic, personal and ' +
        'professional software projects. Constantly improving my technical skills ' +
        'and development practices, and caring as much about how something is built ' +
        'as about what it does.',
    ],
    groups: {
      languages: 'Languages',
      frameworks: 'Frameworks',
      tools: 'Tools',
    },
  },

  projects: {
    kicker: 'Projects',
    title: 'Selected work',
    subtitle: 'A few projects where design and engineering had to meet in the middle.',
    repositoryLabel: 'Repository',
    liveDemoLabel: 'Live Demo',
    previewAlt: (project) => `Preview of ${project}`,
    openInNewTab: (url) => `Open ${url} in a new tab`,
    actionAria: (action, project) => `${action} — ${project}`,
    items: {
      ledger: {
        title: 'Ledger — Personal Finance',
        description:
          'A focused budgeting workspace that turns raw bank exports into clear, ' +
          'actionable insight. Built with a typed Angular front end and a NestJS API, ' +
          'it emphasises fast entry, honest numbers and a calm, distraction-free UI.',
      },
      atlas: {
        title: 'Atlas — Study Planner',
        description:
          'A planning tool for university students that maps courses, deadlines and ' +
          'study sessions onto a single timeline. Designed around real academic ' +
          'workflows, it keeps a full semester legible at a glance.',
      },
      signal: {
        title: 'Signal — API Monitor',
        description:
          'A lightweight uptime and latency monitor for small teams. It polls ' +
          'endpoints on a schedule, records response health over time and surfaces ' +
          'incidents through a compact, information-dense dashboard.',
      },
    },
  },

  contact: {
    kicker: 'Contact',
    title: 'Let’s build something',
    subtitle: 'Open to internships, freelance work and interesting collaborations.',
    emailLabel: 'Email',
    openProfile: 'Open Profile',
    openProfileAria: 'Open LinkedIn profile',
    copyEmail: 'Copy Email',
    copyEmailAria: 'Copy email address to clipboard',
    copySuccess: 'Email copied to clipboard',
    copyFailure: 'Could not copy — the address is above.',
  },

  toast: {
    dismiss: 'Dismiss notification',
  },
};
