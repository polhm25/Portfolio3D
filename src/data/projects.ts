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
    subtitle: 'Plataforma multiplataforma de control de caducidades y renovaciones',
    summary:
      'Producto propio desarrollado para web y móvil (iOS/Android) que centraliza el seguimiento de documentos, suscripciones y garantías. Incluye CRUD completo con adjuntos fotográficos, tres modalidades de renovación, archivado histórico, plantillas reutilizables, buscador y resumen mensual/anual de gasto.',
    problemSolved:
      'Elimina la dispersión de fechas límite en notas o calendarios genéricos mediante un flujo único con avisos programados por correo electrónico, autenticación con Supabase (correo y Google) y control de gasto recurrente.',
    stack: ['Expo', 'React Native', 'NativeWind', 'Supabase', 'TypeScript'],
    status: 'En desarrollo activo',
    year: '2026',
    links: [{ label: 'Ver repositorio en GitHub', url: 'https://github.com/polhm25' }],
    position: [-4.2, 0, -2.4],
    color: '#38bdf8',
    kind: 'tower',
  },
  {
    id: 'padel-reservas',
    title: 'Web Padel Reservas',
    subtitle: 'Sistema municipal de reservas deportivas · Huétor Santillán',
    summary:
      'Aplicación web diseñada para el Ayuntamiento de Huétor Santillán con enfoque móvil primero. Estructura la disponibilidad diaria de pistas por franjas horarias, agiliza la reserva ciudadana desde el teléfono y dota al personal municipal de un panel de control claro.',
    problemSolved:
      'Digitaliza y estandariza un proceso de reserva que dependía de gestión manual o telefónica, reduciendo solapamientos y facilitando la consulta de horarios en tiempo real desde cualquier dispositivo.',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Figma'],
    status: 'MVP definido · en espera de cliente',
    year: '2026',
    links: [{ label: 'Ver repositorio en GitHub', url: 'https://github.com/polhm25' }],
    position: [4.2, 0, -2.2],
    color: '#34d399',
    kind: 'court',
  },
  {
    id: 'club-futbol-sala',
    title: 'Club Fútbol Sala',
    subtitle: 'Portal web y panel de gestión interna autohospedado',
    summary:
      'Solución web integral para la gestión de un club deportivo local, construida con arquitectura sin dependencias de terceros. Incorpora base de datos relacional local SQLite con Drizzle ORM, panel administrativo para contenidos y publicación preparada para VPS propio con cumplimiento RGPD.',
    problemSolved:
      'Evita cuotas mensuales de plataformas SaaS externas manteniendo la soberanía total de los datos del club, con tiempos de respuesta inmediatos y despliegue sencillo en infraestructura propia.',
    stack: ['Next.js', 'TypeScript', 'SQLite', 'Drizzle ORM', 'Tailwind CSS'],
    status: 'En desarrollo local',
    year: '2026',
    links: [{ label: 'Ver repositorio en GitHub', url: 'https://github.com/polhm25' }],
    position: [-3.8, 0, 3.0],
    color: '#fbbf24',
    kind: 'arena',
  },
  {
    id: 'app-dragonboat',
    title: 'App Dragonboat',
    subtitle: 'Coordinación de entrenamientos y convocatorias de equipo',
    summary:
      'Proyecto móvil diseñado de principio a fin en Figma sobre una arquitectura backend en Supabase. Organiza sesiones de entrenamiento, confirmación de asistencia por tripulación y avisos operativos del club en una interfaz pensada para uso rápido antes y después de cada salida al agua.',
    problemSolved:
      'Sustituye la coordinación fragmentada en grupos de mensajería por un registro estructurado de asistencia, horarios y embarcaciones que facilita la planificación del cuerpo técnico.',
    stack: ['Expo', 'Expo Router', 'Supabase', 'Figma', 'TypeScript'],
    status: 'Diseño y backend base listos',
    year: '2026',
    links: [{ label: 'Ver repositorio en GitHub', url: 'https://github.com/polhm25' }],
    position: [3.8, 0, 2.8],
    color: '#a78bfa',
    kind: 'hub',
  },
];
