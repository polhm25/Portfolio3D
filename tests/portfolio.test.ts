import { describe, expect, it } from 'vitest';
import { PROJECTS } from '../src/data/projects';
import { SECTIONS } from '../src/data/sections';
import {
  getInitialViewMode,
  selectProjectById,
  selectSectionById,
} from '../src/state/portfolioState';

describe('Portfolio3D data & state', () => {
  it('provides at least 3 projects with complete readable metadata', () => {
    expect(PROJECTS.length).toBeGreaterThanOrEqual(3);
    for (const project of PROJECTS) {
      expect(project.id).toBeTruthy();
      expect(project.title).toBeTruthy();
      expect(project.summary).toBeTruthy();
      expect(project.problemSolved).toBeTruthy();
      expect(project.stack.length).toBeGreaterThan(0);
      expect(project.links.length).toBeGreaterThan(0);
      expect(project.position).toHaveLength(3);
    }
  });

  it('provides Sobre mí, Proyectos, Tecnologías and Contacto sections with complete metadata', () => {
    const ids = SECTIONS.map((s) => s.id);
    expect(ids).toEqual(['about', 'projects', 'tech', 'contact']);
    for (const section of SECTIONS) {
      expect(section.label).toBeTruthy();
      expect(section.title).toBeTruthy();
      expect(section.description).toBeTruthy();
      expect(section.position).toHaveLength(3);
    }
    const tech = selectSectionById(SECTIONS, 'tech');
    expect(tech?.techGroups?.length).toBeGreaterThanOrEqual(3);
    const contact = selectSectionById(SECTIONS, 'contact');
    expect(contact?.links?.length).toBeGreaterThanOrEqual(2);
  });

  it('selects a project or section by id and returns null for unknown or empty ids', () => {
    expect(selectProjectById(PROJECTS, 'vence')?.title).toBe('Vence');
    expect(selectProjectById(PROJECTS, 'no-existe')).toBeNull();
    expect(selectProjectById(PROJECTS, null)).toBeNull();

    expect(selectSectionById(SECTIONS, 'about')?.label).toBe('Sobre mí');
    expect(selectSectionById(SECTIONS, null)).toBeNull();
  });

  it('chooses 2D mode when WebGL is missing or reduced motion is preferred', () => {
    expect(getInitialViewMode({ hasWebGL: true, prefersReducedMotion: false })).toBe('3d');
    expect(getInitialViewMode({ hasWebGL: false, prefersReducedMotion: false })).toBe('2d');
    expect(getInitialViewMode({ hasWebGL: true, prefersReducedMotion: true })).toBe('2d');
  });
});
