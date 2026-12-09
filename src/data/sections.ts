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
      'Desarrollador fullstack con base en Granada, enfocado en construir productos web y móviles claros, mantenibles y útiles tanto para clientes locales como en proyectos propios.',
    highlights: [
      'Proyectos reales para ayuntamientos, clubes deportivos y empresas locales (Web Padel Reservas, Club Fútbol Sala).',
      'Desarrollo de productos propios multiplataforma como Vence y diseño de soluciones como App Dragonboat.',
      'Formación especializada en IA aplicada (LangChain, LangGraph) orientada a flujos prácticos.',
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
      'Accede al archipiélago de proyectos para ver en detalle Vence, Web Padel Reservas, Club Fútbol Sala y App Dragonboat.',
    highlights: [
      'Cada proyecto cuenta con su propia isla interactiva y ficha técnica.',
      'Mismo contenido disponible en Vista 2D accesible.',
    ],
    position: [4.4, 0, 0],
    color: '#818cf8',
  },
  {
    id: 'tech',
    label: 'Tecnologías',
    title: 'Stack y herramientas',
    subtitle: 'Tecnologías habituales según el tipo de proyecto',
    description:
      'Selección pragmática de herramientas web, móvil, datos e inteligencia artificial priorizando mantenibilidad, tipado y experiencia de usuario.',
    highlights: [
      'Web con datos y panel: Next.js + TypeScript + Tailwind + Supabase.',
      'Sin servicios externos: Next.js + SQLite (Drizzle) en VPS propio.',
      'Móvil multiplataforma con Expo y escena 3D con Three.js / React Three Fiber.',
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
        category: 'IA & Herramientas',
        items: ['Python', 'LangChain', 'LangGraph', 'Vite', 'Vitest', 'Git / GitHub', 'Figma'],
      },
    ],
    position: [0, 0, -4.4],
    color: '#10b981',
  },
  {
    id: 'contact',
    label: 'Contacto',
    title: 'Hablemos',
    subtitle: `Disponible para proyectos y colaboraciones · ${PROFILE.location}`,
    description:
      'Si necesitas desarrollar una aplicación web, una app móvil o colaborar en un proyecto técnico con IA, puedes escribirme o revisar mi trabajo en estos canales.',
    highlights: [
      'Desarrollo web a medida para entidades locales, clubes y pymes.',
      'Prototipado rápido con Figma y despliegue continuo desde el primer día.',
    ],
    links: [
      { label: 'GitHub', url: PROFILE.github },
      { label: 'LinkedIn', url: PROFILE.linkedin },
      { label: 'Email', url: 'mailto:polhm25@gmail.com' },
    ],
    position: [0, 0, 4.4],
    color: '#f59e0b',
  },
];
