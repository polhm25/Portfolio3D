import { describe, expect, it } from 'vitest';
import { PROJECTS } from '../src/data/projects';
import { getInitialViewMode, selectProjectById } from '../src/state/portfolioState';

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

  it('selects a project by id and returns null for unknown or empty ids', () => {
    expect(selectProjectById(PROJECTS, 'vence')?.title).toBe('Vence');
    expect(selectProjectById(PROJECTS, 'no-existe')).toBeNull();
    expect(selectProjectById(PROJECTS, null)).toBeNull();
  });

  it('chooses 2D mode when WebGL is missing or reduced motion is preferred', () => {
    expect(getInitialViewMode({ hasWebGL: true, prefersReducedMotion: false })).toBe('3d');
    expect(getInitialViewMode({ hasWebGL: false, prefersReducedMotion: false })).toBe('2d');
    expect(getInitialViewMode({ hasWebGL: true, prefersReducedMotion: true })).toBe('2d');
  });
});
