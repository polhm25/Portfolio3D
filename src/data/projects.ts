export type ProjectKind = 'tower' | 'court' | 'arena' | 'hub';

export interface ProjectLink {
  label: string;
  url: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  problemSolved: string;
  stack: string[];
  status: string;
  year: string;
  links: ProjectLink[];
  position: [number, number, number];
  color: string;
  kind: ProjectKind;
}

export const PROFILE = {
  name: 'Pablo Hernández',
  role: 'Fullstack Developer · AI Specialist',
  location: 'Granada',
  github: 'https://github.com/polhm25',
  linkedin: 'https://www.linkedin.com/in/pablo-hern%C3%A1ndez-80901333b/',
} as const;

export const PROJECTS: Project[] = [
  {
    id: 'vence',
    title: 'Vence',
    subtitle: 'App de control de caducidades y renovaciones',
    summary:
      'Aplicación multiplataforma (web y móvil) para registrar documentos, suscripciones y productos con alertas de renovación, archivado y resumen de gasto.',
    problemSolved:
      'Evita olvidos en renovaciones y caducidades importantes centralizando avisos, importes y plantillas en un único flujo móvil y web.',
    stack: ['Expo', 'React Native', 'NativeWind', 'Supabase', 'TypeScript'],
    status: 'En desarrollo activo',
    year: '2026',
    links: [{ label: 'GitHub', url: 'https://github.com/polhm25' }],
    position: [-4.2, 0, -2.4],
    color: '#38bdf8',
    kind: 'tower',
  },
  {
    id: 'padel-reservas',
    title: 'Web Padel Reservas',
    subtitle: 'Gestión municipal de pistas de pádel',
    summary:
      'Plataforma web diseñada para el Ayuntamiento de Huétor Santillán orientada a simplificar reservas horarias, disponibilidad y gestión administrativa.',
    problemSolved:
      'Sustituye la reserva manual por un calendario claro en móvil primero con control de franjas horarias.',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Figma'],
    status: 'MVP definido · en espera de cliente',
    year: '2026',
    links: [{ label: 'GitHub', url: 'https://github.com/polhm25' }],
    position: [4.2, 0, -2.2],
    color: '#34d399',
    kind: 'court',
  },
  {
    id: 'club-futbol-sala',
    title: 'Club Fútbol Sala',
    subtitle: 'Web y panel interno para club deportivo',
    summary:
      'Aplicación web con base de datos local SQLite pensada para operar sin servicios externos, incluyendo gestión de equipos, avisos y panel de administración.',
    problemSolved:
      'Reduce costes recurrentes de infraestructura manteniendo el control completo de datos del club en un VPS propio.',
    stack: ['Next.js', 'TypeScript', 'SQLite', 'Drizzle ORM', 'Tailwind CSS'],
    status: 'En desarrollo local',
    year: '2026',
    links: [{ label: 'GitHub', url: 'https://github.com/polhm25' }],
    position: [-3.8, 0, 3.0],
    color: '#fbbf24',
    kind: 'arena',
  },
  {
    id: 'app-dragonboat',
    title: 'App Dragonboat',
    subtitle: 'Organización de entrenamientos y tripulaciones',
    summary:
      'Diseño de producto y backend base para coordinar sesiones, asistencia y avisos de un equipo de dragonboat desde el móvil.',
    problemSolved:
      'Ordena la confirmación de asistencia y la comunicación de convocatorias fuera de chats dispersos.',
    stack: ['Expo', 'Expo Router', 'Supabase', 'Figma', 'TypeScript'],
    status: 'Diseño y backend base listos',
    year: '2026',
    links: [{ label: 'GitHub', url: 'https://github.com/polhm25' }],
    position: [3.8, 0, 2.8],
    color: '#a78bfa',
    kind: 'hub',
  },
];
