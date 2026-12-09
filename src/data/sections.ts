import { PROFILE } from './projects';

export type SectionId = 'about' | 'projects' | 'tech' | 'contact';

export interface TechGroup {
  category: string;
  items: string[];
}

export interface SectionLink {
  label: string;
  url: string;
}

export interface PortfolioSection {
  id: SectionId;
  label: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  techGroups?: TechGroup[];
  links?: SectionLink[];
  position: [number, number, number];
  color: string;
}

export const SECTIONS: PortfolioSection[] = [
  {
    id: 'about',
    label: 'Sobre mí',
    title: PROFILE.name,
    subtitle: `${PROFILE.role} · ${PROFILE.location}`,
    description:
      'Desarrollador fullstack con base en Granada especializado en aplicaciones web, desarrollo móvil multiplataforma e integración práctica de inteligencia artificial. Combino trabajo para entidades y clientes locales con el desarrollo de productos propios orientados a resolver problemas cotidianos con arquitecturas limpias y mantenibles.',
    highlights: [
      'Entrega de soluciones completas para entorno local (ayuntamientos, clubes deportivos y empresas de servicios), desde la toma de requisitos hasta el despliegue.',
      'Desarrollo de producto propio end-to-end (Vence) cubriendo web, app móvil, autenticación, base de datos y notificaciones automatizadas.',
      'Diseño de sistemas con enfoque móvil primero en Figma, tipado estricto en TypeScript y cumplimiento normativo (RGPD y accesibilidad).',
    ],
    links: [
      { label: 'GitHub', url: PROFILE.github },
      { label: 'LinkedIn', url: PROFILE.linkedin },
    ],
    position: [-4.4, 0, 0],
    color: '#38bdf8',
  },
  {
    id: 'projects',
    label: 'Proyectos',
    title: 'Proyectos destacados',
    subtitle: 'Explora las 4 islas de proyectos reales',
    description:
      'Selección de desarrollos web y móviles en producción o fase avanzada, tanto para clientes reales como productos propios.',
    highlights: [
      'Cada proyecto dispone de su propia isla interactiva y ficha técnica completa.',
      'Contenido íntegramente accesible desde la Vista 2D.',
    ],
    position: [4.4, 0, 0],
    color: '#818cf8',
  },
  {
    id: 'tech',
    label: 'Tecnologías',
    title: 'Stack y criterio técnico',
    subtitle: 'Arquitectura adaptada a cada necesidad operativa',
    description:
      'Trabajo con un conjunto consolidado de herramientas seleccionadas por su fiabilidad, coste operativo y facilidad de mantenimiento. Elijo entre soluciones gestionadas o infraestructura autohospedada en función de los requisitos reales del cliente y la privacidad de los datos.',
    highlights: [
      'Aplicaciones web con panel y datos en tiempo real: Next.js (App Router) + TypeScript + Tailwind CSS + Supabase.',
      'Proyectos autohospedados sin dependencias externas: Next.js + SQLite con Drizzle ORM desplegados en VPS.',
      'Aplicaciones móviles y experiencias 3D: Expo / React Native para iOS y Android, y Three.js con React Three Fiber en web.',
    ],
    techGroups: [
      {
        category: 'Frontend & 3D',
        items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Three.js', 'React Three Fiber'],
      },
      {
        category: 'Backend & Datos',
        items: ['Supabase', 'PostgreSQL', 'SQLite', 'Drizzle ORM'],
      },
      {
        category: 'Móvil',
        items: ['Expo', 'React Native', 'Expo Router', 'NativeWind'],
      },
      {
        category: 'IA & Calidad',
        items: ['Python', 'LangChain', 'LangGraph', 'Vite', 'Vitest', 'Git / GitHub', 'Figma'],
      },
    ],
    position: [0, 0, -4.4],
    color: '#10b981',
  },
  {
    id: 'contact',
    label: 'Contacto',
    title: 'Contacto profesional',
    subtitle: `Disponible para proyectos y colaboraciones · ${PROFILE.location}`,
    description:
      'Abierto a oportunidades técnicas, desarrollo de aplicaciones web o móviles a medida y colaboraciones en proyectos que integren automatización o inteligencia artificial. Trabajo con alcance cerrado, comunicación directa y despliegue continuo desde las primeras iteraciones.',
    highlights: [
      'Desarrollo fullstack a medida para pymes, clubes y entidades locales con mantenimiento continuo.',
      'Revisión de código, arquitectura de datos y prototipado funcional en plazos acotados.',
    ],
    links: [
      { label: 'GitHub', url: PROFILE.github },
      { label: 'LinkedIn', url: PROFILE.linkedin },
      { label: 'Enviar correo', url: 'mailto:polhm25@gmail.com' },
    ],
    position: [0, 0, 4.4],
    color: '#f59e0b',
  },
];
