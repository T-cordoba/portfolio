import { SiteCopy } from './site-copy.model';

export const ES: SiteCopy = {
  localeName: 'Español',
  role: 'Desarrollador Web Full Stack',

  meta: {
    title: 'Tomás Córdoba Urquijo - Desarrollador Web Full Stack',
    description:
      'Tomás Córdoba Urquijo - Desarrollador Web Full Stack y estudiante de ' +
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
    resumePending: 'CV próximamente - aún no está publicado.',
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
    privateSourceLabel: 'Código privado',
    privateSiteLabel: 'Producto privado',
    previewAlt: (project) => `Vista previa de ${project}`,
    openInNewTab: (url) => `Abrir ${url} en una pestaña nueva`,
    actionAria: (action, project) => `${action} - ${project}`,
    items: {
      lymon: {
        title: 'Lymon - Plataforma de reserva directa',
        description:
          'Una plataforma hotelera que permite a los alojamientos independientes recibir ' +
          'reservas directas, sin intermediarios ni comisiones ocultas. Su panel LyHost ' +
          'reúne reservas, historial de huéspedes, turnos del equipo y finanzas en un ' +
          'solo sistema, y da a cada propiedad su propia página de reservas con su ' +
          'identidad. Construida en una startup con Angular sobre arquitectura limpia, ' +
          'de modo que el dominio no depende del framework que lo rodea.',
      },
      'beverage-ledger': {
        title: 'Beverage Ledger - Inventario para casinos',
        description:
          'Un sistema de inventario para operaciones de bebidas en casinos premium: ' +
          'control de botellas y cajas, trazabilidad completa de cada movimiento, ' +
          'analítica sobre rangos de fechas y facturación en PDF con la identidad del ' +
          'casino. Next.js con server actions sobre una base Postgres serverless, en una ' +
          'interfaz en negro y dorado a la altura del salón donde opera.',
      },
      'notarias-sabado': {
        title: 'Notarías Sábado - Consulta de atención sabatina',
        description:
          'El Supernotariado publica qué notarías atienden los sábados, pero su sitio ' +
          'oficial es difícil de navegar y los registros llegan duplicados y ' +
          'desactualizados. Esta app consulta esa fuente en vivo, filtra el ruido y la ' +
          'hace buscable por fecha, departamento y ciudad. Open source, con 100 en todas ' +
          'las categorías de Lighthouse y presencia en el top 50 de Google al día ' +
          'siguiente del lanzamiento.',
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
    copyFailure: 'No se pudo copiar - la dirección está arriba.',
  },

  toast: {
    dismiss: 'Cerrar notificación',
  },
};
