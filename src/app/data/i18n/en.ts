import { SiteCopy } from './site-copy.model';

export const EN: SiteCopy = {
  localeName: 'English',
  role: 'Full Stack Web Developer',

  meta: {
    title: 'Tomás Córdoba Urquijo - Full Stack Web Developer',
    description:
      'Tomás Córdoba Urquijo - Full Stack Web Developer and Computer Engineering ' +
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
    resumePending: 'CV coming soon - it is not published yet.',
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
    privateSourceLabel: 'Private source',
    privateSiteLabel: 'Private product',
    previewAlt: (project) => `Preview of ${project}`,
    openInNewTab: (url) => `Open ${url} in a new tab`,
    actionAria: (action, project) => `${action} - ${project}`,
    items: {
      lymon: {
        title: 'Lymon - Direct Booking Platform',
        description:
          'A hospitality platform that lets independent hotels take bookings directly, ' +
          'without intermediaries or hidden commission. Its LyHost panel joins ' +
          'reservations, guest history, staff shifts and finances into one system, and ' +
          'gives every property its own branded booking page. Built at a startup with ' +
          'Angular on a clean architecture, so the domain stays independent of the ' +
          'framework around it.',
      },
      'beverage-ledger': {
        title: 'Beverage Ledger - Casino Inventory System',
        description:
          'An inventory system for premium casino beverage operations: bottle and case ' +
          'tracking, a full audit trail of every movement, analytics over custom date ' +
          'ranges and branded PDF invoicing. Next.js with server actions over a ' +
          'serverless Postgres database, in a gold-and-black interface built to match ' +
          'the floor it runs on.',
      },
      'notarias-sabado': {
        title: 'Notarías Sábado - Public Records Finder',
        description:
          'Colombia’s Supernotariado publishes which notary offices open on Saturdays, ' +
          'but the official site is hard to navigate and its records arrive duplicated ' +
          'and stale. This app scrapes that source live, filters the noise and makes it ' +
          'searchable by date, department and city. Open source, scoring 100 across ' +
          'every Lighthouse category and ranking in Google’s top 50 within a day of ' +
          'launch.',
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
    copyFailure: 'Could not copy - the address is above.',
  },

  toast: {
    dismiss: 'Dismiss notification',
  },
};
