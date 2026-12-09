import type { Project } from '../data/projects';
import type { PortfolioSection, SectionId } from '../data/sections';

export type ViewMode = '3d' | '2d';

export interface InitialModeOptions {
  prefersReducedMotion?: boolean;
  hasWebGL?: boolean;
}

/**
 * Checks whether the current browser environment can create a WebGL context.
 */
export function detectWebGLSupport(): boolean {
  if (typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

/**
 * Chooses the safest initial view mode: falls back to 2D when WebGL is
 * unavailable or the user prefers reduced motion.
 */
export function getInitialViewMode(options: InitialModeOptions = {}): ViewMode {
  const prefersReducedMotion =
    options.prefersReducedMotion ??
    (typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  const hasWebGL = options.hasWebGL ?? detectWebGLSupport();

  if (prefersReducedMotion || !hasWebGL) {
    return '2d';
  }
  return '3d';
}

/**
 * Resolves the currently selected project from its id.
 */
export function selectProjectById(
  projects: Project[],
  id: string | null
): Project | null {
  if (!id) return null;
  return projects.find((project) => project.id === id) ?? null;
}

/**
 * Resolves the currently selected portfolio section from its id.
 */
export function selectSectionById(
  sections: PortfolioSection[],
  id: SectionId | null
): PortfolioSection | null {
  if (!id) return null;
  return sections.find((section) => section.id === id) ?? null;
}
