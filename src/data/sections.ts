import { PROFILE } from './projects';

export type SectionId = 'about' | 'tech' | 'contact';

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
      'Desarrollador Fullstack y especialista en IA afincado en Granada. Diseño y construyo aplicaciones web y móviles de principio a fin, combinando proyectos reales para clientes locales con productos propios y formación especializada en Inteligencia Artificial.',
    highlights: [
      'Desarrollo de soluciones reales para entidades y clientes locales (Web Padel Reservas, Club Fútbol Sala).',
      'Productos propios multiplataforma orientados a uso diario (Vence, App Dragonboat).',
      'Formación en Inteligencia Artificial aplicada a flujos de trabajo y agentes con Python, LangChain y LangGraph.',
    ],
    position: [0, 0, 0],
    color: '#38bdf8',
  },
  {
    id: 'tech',
    label: 'Tecnologías',
    title: 'Stack Tecnológico',
    subtitle: 'Web, móvil, datos e Inteligencia Artificial',
    description:
      'Herramientas que utilizo en producción para construir interfaces interactivas, backends fiables, apps móviles multiplataforma y flujos inteligentes.',
    highlights: [
      'Tipado estricto con TypeScript de extremo a extremo.',
      'Arquitecturas ligeras y mantenibles con foco en rendimiento y experiencia de usuario.',
    ],
    techGroups: [
      {
        category: 'Frontend',
        items: ['React', 'Next.js', 'TypeScript', 'Tailwind', 'Three.js/R3F'],
      },
      {
        category: 'Backend & Datos',
        items: ['Supabase', 'PostgreSQL', 'SQLite', 'Drizzle ORM'],
      },
      {
        category: 'Móvil',
        items: ['Expo', 'React Native', 'NativeWind'],
      },
      {
        category: 'IA & Herramientas',
        items: ['Python', 'LangChain', 'LangGraph', 'Vite', 'Vitest', 'Git/GitHub', 'Figma'],
      },
    ],
    position: [0, 0, -6.2],
    color: '#10b981',
  },
  {
    id: 'contact',
    label: 'Contacto',
    title: 'Hablemos',
    subtitle: `Disponible para proyectos y colaboraciones · ${PROFILE.location}`,
    description:
      'Si necesitas desarrollar una aplicación web o móvil, modernizar una herramienta interna o colaborar en un proyecto con IA, puedes escribirme directamente desde cualquiera de estos canales.',
    highlights: [
      `Base en ${PROFILE.location}, con disponibilidad para trabajo remoto y presencial.`,
      'Proyectos web y móviles a medida, MVPs y consultoría técnica.',
    ],
    links: [
      { label: 'GitHub', url: PROFILE.github },
      { label: 'LinkedIn', url: PROFILE.linkedin },
      { label: 'Correo', url: 'mailto:polhm25@gmail.com' },
    ],
    position: [0, 0, 6.2],
    color: '#f59e0b',
  },
];
