import { SiteCopy } from './site-copy.model';

export const ES: SiteCopy = {
  localeName: 'Español',
  role: 'Desarrollador Web Full Stack',

  meta: {
    title: 'Tomás Córdoba Urquijo — Desarrollador Web Full Stack',
    description:
      'Tomás Córdoba Urquijo — Desarrollador Web Full Stack y estudiante de ' +
      'Ingeniería de Sistemas que construye herramientas que la gente realmente usa.',
  },

  skipLink: 'Saltar al contenido',

  nav: {
    landmark: 'Principal',
    items: {
      home: 'Inicio',
      about: 'Sobre mí',
      projects: 'Proyectos',
      contact: 'Contacto',
    },
    backToTop: 'volver al inicio',
    toggleMenu: 'Abrir o cerrar el menú de navegación',
    language: 'Idioma',
    switchTo: (language) => `Cambiar a ${language}`,
  },

  hero: {
    taglines: [
      'Construyo herramientas que la gente realmente usa.',
      'Diseño experiencias, no solo interfaces.',
      'Siempre aprendiendo. Siempre construyendo.',
    ],
    resumeLabel: 'Descargar CV',
    resumePending: 'CV próximamente — aún no está publicado.',
    scrollHint: 'Ver más',
    scrollHintAria: 'Desplazarse a la siguiente sección',
    profileAria: (network) => `Perfil de ${network}`,
  },

  about: {
    kicker: 'Sobre mí',
    title: 'Ingeniería con intención',
    paragraphs: [
      'Soy estudiante de cuarto año de Ingeniería de Sistemas en la Universidad de ' +
        'Medellín, apasionado por la ingeniería de software, las tecnologías web y la ' +
        'resolución de problemas reales.',
      'A lo largo de la carrera he participado en proyectos de software académicos, ' +
        'personales y profesionales. Mejoro constantemente mis habilidades técnicas y ' +
        'mis prácticas de desarrollo, y me importa tanto cómo está construido algo ' +
        'como lo que hace.',
    ],
    groups: {
      languages: 'Lenguajes',
      frameworks: 'Frameworks',
      tools: 'Herramientas',
    },
  },

  projects: {
    kicker: 'Proyectos',
    title: 'Trabajo seleccionado',
    subtitle: 'Algunos proyectos donde el diseño y la ingeniería tuvieron que encontrarse.',
    repositoryLabel: 'Repositorio',
    liveDemoLabel: 'Ver demo',
    previewAlt: (project) => `Vista previa de ${project}`,
    openInNewTab: (url) => `Abrir ${url} en una pestaña nueva`,
    actionAria: (action, project) => `${action} — ${project}`,
    items: {
      ledger: {
        title: 'Ledger — Finanzas personales',
        description:
          'Un espacio de presupuesto que convierte los extractos bancarios en ' +
          'información clara y accionable. Construido con un front end tipado en ' +
          'Angular y una API en NestJS, prioriza el registro rápido, las cifras ' +
          'honestas y una interfaz calmada y sin distracciones.',
      },
      atlas: {
        title: 'Atlas — Planificador de estudio',
        description:
          'Una herramienta de planificación para estudiantes universitarios que ubica ' +
          'materias, entregas y sesiones de estudio en una sola línea de tiempo. ' +
          'Diseñada sobre flujos académicos reales, mantiene legible un semestre ' +
          'completo de un vistazo.',
      },
      signal: {
        title: 'Signal — Monitor de APIs',
        description:
          'Un monitor ligero de disponibilidad y latencia para equipos pequeños. ' +
          'Consulta los endpoints de forma programada, registra la salud de las ' +
          'respuestas en el tiempo y expone los incidentes en un panel compacto y ' +
          'denso en información.',
      },
    },
  },

  contact: {
    kicker: 'Contacto',
    title: 'Construyamos algo',
    subtitle: 'Abierto a prácticas, trabajo freelance y colaboraciones interesantes.',
    emailLabel: 'Correo',
    openProfile: 'Ver perfil',
    openProfileAria: 'Abrir el perfil de LinkedIn',
    copyEmail: 'Copiar correo',
    copyEmailAria: 'Copiar la dirección de correo al portapapeles',
    copySuccess: 'Correo copiado al portapapeles',
    copyFailure: 'No se pudo copiar — la dirección está arriba.',
  },

  toast: {
    dismiss: 'Cerrar notificación',
  },
};
